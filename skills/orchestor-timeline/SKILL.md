---
name: orchestor-timeline
description: >-
  Assemble a cut from clips, narration, and soundtrack, join or cut audio, or overlay a still on a video in Orchestor.
  Use when: "assemble these clips", "render my timeline", "put clips under narration", "join these audio files", "split audio into ranges", "put a picture over this video", "動画をつないで", "音声を結合して".
  Chain with: orchestor-video-edit (prepare clips), orchestor-audio (prepare narration or soundtrack).
  NOT for: generating a new scene (use orchestor-generate), burning captions or trimming a single video (use orchestor-video-edit), or making new speech or music (use orchestor-audio).
license: MIT
metadata:
  version: 1.0.0
argument-hint: "<clips-and-audio> [cut order] [output settings]"
allowed-tools: Bash
---

# Orchestor Timeline

Assemble saved media into a finished cut, join or split audio, or place a still image with video. Preserve the intended clip order, timing, and soundtrack. Always plan the exact timeline program before rendering it.

## Quick reference

| User wants | Command | Note |
| --- | --- | --- |
| Check timing, coverage, and estimated cost | `orc timeline plan` | Returns validation and a quote without a render job. |
| Make an MP4 from a checked program | `orc timeline render` | Use the same program that passed plan. |
| Join selected audio parts or cut ranges | `orc timeline audio` | Use `concat` for one joined file and `split` for separate outputs. |
| Place a still over a video or beside it | `orc timeline compose` | Use `overlay` for picture-in-picture or `stack` for two regions. This command takes one still and one video. |

## Workflow

1. **Setup gate.** Read [setup](references/core-setup.md) once. Confirm the workspace and choose the CLI or MCP route.
2. **Intake gate.** Read the brief, assets, and prior decisions. Identify clip order, source cut points, narration or silence, and delivery dimensions. Ask only for missing decisions. Ask up to four questions, each with two to four options and a recommendation. If unattended, choose the recommended preference and log it. Resolve any required media or user-controlled timing before submission.
3. **Plan gate.** Use saved media URLs from the same workspace. Measure the source lengths and record each cut point. Build the program using the [timeline schema](references/timeline-schema.md). Run `orc timeline plan` once on the final body. Require `valid: true` and review coverage, duration, and warnings. Run plan again after any program change. Plan does not fetch media, so check asset readability and duration separately. For standalone audio or compose requests, check the ranges or layout locally and preview the body with `--dry-run`.
4. **Cost gate** — Follow [cost and approval](references/core-cost.md). Use the plan's `estimated_credits` and `billable_minutes` for render. Standalone audio and compose use flat per-job rates for `orchestor/timeline-1.0/audio` and `orchestor/timeline-1.0/compose`. Try `orc estimate` on the exact operation input, or use a current unit price for that operation when available. If there is no credit quote or matching rate, stop and report the missing price. State job count, unit cost, total credits, and approximate time if known. Wait for explicit approval unless the shared cost gate already authorizes the spend. Unattended submissions require a stated budget that covers the quote.
5. **Submit gate.** Save the approved body and submit it once. These timeline commands lack CLI `--wait` and `--idempotency-key` flags. Save each returned job ID and track it with `orc jobs status` and `orc jobs result`. If no ID arrived, check existing jobs before attempting another submission.
6. **Judge gate.** Open the result and check each relevant row in the [QA rubric](references/qa-rubric.md). Mark PASS or FAIL after checking transitions, sound, and the end of the cut.
7. **Fix gate.** Adjust one item, such as a clip boundary or soundtrack gain, before considering an upstream re-edit. Change one variable per round and stop after three rounds. Plan a changed render again and check remaining approval before spending.
8. **Deliver gate.** Return the checked MP4 or audio URLs in order using the report below. Include any partial results and remaining gaps.

## Timing and layout

`audio.duration_seconds` sets the finished video length, even in silence mode. Each video slot has a timeline `start` and `duration`. Use `source_in` to set the offset in the source file. Place slots consecutively and use the incoming slot's transition to bound an overlap. Use the standalone compose command when the edit calls for a still image over a video or a side-by-side layout.

## Examples

Save the minimal JSON from the [timeline schema](references/timeline-schema.md) as `timeline-minimal.json` and replace its sample URL with a saved video from the workspace. Run the first command without `--dry-run` to validate the real program. Run the second without `--dry-run` only after a valid plan and cost approval.

```bash
orc timeline plan --stdin --json --dry-run < timeline-minimal.json
orc timeline render --stdin --json --dry-run < timeline-minimal.json
```

## Deliver

Use the user's language and keep IDs and flags as returned. List split audio files in range order. Share a separate report entry for each job with a different cost or model. When the user asked for a plan only, return duration, coverage, warnings, and the quote with no render job ID. Omit raw JSON.

**<deliverable> × n** — <url> …
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>

## Errors

| Failure | Action |
| --- | --- |
| Plan rejects a gap, excessive overlap, or short coverage | Correct slot timing or transition length, then run plan again before rendering. |
| Plan passes but media cannot be opened | Check that every source is saved in the selected workspace and still available. Replace unreadable input and plan again. |
| Silence mode conflicts with audio or ducking | Remove audio source settings and ducking, or use narration as the audio axis. |
| Split range or compose layout rejected | End each range after its start. Use layout fields that apply to the selected compose operation. |
| HTTP 402 | Stop. Keep the checked program and explain how to resume after topping up or changing plans. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Rendering a revised program before planning it again.
- Treating a successful plan as proof that source files are readable or long enough.
- Confusing source offsets with timeline positions.
- Leaving gaps between clips or adding a transition to the first clip.
- Mixing `stack` and `overlay` layout fields.

## References

- Read before choosing the CLI or MCP route. [Setup](references/core-setup.md)
- Read before submitting or resuming a job. [Jobs](references/core-jobs.md)
- Read before quoting or spending. [Cost and approval](references/core-cost.md)
- Read before passing a file or URL. [Media inputs](references/core-media-inputs.md)
- Read before handling a shared CLI or API error. [Errors](references/core-errors.md)
- Read before building a timeline, audio, or compose request. [Timeline schema](references/timeline-schema.md) · [日本語](references/timeline-schema.ja.md)
- Read before inspecting the output. [QA rubric](references/qa-rubric.md) · [日本語](references/qa-rubric.ja.md)
