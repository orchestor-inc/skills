---
name: orchestor-model-comparison
description: >-
  Compare Orchestor image or video models on one prompt and recommend a model for that use.
  Use when: "compare image models", "compare video models", "same prompt across models", "side-by-side model test", "which model renders this best", "同じプロンプトでモデル比較", "動画モデルを比較".
  Chain with: orchestor-generate (produce more assets with the selected model).
  NOT for: generating one asset (use orchestor-generate) or making different ad concepts (use orchestor-ad-creative-variations).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<prompt> [reference, image or video, settings, budget]"
allowed-tools: Bash
---

# Orchestor model comparison

Compare 3–5 catalog models on one image or video brief. Keep the same prompt, reference and its role, output count, and shared settings across all candidates. Judge every output against the same rubric and recommend a model for the user's use case.

## Quick reference

| Need | Command | Decision |
| --- | --- | --- |
| Discover compatible models | `orc image models list --json` or `orc video models list --json` | Choose one modality and one reference role for the comparison. |
| Verify settings and prices | `orc image models get MODEL --json` or `orc video models get MODEL --json` | Read each candidate's operation settings, limits, and pricing. |
| Produce one sample per model | `orc image generate` or `orc video generate` | Set `--aspect-ratio` and `--num-images 1` for stills. Use `--wait` and a distinct `--idempotency-key` per model. |
| Resume or inspect a job | `orc jobs status`, `orc jobs result` | Use the original workspace and job ID. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md). Use the CLI or exposed MCP tools with idempotency support in the selected workspace. **Gate** — Catalog and job tracking are accessible.
2. **Intake.** Read the brief, prompt, and optional reference first. Use a supplied prompt verbatim unless the user approves an edit. If the brief is clear and has no verbatim prompt, write one shared prompt from it and include it in the quote. Record the target format, required settings, and the quality or cost priority. Ask only unresolved questions in one batch of up to four using the options below. Record recommended defaults when unattended. **Gate** — One prompt and the required media are available, with permission for any real face or voice.
3. **Plan.** Produce a comparison matrix with 3–5 exact model IDs, the reason each qualifies, and identical request settings. List models first, then get each candidate's schema and rate. Default to three eligible models. Choose by required capabilities, documented rates, and the user's priority. Freeze the [rubric](references/qa-rubric.md), including one observable use-case requirement. For a slow push-in, check that the subject grows smoothly in frame without a jump or an unplanned pan. **Gate** — Every model supports the shared settings, and the user has agreed to any change to their requirements.
4. **Quote the comparison.** Use `data.model.pricing` from each catalog detail. Apply the rate for text or reference input at the planned settings, count, duration, and billing minimum. Show one line per model, the total credits, and approximate time if known. Mark an unverified rate as unknown and hold the run. **Gate** — The full quote is covered by approval or the stated budget. An unattended run requires a covering budget.
5. **Produce.** Follow the [workflow](references/workflow.md) to preview and submit one job per model. Persist each key and the exact request before submission, then save each job ID. Recover a timeout using the original job ID or the identical keyed request if acceptance is uncertain and the job cannot be located. **Gate** — Each candidate has a tracked result or a recorded failure.
6. **Judge.** Open the actual images or play the clips. Mark the same rubric rows PASS or FAIL with one observation per failed row. Record missing samples as unavailable. Measure time on the same basis for every model and label that basis. **Gate** — Every scored result was inspected.
7. **Fix.** Recover existing results and correct any scoring or measurement mistake first. If a request defect invalidates the comparison, name it, change one setting for every affected model, and quote any new jobs. Preserve the original run and cap repairs at three rounds. **Gate** — The compared results share the frozen inputs, and gaps are recorded.
8. **Deliver.** Assemble the comparison table and recommend the best passing model for the stated priority. **Gate** — Every candidate is accounted for and the recommendation cites observed results.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Shared prompt | Recommended — paste the exact prompt. Or provide a short brief and approve one shared prompt. |
| Output type | Recommended — follow the intended asset. Choose a still image or a short clip. |
| Output settings | Recommended — use the target placement's ratio and the lowest suitable common resolution. Or specify a required ratio, resolution, and clip duration. |
| Decision priority | Recommended — prioritize brief adherence and required QA checks. Or prioritize lowest credits or shortest measured time among passing outputs. |

## CLI preview

Use `--aspect-ratio` for either modality. Use `--num-images 1` for stills and `--duration-seconds` for clips. For a still reference use `--image-urls`. For a video opening frame use `--image-url` with a direct HTTPS URL. Prepare a local reference once with the media inputs guide. The previews show separate still and clip routes. Use the same settings and prompt for every model in the [workflow](references/workflow.md).

```bash
orc image generate --model gpt-image-2.6 --prompt 'A cobalt ceramic mug on pale linen, side view with the entire handle visible' --aspect-ratio 1:1 --resolution 1K --num-images 1 --idempotency-key comparison-demo-gpt-image-2.6 --wait --json --dry-run
orc video generate --model seedance-2.5 --image-url https://media.example.com/mug.png --prompt 'Slow camera push toward the mug. Keep the mug stationary and retain the handle shape.' --duration-seconds 5 --aspect-ratio 16:9 --resolution 720p --generate-audio false --idempotency-key comparison-demo-seedance-2.5 --wait --json --dry-run
```

## Deliver

Use the user's language and preserve model IDs and flags. Provide one row per candidate, including failed and pending jobs.

| Model | Credits | Time | Rubric result | URL |
| --- | --- | --- | --- | --- |
| <model ID> | <actual or labeled quote> | <elapsed and timing basis, or unavailable> | <PASS/FAIL rows, or unavailable with reason> | <verified URL or unavailable> |

Repeat for each delivered sample.

**<comparison sample> × 1** — <url>

- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>

Summarize the shared settings, asset list, total credits spent versus quoted, and the recommended model with the deciding rubric result and trade-off. If all candidates fail, name the blocking requirement and the next comparison to try.

## Errors

| Failure | Action |
| --- | --- |
| Fewer than three models support the shared settings | Show the limiting setting and ask which requirement can change. Keep the reference and its role unless the user approves a change. |
| Required rate is missing | Report the unpriced candidate and hold the comparison before submission. |
| Model becomes unavailable after approval | Record the missing result and keep passing outputs. Obtain approval for a replacement and its revised quote. |
| Timeout or HTTP 402 | Recover a timed-out job by ID. On 402, stop further submissions and reconcile accepted jobs. |

## Common mistakes

- Rewriting the prompt for each model or silently dropping a reference.
- Comparing a different duration, ratio, or reference role on one candidate.
- Treating unknown charges or missing timings as zero.
- Ranking an unreadable result or claiming one sample establishes a general winner.

## References

- Read before connecting. [Setup](references/core-setup.md)
- Read before submitting or resuming. [Jobs](references/core-jobs.md)
- Read for approval and budget rules. [Cost](references/core-cost.md)
- Read before preparing reference media. [Media inputs](references/core-media-inputs.md)
- Read when a job or catalog request fails. [Errors](references/core-errors.md)
- Read before shortlisting, quoting, and submitting. [Workflow](references/workflow.md)
- Read before freezing criteria or comparing media. [QA rubric](references/qa-rubric.md)
