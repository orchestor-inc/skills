---
name: orchestor-background-music
description: >-
  Background music for videos, games, and presentations with Orchestor. Deliver a checked cue and, when requested, a video mixed with that cue.
  Use when: "make background music", "create a music bed", "music under narration", "generate an instrumental cue", "make a seamless music loop", "fit a new soundtrack to this clip", "BGM を作って", "歌声なしの曲を作って".
  Chain with: orchestor-video-timeline (assemble a larger cut). NOT for: mixing an existing track only (use orchestor-video-timeline) or creating spoken narration (use orchestor-text-to-speech).
license: MIT
version: 1.1.1
metadata:
  version: 1.1.1
argument-hint: "<mood, tempo, length, use> [video to mix]"
allowed-tools: Bash
---

# Background music with Orchestor

Make a cue that fits the brief and leave room for dialogue when the cue sits under speech. Default to instrumental. Return the checked audio and, if requested, a finished mix that preserves the intended source audio.

## Quick reference

| User wants | Command | Note |
| --- | --- | --- |
| Choose and price a model | `orc music models list`, `orc music models get <model>` | Check current capabilities and the per-audio rate. |
| Make one cue | `orc music generate` | State approximate length, tempo, style, and vocal constraints in the prompt. |
| Use the fixed Music 1.0 route | `orc music generate-default` | Verify its flat job price first. |
| Fit the cue to an existing video | `orc timeline audio`, `orc timeline plan`, `orc timeline render` | Cut or join separately only when needed. Use the timeline soundtrack for gain, repeat, and fade. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md). Use the CLI or matching MCP tools in the selected workspace. Use the CLI for a stage whose MCP tool is unavailable. **Gate** — Every planned stage has a route.
2. **Intake.** Read the request and inspect any media first. Ask up to four unresolved questions in one batch with two to four options and a recommendation each. In unattended work, choose recommended preferences and record them. **Gate** — Confirm the intended use, target length, mood, and whether to deliver audio, a mix, or both. If a mix was requested, obtain the video and determine which audio to retain.
3. **Plan.** Write the cue brief with mood, tempo, length, use, instruments, vocal policy, and ending or loop. If mixing, measure the cut and record how to preserve dialogue, body timing, music level, and fade or repeat. Run `orc music models get <model> --json` (for example, `lyria-3-pro`) and check the planned timeline inputs using the [workflow](references/workflow.md). **Gate** — The chosen model can make the requested cue and the edit has enough source coverage.
4. **Quote the whole job.** Read [cost](references/core-cost.md). Quote each planned paid stage in the workspace billing unit. Include cue generation, any required audio extraction, any separate timeline audio edit, and render. Run `orc music models get <model> --json` for catalog music and multiply the `data.model.pricing` per-audio rate by the planned take count. For `orc music generate-default`, use the flat Music 1.0 job rate. Use `estimated_credits` or `estimated_usd` from `orc timeline plan` for the intended cut. Use `--dry-run` to preview the exact request. The preview contains no price. Report quantities, subtotals, total, and estimated time if known. **Gate** — Proceed after one approval for all stages or within the user's authorization. Unattended work requires a verified quote within the stated budget. Pause if a required rate is unavailable.
5. **Produce.** Preview the request from the workflow. Submit the approved cue once using `orc music generate --model MODEL --prompt PROMPT --idempotency-key KEY --json` and save its job ID. Use `orc music generate-default --prompt PROMPT --idempotency-key KEY --json` for the approved fixed route. Use `orc jobs status <id>` and `orc jobs result <id>` to retrieve it. The music commands use job polling without `--wait`. **Gate** — Retrieve the audio before starting any paid fit.
6. **Judge and fix.** Listen to the cue and apply the [QA rubric](references/qa-rubric.md). Measure length and listen to the ending or across the loop seam. Fix trim, fade, or level in the edit first if that addresses the defect. Regenerate only for a named defect, with one change per round, for at most three rounds. Check remaining authorization before spending. **Gate** — Approve the cue for the requested use or report the failed and unverified checks.
7. **Assemble.** If requested, use the verified cue for the soundtrack and approved original audio as the timeline's audio axis. If you need to extract speech, pass the saved video URL to `orc video audio-detach --video-url VIDEO_URL --json`. For a standalone audio edit, save the JSON body and run `orc timeline audio --stdin --json < audio.json`. The mix body includes `audio.duration_seconds` and `audio.url` for speech, `video` slots, and `soundtrack.url` for the cue. Run `orc timeline plan --stdin --json < mix.json` for pricing before approval and again with the real media URLs. When valid and within the approved total, run `orc timeline render --stdin --json < mix.json`. Timeline commands take no positional JSON path or idempotency key. Save the render job ID and watch the finished mix. **Gate** — Verify speech audibility, music timing, and the full video duration.
8. **Deliver.** Return the checked URLs, model IDs, job IDs, charges, and any known gaps in the asset blocks. Include the job summary below. **Gate** — Each delivered file has a QA result and each paid stage has a recorded job ID and charge or an explicit estimate.

## Intake options

| Decision | Options |
| --- | --- |
| Mood and tempo | **Recommended** match the edit's pace. Offer calm and slow, steady and neutral, or energetic and fast. Record a BPM target when it matters. |
| Length and ending | **Recommended** match a supplied video's measured length and fade. Offer a fixed cue with an ending, a seamless loop, or a cue timed to specific edit points. |
| Vocals | **Recommended** instrumental. Offer a wordless vocal texture or lyrics only when requested and supported. |
| Output | **Recommended** a standalone cue unless a mix was requested. Offer cue only, cue and mixed video, or cue with loop points. |

## Deliver

Use the user's language. Keep URLs, model IDs, and job IDs as returned. Repeat the asset block for the cue and the mix when both were requested.

```text
**<deliverable> × n** — <url> …
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>

Job summary
- Assets: <cue and optional mix>
- Total spent vs quoted: <actual total> / <approved total>
- Next: <optional adjustment or none>
```

Include intermediate job IDs and charges in the summary. Use the workspace billing unit and label an estimated or unknown charge.

## Errors

| Failure | Action |
| --- | --- |
| Music price unavailable | Report the missing rate and pause before paid work. |
| Vocal or duration check fails | Name the defect. Try a cut or fade for small duration mismatches, or revise one prompt variable for a new take within approval. |
| Timeline plan is invalid | Correct timing, coverage, or audio inputs and recheck the plan. |
| HTTP 402 or an ambiguous submission | Stop on insufficient credits. For a lost response, recover the original job before resubmitting. |

Read [shared errors](references/core-errors.md) for recovery.

## Common mistakes

- Treating the requested length or BPM as an exact model control.
- Adding vocals to a bed meant for narration without a request to do so.
- Replacing the video dialogue when the brief calls for music underneath it.
- Quoting just the cue when the user requested a finished mix.

## References

- Read before selecting a route. [Setup](references/core-setup.md)
- Read before submitting or recovering a job. [Jobs](references/core-jobs.md)
- Read before estimating or spending. [Cost](references/core-cost.md)
- Read before preparing the source clip or audio. [Media inputs](references/core-media-inputs.md)
- Read before handling a shared error. [Errors](references/core-errors.md)
- Read before planning a cue or fitting it to a cut. [Workflow](references/workflow.md)
- Read before approving the cue or mix. [QA rubric](references/qa-rubric.md)
