---
name: orchestor-prompt-improve
description: >-
  Diagnose an image or video prompt and deliver two or three revised prompts with explanations.
  Use when: "improve my image prompt", "rewrite this video prompt", "fix this prompt", "why did this render look wrong", "give me better prompt variants", "画像プロンプトを改善", "動画プロンプトを添削".
  Chain with: orchestor-generate (produce assets from the chosen prompt).
  NOT for: generating an asset from a brief without a rewrite request (use orchestor-generate) or editing an existing video file (use orchestor-video-edit).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<prompt> [failed result, intended format, optional tests]"
allowed-tools: Bash
---

# Orchestor prompt improvement

Diagnose a supplied prompt and write two or three complete replacements. Preserve the subject, facts, references, and hard requirements. Deliver text by default. Run at most one optional test per variant when requested and covered by a whole-test quote.

## Quick reference

| Need | Route | Decision |
| --- | --- | --- |
| Diagnose and rewrite | Review the text and any supplied result | Use the prompt structure below. No Orchestor calls are needed. |
| Price requested tests | `orc image models get MODEL --json` or `orc video models get MODEL --json` | Choose one model with a known rate and support for the requested settings. |
| Run an authorized test | `orc image generate` or `orc video generate` | Use `--aspect-ratio` and either `--num-images 1` or `--duration-seconds`. Keep the model and settings fixed. Use `--wait` and a unique `--idempotency-key` per variant. |
| Recover a test result | `orc jobs status`, `orc jobs result` | Use the original job ID to resolve a timeout. |

## Workflow

1. **Setup.** Start with the prompt text and any viewable attachment. Read [setup](references/core-setup.md) and choose a workspace and CLI or MCP route only for requested tests. **Gate** — The text can be reviewed without a connected account.
2. **Intake.** Read the exact prompt, brief, attachments, and any settings from the original run. Inspect the bad result if available. In one batch, ask only unresolved questions, at most four, using the options below. Record recommended defaults when unattended. **Gate** — The source prompt and intended output are clear. Consent is in place for requested tests using a real face or voice.
3. **Diagnose and plan.** Audit subject, action, composition, lighting, lens, style, and constraints. For video, also audit subject motion, camera movement, duration, and sequence of beats. Mark omitted, vague, and conflicting instructions. Describe visible defects separately from likely causes. Draft two or three copy-ready variants with one leading change or priority per variant. Explain each change and what to watch for. **Gate** — Each variant preserves the brief and resolves a named issue.
4. **Cost gate.** For text-only work, proceed at zero credits. If the user requests tests, check the same model's catalog settings and `data.model.pricing` for each variant. Quote one output per variant, with a line per variant, total credits, and time if known. If pricing or support is unknown, deliver the text and flag the blocked tests. **Gate** — Each test is requested and the full quote is covered by approval or budget. Unattended tests require a covering budget.
5. **Produce.** Follow the [workflow](references/workflow.md). Return the text even if tests are pending. For authorized tests, keep model, references, ratio, resolution, count, duration, and other request settings fixed. Preview, save one key per variant, and submit each exactly once with `--wait`. Save job IDs. **Gate** — Each variant is copy-ready and any requested test is tracked.
6. **Judge.** Check every rewrite against the [rubric](references/qa-rubric.md). Open any produced image or play any clip and compare it to the planned observable change. If a test did not run, label the rewrite untested. **Gate** — Every reported test finding comes from inspected media.
7. **Fix.** Revise text first. Name one remaining defect and change one variable per round, up to three text repair rounds. Honor the one-test cap per variant and report any failed or unavailable samples. **Gate** — The rewrites pass the text checks or show their remaining gaps.
8. **Deliver.** Assemble the diagnosis, variants, change notes, and any optional test results. **Gate** — The user can copy each complete prompt and see which checks were performed.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Source prompt | Recommended — paste the exact text. Or attach the prompt file. Include any prior render when available. |
| Failure to address | Recommended — fix the clearest visible or textual problem first. Or prioritize framing, lighting, or motion. |
| Intended format | Recommended — keep the original output type and settings. Or specify a new still or clip format. |
| Test scope | Recommended — text only. If requested, offer one sample per variant with a covering quote. |

## Optional test previews

For requested tests, use these request shapes after matching the model schema and price. Use the same model and settings for every variant and a different `--idempotency-key` for each. The examples show separate still and clip routes.

```bash
orc image generate --model gpt-image-2.6 --prompt 'Green glass vase on a neutral windowsill, eye-level full vase, soft light across the left rim, editorial photography, uncluttered background' --aspect-ratio 1:1 --resolution 1K --num-images 1 --idempotency-key prompt-demo-image-a --wait --json --dry-run
orc video generate --model seedance-2.5 --prompt 'Green glass vase on a windowsill. Hold the first 2 seconds, then push in slowly for 3 seconds with the entire rim in view. The vase and room stay still.' --duration-seconds 5 --aspect-ratio 16:9 --resolution 720p --generate-audio false --idempotency-key prompt-demo-video-a --wait --json --dry-run
```

## Deliver

Use the user's language. Give one concise diagnosis and two or three numbered code blocks with complete prompts. For each, explain the changed instruction, intended effect, and remaining assumption.

For each tested asset, add the completed result.

**<variant test image or clip> × 1** — <url>

- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>

Summarize the variants, any test links and failed jobs, credits spent versus quoted, and which variant to try first and why. For text-only delivery, report zero credits and untested variants.

## Errors

| Failure | Action |
| --- | --- |
| Source prompt missing | Ask for the exact text or prompt file. |
| Prior result inaccessible | Diagnose the text and identify which visual findings need a viewable result. |
| Test price or requested model unavailable | Deliver the rewrites and report the blocker. Ask before switching the model or settings. |
| Test wait expires or HTTP 402 | Resolve timeouts by job ID. On 402, stop further submissions and deliver the text and any available results. |

## Common mistakes

- Replacing the user's subject while making a prompt more specific.
- Treating a possible cause as a confirmed diagnosis.
- Adding contradictory camera or lighting instructions to the same shot.
- Running tests when the request calls for text only.

## References

- Read before connecting for requested tests. [Setup](references/core-setup.md)
- Read before submitting or recovering a test. [Jobs](references/core-jobs.md)
- Read for approval and budget rules. [Cost](references/core-cost.md)
- Read before preparing reference media for a test. [Media inputs](references/core-media-inputs.md)
- Read when a requested test cannot proceed. [Errors](references/core-errors.md)
- Read before diagnosing, rewriting, and testing. [Workflow](references/workflow.md)
- Read before delivering prompts or scoring samples. [QA rubric](references/qa-rubric.md)
