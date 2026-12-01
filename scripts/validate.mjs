#!/usr/bin/env node

import assert from 'node:assert/strict';
import { cpSync, lstatSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { parse } from 'yaml';
import { fencedLines, inspectCommand, orcInvocations, shellWords } from './cli-examples.mjs';
import { coreFiles, repoRoot, syncShared } from './sync-shared.mjs';

const skillName = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const requiredSpendGates = new Set(['none', 'quote_then_wait', 'within_budget', 'stop']);
const bannedText = /Orchestor Studio|Orchestor Creative|Creative Studio|\b(?:AEO|GEO)\b|\/v1\/creative\//i;
const legacyCommand = /\borc\s+creative\b/;
const japanese = /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u;
const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const nonempty = value => typeof value === 'string' && value.trim().length > 0;
const strings = value => Array.isArray(value) && value.every(nonempty);

function validate(root) {
  const violations = [];
  const report = (path, code, message) => violations.push({ path: relative(root, path), code, message });
  const read = path => lstatSync(path, { throwIfNoEntry: false })?.isFile() ? readFileSync(path, 'utf8') : undefined;
  function json(path) {
    try {
      return JSON.parse(read(path) ?? '');
    } catch (error) {
      report(path, 'invalid-json', error.message);
      return undefined;
    }
  }

  const snapshotPath = join(root, 'evals', 'cli-surface.json');
  const surface = json(snapshotPath);
  let commands;
  if (isRecord(surface?.commands) && nonempty(surface.generated_at) && surface.source === 'orc agent-help' &&
      Object.keys(surface.commands).length > 0 && Object.entries(surface.commands).every(([name, definition]) =>
        name.startsWith('orc ') && Array.isArray(definition?.args) &&
        Array.isArray(definition?.flags) && definition.flags.every(flag => nonempty(flag?.name)))) {
    commands = surface.commands;
  } else {
    report(snapshotPath, 'invalid-surface', 'Expected an agent-help snapshot with commands, arguments and flags');
  }

  const sources = new Map(coreFiles.map(name => {
    const path = join(root, 'shared', name);
    const source = read(path);
    if (source === undefined) report(path, 'missing-core-source', 'Shared reference source is missing');
    return [name, source === undefined ? undefined : readFileSync(path)];
  }));

  const skillsPath = join(root, 'skills');
  const skills = readdirSync(skillsPath, { withFileTypes: true }).filter(entry => !entry.name.startsWith('.'));
  const names = new Set(skills.filter(entry => entry.isDirectory()).map(entry => entry.name));
  for (const entry of skills) {
    const directory = join(skillsPath, entry.name);
    if (!entry.isDirectory()) {
      report(directory, 'non-directory-skill', 'Expected a skill directory');
      continue;
    }
    validateSkill(directory, entry.name);
  }

  const activationPath = join(root, 'evals', 'activation.json');
  const activation = json(activationPath);
  if (!Array.isArray(activation)) {
    report(activationPath, 'activation-schema', 'Expected an array of activation cases');
  } else {
    if (activation.length < 40 || activation.filter(item => item?.expected_skill === null).length < 8) {
      report(activationPath, 'activation-count', 'Expected at least 40 cases, including at least 8 with no matching skill');
    }
    const covered = new Set();
    const prompts = new Set();
    for (const [index, item] of activation.entries()) {
      if (!isRecord(item) || !nonempty(item.prompt) || !(nonempty(item.expected_skill) || item.expected_skill === null)) {
        report(activationPath, 'activation-schema', `Case ${index + 1} requires prompt and expected_skill (name or null)`);
        continue;
      }
      if (prompts.has(item.prompt)) report(activationPath, 'activation-schema', `Duplicate prompt in case ${index + 1}`);
      prompts.add(item.prompt);
      if (item.expected_skill === null) continue;
      covered.add(item.expected_skill);
      if (!names.has(item.expected_skill)) report(activationPath, 'activation-skill', `Unknown skill: ${item.expected_skill}`);
    }
    for (const name of names) {
      if (!covered.has(name)) report(activationPath, 'activation-coverage', `No activation case for ${name}`);
    }
  }
  return violations;

  function checkCommands(path, source, line, expected = false) {
    const parsed = shellWords(source);
    const invocations = [...orcInvocations(parsed.words)];
    if (expected && (invocations.length !== 1 || !invocations[0].standalone)) {
      report(path, 'unknown-command', `${line}: Expected one orc command, got ${source}`);
    }
    for (const invocation of invocations) {
      if (parsed.quote || parsed.continued) report(path, 'invalid-example', `${line}: Unfinished shell example`);
      if (!commands) continue;
      for (const [code, message] of inspectCommand(invocation.words, commands).issues) {
        report(path, code, `${line}: ${message}`);
      }
    }
  }

  function validateSkill(directory, name) {
    const entry = join(directory, 'SKILL.md');
    const localized = join(directory, 'SKILL.ja.md');
    const references = join(directory, 'references');
    const english = read(entry);
    const translated = read(localized);
    if (english === undefined) report(entry, 'missing-skill', 'SKILL.md is required');
    if (translated === undefined) report(localized, 'missing-translation', 'SKILL.ja.md is required');
    else {
      if (!japanese.test(translated)) report(localized, 'missing-japanese', 'SKILL.ja.md must contain Japanese prose');
      checkFrontmatter(localized, translated, name, false);
      if (english !== undefined && sectionLevels(english) !== sectionLevels(translated)) {
        report(localized, 'translation-sections', 'Use the same section hierarchy as SKILL.md');
      }
    }

    for (const path of walk(directory)) {
      const content = read(path);
      if (content === undefined) {
        report(path, 'non-file', 'Skill packages must contain regular files');
        continue;
      }
      if (content.includes('../')) report(path, 'parent-path', 'Skill files must stay within the skill directory');
      if (content.includes('/mnt/')) report(path, 'absolute-mnt', 'Use skill-relative paths');
      const scan = path === join(directory, 'evals', 'evals.json')
        ? content.replace(/"forbidden_commands"\s*:\s*\[(?:\s|,|"(?:\\.|[^"\\])*")*\]/g, '')
        : content;
      if (legacyCommand.test(scan)) report(path, 'legacy-command', 'Use root CLI commands');
      if (bannedText.test(content)) report(path, 'banned-text', `Disallowed wording: ${bannedText.exec(content)[0]}`);
      if (path === entry || path === localized || (path.startsWith(references + sep) && path.endsWith('.md'))) {
        for (const example of fencedLines(content)) checkCommands(path, example.source, example.line);
      }
    }

    const linked = new Set();
    if (english !== undefined) {
      checkFrontmatter(entry, english, name);
      const lines = english.replace(/\r?\n$/, '').split(/\r?\n/).length;
      if (lines >= 500) report(entry, 'line-limit', `Expected fewer than 500 lines, found ${lines}`);
      for (const target of relativeLinks(english)) {
        try {
          const decoded = decodeURIComponent(target);
          const path = resolve(dirname(entry), decoded);
          const localPath = relative(directory, path);
          const inside = !isAbsolute(localPath) && localPath !== '..' && !localPath.startsWith(`..${sep}`);
          if (!inside || !lstatSync(path, { throwIfNoEntry: false })) {
            report(entry, 'broken-link', `Unresolved skill-relative link: ${target}`);
          } else linked.add(path);
        } catch {
          report(entry, 'broken-link', `Invalid skill-relative link: ${target}`);
        }
      }
      const required = name === 'orchestor-setup' ? ['core-setup.md', 'core-errors.md'] : coreFiles;
      for (const file of required) {
        if (!linked.has(join(references, file))) report(entry, 'missing-core-link', `Link references/${file}`);
      }
    }
    if (lstatSync(references, { throwIfNoEntry: false })?.isDirectory()) {
      for (const file of readdirSync(references)) {
        if (file.endsWith('.md') && !file.startsWith('core-') && !linked.has(join(references, file))) {
          report(entry, 'orphan-reference', `Link references/${file} from SKILL.md`);
        }
      }
    }
    for (const [file, source] of sources) {
      const copy = join(references, file);
      if (!lstatSync(copy, { throwIfNoEntry: false })?.isFile() || (source && !readFileSync(copy).equals(source))) {
        report(copy, 'core-copy', 'Shared copy is missing or differs. Run npm run sync-shared');
      }
    }
    validateEvals(join(directory, 'evals', 'evals.json'), name);
  }

  function checkFrontmatter(path, content, name, english = true) {
    let frontmatter;
    try {
      const source = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(content)?.[1];
      frontmatter = source && parse(source);
    } catch (error) {
      report(path, 'frontmatter', error.message);
      return;
    }
    if (!isRecord(frontmatter)) {
      report(path, 'frontmatter', 'Expected YAML frontmatter');
      return;
    }
    if (frontmatter.name !== name || !skillName.test(name) || name.length > 64) {
      report(path, 'name', 'Skill name must match the directory and use kebab-case (64 characters maximum)');
    }
    const { description } = frontmatter;
    if (!nonempty(description) || description.length > 1024) {
      report(path, 'description', 'Use a description of at most 1024 characters');
    } else if (english && (!description.includes('Use when:') || !description.includes('NOT for:'))) {
      report(path, 'description', 'Include Use when: and NOT for: in the description');
    } else if (!english && (!description.includes('使う場面:') || !description.includes('使わない場面:'))) {
      report(path, 'description', 'Include 使う場面: and 使わない場面: in the Japanese description');
    }
    if (typeof frontmatter.version !== 'string' || !/^\d+\.\d+\.\d+$/.test(frontmatter.version)) {
      report(path, 'version', 'Frontmatter needs a top-level semver version (the docs catalog reads it)');
    }
    if (!nonempty(frontmatter['argument-hint'])) report(path, 'argument-hint', 'Frontmatter needs argument-hint');
  }

  function validateEvals(path, name) {
    const data = json(path);
    if (!isRecord(data) || data.skill_name !== name || !Array.isArray(data.evals)) {
      report(path, 'eval-schema', 'Expected skill_name to match the directory and evals to be an array');
      return;
    }
    if (data.evals.length < 6 || data.evals.length > 10) report(path, 'eval-count', 'Expected 6–10 cases');
    const ids = new Set();
    for (const [index, item] of data.evals.entries()) {
      if (!isRecord(item)) {
        report(path, 'eval-schema', `Case ${index + 1} must be an object`);
        continue;
      }
      const label = item.id ?? `case ${index + 1}`;
      if (!nonempty(item.id) || ids.has(item.id)) report(path, 'eval-schema', `${label}: id must be a unique nonempty string`);
      ids.add(item.id);
      for (const key of ['prompt', 'expected_output']) {
        if (!nonempty(item[key])) report(path, 'eval-schema', `${label}: ${key} must be a nonempty string`);
      }
      for (const key of ['files', 'tags', 'expected_commands', 'forbidden_commands', 'assertions']) {
        if (!strings(item[key])) report(path, 'eval-schema', `${label}: ${key} must be an array of strings`);
      }
      if (typeof item.should_trigger !== 'boolean') report(path, 'eval-schema', `${label}: should_trigger must be boolean`);
      if (!requiredSpendGates.has(item.spend_gate)) report(path, 'eval-schema', `${label}: invalid spend_gate`);
      if (Array.isArray(item.expected_commands)) {
        for (const command of item.expected_commands.filter(nonempty)) checkCommands(path, command, label, true);
      }
    }
  }
}

function* walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else yield path;
  }
}

