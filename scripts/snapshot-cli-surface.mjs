#!/usr/bin/env node

import { execFile } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import { globalFlags, orcBinary } from './cli-examples.mjs';

const prefixes = [
  'actions', 'agent-help', 'auth', 'catalog', 'dubbing', 'estimate', 'files', 'formats',
  'image', 'init', 'jobs', 'kling', 'media-imports', 'music', 'remix', 'remix-lite', 'setup',
  'status', 'stt', 'timeline', 'tts', 'update', 'veed', 'video', 'voice', 'whoami',
  'workspace', 'workspaces list',
];
const exec = promisify(execFile);
const [binary, ...prefixArgs] = orcBinary();
const entries = new Map();
const pending = [...prefixes];

async function readCommands() {
  for (let prefix; (prefix = pending.shift());) {
    // Auth is hidden from the public catalog, but the documented setup commands
    // remain registered. Capture only those entries from the expanded view.
    const helpArgs = prefix === 'auth' ? [prefix, '--all'] : [prefix];
    const { stdout } = await exec(binary, [...prefixArgs, 'agent-help', ...helpArgs], {
      maxBuffer: 16 * 1024 * 1024,
      timeout: 60_000,
    });
    const { commands } = JSON.parse(stdout);
    if (!Array.isArray(commands) || commands.length === 0) {
      throw new Error(`No public commands returned for ${prefix}`);
    }
    for (const { command, args, flags } of commands) {
      if (!Array.isArray(args) || !Array.isArray(flags) ||
          (command !== `orc ${prefix}` && !command.startsWith(`orc ${prefix} `))) {
        throw new Error(`Invalid agent-help entry for ${prefix}: ${command}`);
      }
      if (prefix === 'auth' && !['orc auth login', 'orc auth status', 'orc auth logout'].includes(command)) continue;
      entries.set(command, { args, flags: flags.filter(flag => !globalFlags.has(flag.name)) });
    }
    console.error(`Read ${prefix}`);
  }
}

try {
  await Promise.all(Array.from({ length: 4 }, readCommands));
  const snapshot = {
    generated_at: new Date().toISOString(),
    source: 'orc agent-help',
    commands: Object.fromEntries([...entries].sort(([left], [right]) => left.localeCompare(right))),
  };
  await writeFile(new URL('../evals/cli-surface.json', import.meta.url), JSON.stringify(snapshot, null, 2) + '\n');
  console.error(`Saved ${entries.size} commands to evals/cli-surface.json`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
