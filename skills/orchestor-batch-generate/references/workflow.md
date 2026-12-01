# Run a batch from CSV or JSON

## Normalize and validate

Use a CSV parser such as Python's `csv.DictReader` with a UTF-8 file opened with `newline=""`. Preserve quoted commas and quoted newlines. For JSON, parse an array of objects. Treat values as data when building command arguments.

```csv
prompt,ref,ratio,count
"Blue mug, side view",,1:1,2
"Amber bottle, front view",,4:5,1
```

```json
[
  { "id": "mist", "prompt": "Ocean mist rolls inland", "ref": null, "ratio": "16:9", "count": 1 },
  { "id": "rain", "prompt": "Rain slides down a window", "ref": null, "ratio": "16:9", "count": 2 }
]
```

Use an optional unique `id` or derive one from the original record order, such as `row-0001`. Detect duplicate IDs and keep the mapping when sorting or filtering. Use generated safe folder names if a supplied ID is unsafe as a path. Validate nonempty prompt text, a positive integer count, and a supported ratio. Blank or null `ref` means text-only. Review any direct image URL or authorized local image for readability, type, and model limits. Upload local images as described in the media guide. For stills, an image reference goes into `--image-urls`. For clips, use `--image-url` if the reference is the opening image. If the brief calls for a different reference role, choose a model and input field that support it. Preserve the role in the row plan.

Choose one compatible catalog model for the batch when possible. Get each chosen model with `orc image models get MODEL --json` or `orc video models get MODEL --json`. Check request-specific capabilities, including reference support, ratio, and video duration. Inspect image `max_images` before using `--num-images`. Split over-limit counts into on-model jobs. For video, expand the count to one request per clip. Record each row's model, settings, output count, and job splits in source order.

## Quote

Build the quote from verified pricing for each row's model and settings. Apply any count tier, duration minimum, or reference-specific rate. Example image quote at 1.25 credits per image. Row 1 has 2 × 1.25 = 2.50 credits, and row 2 has 1 × 1.25 = 1.25 credits. The total is 3.75 credits. Recalculate against the current catalog before submission. Set expected timing from known rates or measurements when available.

## Submit and track

Assign a unique run ID. Compose ASCII job keys from the run ID, stable row token, and job index. Persist the exact request, workspace, key, and submission state before sending. Write job IDs to the ledger as responses arrive. Persist updates atomically so an interrupted write cannot corrupt the last usable state.

These examples preview the first image row and a single five-second clip. For production, use the planned settings in the intended workspace, substitute the run-specific keys, and remove `--dry-run` after the full batch is authorized.

```bash
orc image generate --model gpt-image-2.6 --prompt 'Blue mug, side view' --aspect-ratio 1:1 --resolution 1K --num-images 2 --mode async --idempotency-key batch-demo-row-0001-job-01 --json --dry-run
orc video generate --model seedance-2.5 --prompt 'Ocean mist rolls inland' --aspect-ratio 16:9 --duration-seconds 5 --resolution 720p --generate-audio false --mode async --idempotency-key batch-demo-mist-job-01 --json --dry-run
```

Space requests to stay within the documented workspace rate limit and submit up to its concurrency limit. When unknown, start with one in-flight job. Without a receiver, call `orc jobs status JOB_ID --json` in the original workspace. Space status reads by the service hint, or start at five seconds between checks of the same job. Stop polling a terminal job and use `orc jobs result JOB_ID --json` to fetch a ready result. For an existing receiver, add its `--webhook-url` to the async request. Verify signatures, accept only ledger job IDs in the selected workspace, and use the notification to trigger the same result lookup. Poll as a fallback for a missing notification.

## Recover

- For transient transport errors, HTTP 429, and retryable 5xx, honor the indicated delay. Otherwise back off with jitter, for example at 2, 4, and 8 seconds plus jitter. Bound automatic retries to three per failed operation and retain the row and job state if exhausted. Reduce concurrency if the service throttles the queue.
- On a submit timeout, resume by job ID if one was returned. When no ID is available, check the ledger and look for the existing request with `orc jobs list` using model and submission time. Confirm identity before adopting a listed job. If still uncertain, replay only the exact saved request with the original key within the supported replay window. If the replay window is unclear or elapsed, reconcile the job and charge before considering a new submission. Resolve an in-progress key conflict using the server delay and the original request. Hold conflicting payloads for inspection.
- For invalid inputs, unavailable models, auth or entitlement errors, cancellations, and permanent failures, record the cause and stop the affected action. On 402 or lost workspace access, pause the submission queue. A terminal generation failure ends tracking for that attempt. Consider a new attempt for the same request only if the service identifies a transient, retryable cause, the original charge is reconciled, and the quote or budget covers the new attempt. Use a new key for the new paid attempt. Retain the original attempt in the ledger.

## Collect

Read every artifact URL from the result. Inspect the files or playback and save the verified assets under `batch-RUN_ID/rows/ROW_TOKEN/` with stable names such as `asset-01.png` or `asset-01.mp4`. Map each relative file path back to its artifact URL and job ID. Keep signed URLs within the authorized delivery. Keep the run ledger private.

Ship `batch-RUN_ID/manifest.json` alongside the row folders. Use the fields below and include one entry for every source row, even when it has no assets.

| Field | Value |
| --- | --- |
| `row_id` and `source_record` | Stable ID and original record number. |
| `model` and `requested_count` | Model used and total output count requested for this row. |
| `status` | `complete`, `partial`, `failed`, `pending`, or `excluded`. |
| `assets` | One entry per delivered asset with `url`, `path`, `job_id`, and inspection result. |
| `jobs` | Job IDs, statuses, and any safe error or request IDs, including attempts without an output. |
| `quoted_credits` and `actual_credits` | Row quote and verified charge, with null when the actual charge is unknown. |

A complete row has all requested outputs and passes required checks. Mark a row partial if at least one but fewer than the requested number of acceptable assets is available. Keep any pending job status in the row's job records. If an asset cannot be saved locally but its link was verified, record the link and the missing local path. Include a separate list of failures, pending jobs, and exclusions in the delivery summary with the next action for each.
