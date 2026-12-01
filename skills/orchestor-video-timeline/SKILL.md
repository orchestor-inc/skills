---
name: orchestor-video-timeline
description: >-
  Video timeline assembly and audio editing with Orchestor. Combine clips, narration, and a soundtrack, cut or join audio, or compose an overlay.
  Use when: "assemble these clips", "render my timeline", "put clips under narration", "join these audio files", "split audio into ranges", "put a picture over this video", "動画をつないで", "音声を結合して".
  Chain with: orchestor-video-edit (prepare clips), orchestor-text-to-speech (prepare narration), orchestor-background-music (make a soundtrack).
  NOT for: generating a new scene (use orchestor-generate), burning captions or trimming a single video (use orchestor-video-edit), or making new speech (use orchestor-text-to-speech) or music (use orchestor-background-music).
version: 1.1.1
metadata:
  version: 1.1.1
license: MIT
argument-hint: "<clips-and-audio> [cut order] [output settings]"
allowed-tools: Bash
---

# Video timeline assembly with Orchestor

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
3. **Plan gate.** Use saved media URLs from the same workspace. Measure source lengths and record cut points. Build the program using the [timeline schema](references/timeline-schema.md). For render, check the final program with the command in the cost gate. Review coverage, duration, and warnings and repeat the check after any program change. Verify media readability and duration separately. For standalone audio or compose, check the ranges or layout locally and preview the body with `--dry-run`.
4. **Cost gate.** Follow [the cost guide](references/core-cost.md). Run this preflight with the exact JSON you will send to render. Replace the sample program with yours.

   ```bash
   printf '%s\n' '{"audio":{"mode":"silence","duration_seconds":4},"video":[{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/clip-a.mp4","start":0,"duration":4}]}' | orc timeline plan --stdin --json
   ```

   Require `valid: true`. Use its `estimated_credits` or `estimated_usd` in the workspace billing unit and report `billable_minutes`. Render bills by the started minute of output. The preflight creates no job or charge. Use `--dry-run` to preview the exact request. The preview contains no price.

   For standalone audio and compose, use the matching row in [Orchestor Platform pricing](https://platform.orchestor.io/pricing) for USD-billed workspaces. Use the flat per-job Timeline Audio (`orchestor/timeline-1.0/audio`) or Timeline Compose (`orchestor/timeline-1.0/compose`) rate. These dedicated operations use their own pricing. If no applicable quote or rate is available, say “quote unavailable”, state the operation’s billing basis, and ask before submitting. Report job count, unit rate, total, and approximate time if known. **Gate** — Wait for explicit approval unless the user already authorized the work or the quote fits their stated budget. Unattended runs require a stated budget that covers the quote.

5. **Submit gate.** Save the approved body and submit it once. These timeline commands lack CLI `--wait` and `--idempotency-key` flags. Save each returned job ID. For job lookups, poll `orc jobs status <id>` until the result is ready, then fetch it with `orc jobs result <id>`. Use only these two commands for job lookups. If no ID arrived, resolve the original submission before trying again.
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
