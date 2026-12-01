#!/usr/bin/env node

import { lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const coreFiles = ['setup', 'jobs', 'cost', 'media-inputs', 'errors'].map(name => `core-${name}.md`);
export const repoRoot = fileURLToPath(new URL('../', import.meta.url));

export function syncShared(root) {
  const sources = coreFiles.map(name => [name, readFileSync(join(root, 'shared', name))]);
  const skills = join(root, 'skills');
  let count = 0;
  for (const skill of readdirSync(skills, { withFileTypes: true })) {
    if (!skill.isDirectory() || skill.name.startsWith('.')) continue;
    const references = join(skills, skill.name, 'references');
    mkdirSync(references, { recursive: true });
    if (!lstatSync(references).isDirectory()) throw new Error(`Not a directory: ${references}`);
    for (const [name, content] of sources) {
      const path = join(references, name);
      const existing = lstatSync(path, { throwIfNoEntry: false });
      if (existing && !existing.isFile()) throw new Error(`Not a regular file: ${path}`);
      if (existing && readFileSync(path).equals(content)) continue;
      writeFileSync(path, content);
      count++;
    }
  }
  return count;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.error(`Updated ${syncShared(repoRoot)} shared reference copies.`);
}
