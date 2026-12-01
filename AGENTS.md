# Maintain Orchestor skills

This repository contains the public skills used by the Orchestor CLI and plugin. Each skill must work when installed on its own. Use the product name Orchestor and the CLI's root commands.

## Add or change a skill

1. Add a failing eval before writing or editing a skill. Use the previous skill or a session without the skill to establish the failure. Repeat the case in a fresh session after the change.
2. Add the package under `skills/<name>/`. Use a kebab-case name of at most 64 characters and match the directory in YAML frontmatter.
3. Write `SKILL.md` and a corresponding `SKILL.ja.md` with the same sections. Keep the English entry under 300 lines when possible. Validation requires fewer than 500 lines. Write direct technical English and natural Japanese. Put one half-width space between Japanese text and ASCII letters or digits.
4. Put details under `references/`. Link each skill-specific reference and all five shared references from `SKILL.md`. For `orchestor-setup`, link only the setup and errors guides. Keep links and examples inside the package. Edit the shared originals in `shared/` and run `npm run sync-shared` to refresh the copies.
5. Update the English and Japanese skill tables, install guidance, cookbook, and activation cases when a skill is added, renamed, or changes scope. Keep end-to-end job skills and core capabilities in their respective README tables.

For a job skill, quote all paid stages together before submission. Add `references/workflow.md` with exact commands and `references/qa-rubric.md` with acceptance checks. Include a job-level summary alongside the per-artifact Deliver block.

Use this frontmatter shape.

```yaml
---
name: orchestor-example
description: >-
  One sentence about the result. Use when: "trigger", "日本語の依頼".
  Chain with: orchestor-generate (make source assets). NOT for: nearby requests (use the matching skill).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<input>"
allowed-tools: Bash
---
```

The description is at most 1024 characters. Include 5–12 trigger phrases with 1–2 Japanese examples. Describe routing in the frontmatter and put the procedure in the body.

Start with the title and the result's invariants, then write Quick reference and Workflow. Give each workflow step a gate. Cover setup, intake, plan, cost, submit, judge, fix, and deliver. Read the brief and files first. Ask at most four questions with 2–4 choices and a recommendation per question. For an unattended run, choose recommended values and record assumptions. Quote credits before paid work. Submit once and keep the job ID. Inspect the actual output against the skill rubric. Change one variable per repair, start with the lowest-cost fix, and stop after three rounds. Place concise domain sections after Workflow, then Deliver, Errors, Common mistakes, and References.

Deliver the artifact links, model ID, credits, job ID, checks passed, and known gaps. Use the user's language and preserve IDs and flags. Use the names and paths from the current CLI. Verify every example against `orc agent-help` and the matching model or operation schema. Use CLI or MCP for requests and never open credential files.

## Verify

Use Node.js 20 or later.

```bash
npm ci
npm run sync-shared
npm run validate -- --selftest
npm run validate
npm run dry-run-examples
npm run eval:plan -- --skill orchestor-generate --limit 1
```

Run snapshot and dry-run checks with `ORC_BIN` set to the intended CLI executable. To regenerate the snapshot from a dev checkout, set `ORC_BIN` to `pnpm --dir /path/to/research/apps/cli exec tsx src/main.ts` and run `npm run snapshot-cli`. Only preview write examples with `--dry-run`. Use `--live-reads` to opt in to the dry-run script's read-only checks.

Each skill's `evals/evals.json` contains 6–10 behavior cases. Cover explicit and implicit requests, Japanese, a misspelling, missing input, a near miss, an unattended or budget case, and a service or catalog failure. Keep repo activation cases in `evals/activation.json`.

Use `--skill`, `--case`, or `--limit` to select plan evals. Set `EVAL_MODEL` to override the default `claude-haiku-5-5`. Results are local under `evals/results/`.

## Release

1. Bump `version` and `metadata.version` together for changed skills and update their Japanese entries. Regenerate the CLI snapshot when the command surface changes.
2. Verify the shared copies, validation, and relevant plan evals. Check the changed skill with a single-skill installation.
3. After merge, verify the discovery workflow published the index and archives for the release commit. Check the archive digests against the index.
4. Update the pinned skills source and checksums in the Orchestor CLI and plugin repositories, then run their sync and verification workflows. Verify the product documentation from the updated CLI bundle.