function markdownProse(markdown) {
  return markdown.replace(/^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?^ {0,3}\1[ \t]*$/gm, '');
}

function sectionLevels(markdown) {
  return [...markdownProse(markdown).matchAll(/^ {0,3}(#{1,6})\s+\S/gm)]
    .map(match => match[1].length).join(',');
}

function* relativeLinks(markdown) {
  const prose = markdownProse(markdown);
  const links = /\]\(\s*(?:<([^>]+)>|([^\s)]+))|^ {0,3}\[[^\]]+\]:\s*(?:<([^>]+)>|([^\s]+))/gm;
  for (const match of prose.matchAll(links)) {
    const target = match.slice(1).find(Boolean);
    if (!/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(target)) yield target.split(/[?#]/, 1)[0];
  }
}

function selftest() {
  const fixture = join(repoRoot, 'scripts', 'fixtures');
  const root = mkdtempSync(join(tmpdir(), 'orchestor-validation-'));
  try {
    cpSync(join(fixture, 'repo'), root, { recursive: true });
    const expected = JSON.parse(readFileSync(join(fixture, 'violations.json'), 'utf8'));
    const expectedIssue = item => `${item.path} [${item.code}]`;
    assert.equal(syncShared(root), coreFiles.length * 4);
    assert.equal(syncShared(root), 0, 'Sync must be a no-op after copying');
    const drift = join(root, 'skills/bad-references/references/core-setup.md');
    writeFileSync(drift, 'Changed copy\n');
    const longSkill = join(root, 'skills/bad-metadata/SKILL.md');
    writeFileSync(longSkill, readFileSync(longSkill, 'utf8') + 'Extra line.\n'.repeat(500));
    const violations = validate(root);
    assert.deepEqual([...new Set(violations.map(expectedIssue))].sort(), [...expected].sort());
    for (const flag of ['bad-flag', 'continued-bad-flag', 'piped-bad-flag']) {
      assert.ok(violations.some(issue => issue.code === 'unknown-flag' && issue.message.endsWith(`--${flag} flag`)), flag);
    }
    console.error(`Validator self-test passed (${expected.length} expected violations).`);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

if (process.argv.includes('--selftest')) {
  selftest();
} else {
  const violations = validate(repoRoot);
  for (const { path, code, message } of violations) console.error(`${path} [${code}]: ${message}`);
  if (violations.length) {
    console.error(`Validation failed with ${violations.length} violation(s).`);
    process.exitCode = 1;
  } else console.error('Validated skill packages, CLI examples and evals.');
}
