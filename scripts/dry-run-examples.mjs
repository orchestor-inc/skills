#!/usr/bin/env node

import { readFileSync, readdirSync, realpathSync, statSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, sep } from 'node:path';
import { fencedLines, inspectCommand, orcBinary, orcInvocations, runOrc, shellWords } from './cli-examples.mjs';
import { repoRoot } from './sync-shared.mjs';

if (process.argv.slice(2).some(arg => arg !== '--live-reads')) {
  console.error('Usage: node scripts/dry-run-examples.mjs [--live-reads]');
  process.exit(2);
}

const liveReads = process.argv.includes('--live-reads');
const { commands } = JSON.parse(readFileSync(join(repoRoot, 'evals', 'cli-surface.json'), 'utf8'));
const binary = orcBinary();
const readCommands = new Set([
  'orc --help', 'orc --version', 'orc agent-help', 'orc status', 'orc whoami',
  'orc auth status', 'orc workspace current', 'orc workspaces list',
  'orc image models list', 'orc image models get', 'orc video models list', 'orc video models get',
  'orc tts models list', 'orc tts models get', 'orc tts voices list',
  'orc music models list', 'orc music models get', 'orc remix restyle-presets',
  'orc jobs list', 'orc jobs status', 'orc jobs get', 'orc jobs result', 'orc jobs events',
  'orc media-imports get', 'orc files list', 'orc files get',
]);
// Only permit writes with a verified request preview. Some local commands
// accept the global dry-run flag without implementing it.
const previewCommands = new Set([
  'orc estimate', 'orc files create', 'orc files content update', 'orc files upload-url create',
  'orc jobs cancel', 'orc image generate', 'orc image remove-background', 'orc video generate',
  'orc video upscale', 'orc video trim', 'orc video audio-detach', 'orc video filter check', 'orc video filter create',
  'orc tts generate', 'orc stt transcribe', 'orc voice change', 'orc music generate',
  'orc music generate-default', 'orc dubbing create', 'orc veed fabric', 'orc kling motion-control',
  'orc remix motion-transfer', 'orc remix-lite motion-transfer', 'orc media-imports create',
  'orc timeline plan', 'orc timeline render', 'orc timeline audio', 'orc timeline compose', 'orc setup skills',
]);
const counts = { PASS: 0, FAIL: 0, SKIP: 0 };

function report(status, location, reason) {
  counts[status]++;
  console.error(`${status} ${location}: ${reason}`);
}

function exampleInput(example, file, words, invocation) {
  const prefix = words.slice(0, invocation.start);
  const suffix = words.slice(invocation.end);
  if (!prefix.length && !suffix.length) return '';
  if (!prefix.length && suffix.length === 3 && suffix[0].value === '<' && suffix[1].value === '<') {
    return example.stdin;
  }
  if (prefix.length === 4 && !suffix.length &&
      prefix[0].value === 'printf' && prefix[1].value === '%s\\n' &&
      !prefix.slice(0, 3).some(word => word.operator || word.expansion) && prefix[3].value === '|') {
    return prefix[2].value + '\n';
  }
  if (!prefix.length && suffix.length === 2 && suffix[0].value === '<' && /^[\w.-]+(?:\/[\w.-]+)*\.json$/.test(suffix[1].value)) {
    const directory = realpathSync(dirname(file));
    const path = join(directory, suffix[1].value);
    try {
      const actual = realpathSync(path);
      const localPath = relative(directory, actual);
      if (isAbsolute(localPath) || localPath === '..' || localPath.startsWith(`..${sep}`) ||
          !statSync(actual).isFile()) return undefined;
      return readFileSync(actual, 'utf8');
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
}

const path = join(repoRoot, 'skills');
for (const entry of readdirSync(path, { withFileTypes: true }).filter(entry => entry.isDirectory())) {
  const file = join(path, entry.name, 'SKILL.md');
  for (const example of fencedLines(readFileSync(file, 'utf8'))) {
    const parsed = shellWords(example.source);
    for (const invocation of orcInvocations(parsed.words)) {
      const location = `${relative(repoRoot, file)}:${example.line}`;
      if (example.multiline) {
        report('SKIP', location, 'Multiline example');
        continue;
      }
      const { command, issues, flags } = inspectCommand(invocation.words, commands);
      if (issues.length || parsed.quote || parsed.continued) {
        report('FAIL', location, issues.map(([, message]) => message).join(', ') || 'Incomplete example');
        continue;
      }
      const args = invocation.words.slice(1).map(word => word.value);
      const stdin = flags.has('stdin') || flags.has('from-stdin');
      const input = stdin ? exampleInput(example, file, parsed.words, invocation) : '';
      if (args.includes('--') || invocation.words.some(word => word.expansion)
          || ['output', 'file'].some(flag => flags.has(flag)) ||
          (stdin ? !input : !invocation.standalone)) {
        report('SKIP', location, `${command} needs a literal command and any referenced input fixture`);
        continue;
      }
      if (args.some(arg => arg.startsWith('--dry-run='))) {
        report('FAIL', location, `${command} must use the bare --dry-run switch`);
        continue;
      }
      const isRead = readCommands.has(command) || (command === 'orc setup skills' && flags.get('status') === true);
      if (isRead) {
        if (!liveReads) {
          report('SKIP', location, `${command} is read-only (use --live-reads)`);
          continue;
        }
      } else if (previewCommands.has(command)) {
        args.push('--dry-run');
      } else {
        report('SKIP', location, `${command} has no verified API preview path`);
        continue;
      }
      const result = runOrc(binary, args, input);
      if (result.status === 0) {
        report('PASS', location, command);
      } else {
        const details = result.error?.message || result.stderr.trim() || result.stdout.trim();
        report('FAIL', location, `${command} (exit ${result.status})${details ? `\n${details}` : ''}`);
      }
    }
  }
}
console.error(`${counts.PASS} passed, ${counts.FAIL} failed, ${counts.SKIP} skipped`);
if (counts.FAIL) process.exitCode = 1;
