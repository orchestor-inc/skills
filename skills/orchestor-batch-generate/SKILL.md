---
name: orchestor-batch-generate
description: >-
  Generate images or clips from CSV or JSON rows and deliver a folder and row-level manifest.
  Use when: "batch generate images", "bulk render videos", "generate from CSV", "run this JSON job list", "render each row", "CSV から画像を一括生成", "行ごとに動画を生成".
  Chain with: orchestor-generate (design a representative generation request).
  NOT for: a single asset (use orchestor-generate) or designing an ad variation matrix from a brief (use orchestor-ad-creative-variations).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<CSV or JSON rows> [modality, model, video duration, budget]"
allowed-tools: Bash
---

# Orchestor batch generation

Generate assets from a supplied list of image or video requests. Preserve row identity from intake through delivery, validate the entire batch before submission, and map every output, charge, and failure to its source row.

## Quick reference

| Need | Command or route | Decision |
| --- | --- | --- |
| Read rows | CSV parser or JSON parser | Accept `prompt`, `ref`, `ratio`, and `count`. Assign stable row IDs. |
| Validate and price | `orc image models get MODEL --json` or `orc video models get MODEL --json` | Check support and rates for each normalized row. |
| Submit | `orc image generate` or `orc video generate` with `--mode async` | Set `--aspect-ratio`, and map image counts to `--num-images`. Persist a distinct `--idempotency-key` per job. |
| Track | `orc jobs status` and `orc jobs result` | Poll by saved job ID or use verified webhooks with the same result lookup. |
| Deliver | Row folders and `manifest.json` | Include URLs, charges, status, and the remaining work for each row. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md). Confirm one workspace and select CLI or exposed MCP tools that support async submission, idempotency, and status and result reads. **Gate** — The route supports tracking each job through completion.
2. **Intake.** Read the list, brief, and references first. Ask only unresolved questions in one batch of up to four, using the options below. Use recommended values when unattended and record them. **Gate** — The list is readable, its modality is known, and references are authorized for use.
3. **Validate and plan.** Parse quoted CSV correctly or read the JSON array. Build a matrix with row ID, normalized fields, chosen model and settings, intended outputs, and job splits. Check each row's prompt, reference, ratio, count, and model constraints. For videos plan one job per clip. For images split any count exceeding the model's per-job limit. Report field errors by row ID and hold the full batch until corrected or the user approves exclusions. **Gate** — Each included row is valid and the disposition of every source row is recorded.
4. **Quote the whole batch.** Use current `data.model.pricing` for the exact settings. Quote one line per row with count, job splits, billable units and rates, and subtotal. Give the total credits and time estimate if known. If a required line has unknown pricing, hold the batch. **Gate** — Full-batch approval or budget covers the quote. Unattended runs require a covering budget.
5. **Submit and track.** Follow the [workflow](references/workflow.md). Write each exact request and key to a private run ledger before sending. Use `--mode async`, save returned job IDs, and run a bounded queue within documented workspace rate and concurrency limits. Default to one job in flight if no limit is known. Poll at `next_poll_after_seconds` or use a verified webhook to trigger result retrieval. **Gate** — Each submitted request is linked to a job ID or visibly marked as uncertain.
6. **Judge.** Fetch completed results by ID, open the actual media, and apply the [rubric](references/qa-rubric.md). Reconcile requested counts against actual artifacts. **Gate** — Each artifact and QA status belongs to the correct row.
7. **Recover and fix.** Resume known job IDs. Retry only transient faults, honoring server delays or using bounded backoff with jitter. For uncertain submits, recover the job first and reuse only the identical workspace, request, and key within the replay window. Stop new submissions on HTTP 402. Keep passing assets. Name any defect and fix one variable per round, up to three repair rounds, starting with local delivery fixes. Obtain a revised quote and approval for a changed request. **Gate** — The ledger accounts for recovered, failed, and pending work without duplicate jobs.
8. **Deliver.** Assemble the row folders, manifest, and partial failure report. **Gate** — Counts and charges reconcile to the ledger and all available files have stable paths.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Input list | Recommended — attach CSV with a header. Or attach or paste a JSON array. |
| Modality and model | Recommended — use one compatible model for the requested modality. Or specify an exact catalog model ID. |
| Video duration | Recommended — use 5 seconds when supported for all rows. Or specify a duration required by the brief. |
| Completion notification | Recommended — poll by job ID. Or use an existing public HTTPS receiver that verifies webhook signatures. |

## CLI preview

Map `ratio` to `--aspect-ratio` and image `count` to `--num-images` within the model limit. For video, use `--duration-seconds` and submit one keyed request per clip. This preview covers a two-image row. Use the [workflow](references/workflow.md) to split larger rows and recover jobs.

```bash
orc image generate --model gpt-image-2.6 --prompt 'Blue mug, side view' --aspect-ratio 1:1 --resolution 1K --num-images 2 --mode async --idempotency-key batch-demo-row-0001-job-01 --json --dry-run
```

## Deliver

Link the folder and manifest. Use the user's language. For each delivered asset use the fixed block. For a row with multiple results from the same job, group the URLs under that job ID.

**<row ID and asset> × n** — <url>

- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>

Summarize complete, partial, failed, pending, and excluded rows, an asset count, total credits spent versus quoted, and one recovery action if needed. List remaining row IDs, causes, and any job or request IDs. Mark unknown charges and continue to distinguish active jobs from terminal failures.

## Errors

| Failure | Action |
| --- | --- |
| Malformed or unsupported row | Report the row and field. Hold submission until the list is corrected or exclusions are approved. |
| 429 or retryable 5xx | Pause or reduce concurrency. Honor the retry delay, otherwise back off with jitter. Resume existing IDs and keep the same key for an identical uncertain submit. |
| HTTP 402 or workspace access lost | Halt new submits and retain the ledger. Retrieve already accepted jobs whenever access permits. |
| Terminal job failure or cancellation | Preserve passing assets. Record the failed row, job ID, and reason. A new billable attempt needs coverage and a new key. |
| Webhook missing, invalid, or duplicated | Poll the persisted ID as needed. Deduplicate verified notifications by job ID. |

## Common mistakes

- Splitting CSV on commas or renumbering rows after filtering.
- Using one idempotency key for several jobs or rotating the key after a timeout.
- Sending video count as an unsupported generation flag.
- Resubmitting all rows after one fails or counting a failed job as free without evidence.
- Delivering a folder with no manifest entry for missing outputs.

## References

- Read before connecting. [Setup](references/core-setup.md)
- Read before submitting or resuming. [Jobs](references/core-jobs.md)
- Read for approval and budget rules. [Cost](references/core-cost.md)
- Read before preparing row references. [Media inputs](references/core-media-inputs.md)
- Read when service errors interrupt delivery. [Errors](references/core-errors.md)
- Read before parsing, submitting, and packaging. [Workflow](references/workflow.md)
- Read before accepting row outputs or the manifest. [QA rubric](references/qa-rubric.md)
