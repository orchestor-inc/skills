---
name: orchestor-music-video
description: >-
  Make a finished music video whose shots follow the beats and sections of a cleared song.
  Use when: "music video for my song", "edit visuals to the beat", "make an MV for my single", "animate the chorus", "cut a video to my original track", "自作曲のミュージックビデオ", "曲の拍に合わせて映像を作る".
  Chain with: orchestor-background-music (commission an original track), orchestor-generate (stills and motion), orchestor-video-timeline (final assembly).
  NOT for: a music bed alone (use orchestor-background-music) or an existing storyboard with no music-led edit (use orchestor-storyboard-to-video).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<owned or licensed song, or original music brief> [style] [aspect ratio] [budget]"
allowed-tools: Bash
---

# Orchestor music video

Make an MP4 paced to a song the user owns or has licensed for the intended video. Use an original generated track when requested and confirm its use is covered. Preserve the cleared mix and selected song range. Keep a fixed visual style across the cut and change the pace or imagery at audible section boundaries.

## Quick reference

| Need | Command or route | Decision |
| --- | --- | --- |
| Original track if needed | `orc music models get`, `orc music generate` | Quote one planned take with the visual and render budget. |
| Beat and section map | Media probe, player, and waveform | Measure actual duration and listen for downbeats, meter changes, and section entries. |
| Style key and shot stills | `orc image generate` with `--image-urls` for subsequent shots | Lock a checked reference and reuse it. |
| Motion | `orc video generate --image-url` | Animate checked stills with generated audio disabled. |
| Finished edit | `orc timeline plan`, `orc timeline render`, then `orc jobs result` | Set the song as the audio axis and use measured shots. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md) and confirm the workspace, CLI or exposed MCP route, and local playback and timing tools. **Gate** — The selected route can read the inputs, produce each stage, and verify the output.
2. **Intake.** Read the brief, audio, and references. Confirm permission to synchronize the recording and composition for the intended use, and secure consent for any real likeness or voice used. Ask only unresolved questions in one batch of at most four using the choices below. If unattended, record the defaults. If the track is missing, request it or get authorization for original music. **Gate** — A playable cleared track or an authorized original-music brief is available.
3. **Plan.** Measure supplied audio and map intro, verse, chorus, and other audible sections by source timestamp. Mark downbeats and accents and assign each shot a source offset and destination slot. Record one concept, a style key, a fixed prompt suffix, and a visual change at each section entry. For unmade music, plan against a bounded runtime, shot count, and billable motion seconds, then replace provisional timings after listening. **Gate** — The plan covers the chosen song range and each planned generation setting is supported.
4. **Quote the full production.** Read current catalog rates with `orc music models get` where applicable, `orc image models get gpt-image-2.6 --json`, and `orc video models get seedance-2.5 --json`. Include the planned music take, reference stills, shot stills, and billable image-to-video seconds. Run `orc timeline plan --stdin --json` on the bounded program for its render reserve. Include every other paid step and pause if any rate is unknown. **Gate** — Approval or a stated covering budget covers the total. Unattended runs require a covering budget.
5. **Produce and judge.** Follow the [recipe](references/workflow.md). If generating the song, listen and measure it before committing to shots. Recheck budget against the actual map. Generate the style key and inspect it, use it in shot stills, then animate only stills that pass. Save each job ID and key where supported, use `--wait` where available, and recover a timeout from the original ID. **Gate** — Music, stills, and motion pass applicable [rubric rows](references/qa-rubric.md).
6. **Assemble.** Replan the exact edit with actual timings and URLs. Keep slots contiguous and place section cuts at the nearest output frame. Render once and play the MP4 against the marked song. **Gate** — The song is in sync and the export passes the rubric.
7. **Fix.** Name the failed row. First adjust placement or trim within approved sources. For a paid repair, price it and verify remaining coverage. Change one variable per round and stop after three rounds. **Gate** — Required checks pass or the remaining gap is recorded.
8. **Deliver.** Return the MP4, section and shot map, and any commissioned song. **Gate** — Each delivered artifact has verified playback or readable content and its costs reconcile to the ledger.

## Intake choices

| Open decision | Choices |
| --- | --- |
| Track and range | Recommended — supply the full cleared song. Alternatively supply a cleared excerpt or request an original track with a maximum runtime. |
| Concept | Recommended — use one repeating visual motif. Offer a short narrative or an abstract performance edit when the brief supports it. |
| Output | Recommended — 16:9 at 1920 × 1080. Offer 9:16 at 1080 × 1920 for phone-first release. |
| Cut rhythm | Recommended — cut on section entries and selected accents. Offer slower held shots or a denser chorus if the music supports it. |

## CLI preview

Use the shot still as the first frame. Price the supported generated duration, then trim the clip in the timeline. The sample uses a landscape still. Use `adaptive` for the frame-conditioned example and measure the output.

```bash
orc video generate --model seedance-2.5 --image-url https://example.com/mv-still-01.png --prompt 'A red paper kite rises as the camera holds on a blue dusk skyline.' --duration-seconds 5 --aspect-ratio adaptive --resolution 720p --generate-audio false --idempotency-key kite-motion-01 --wait --json --dry-run
```

For an original song, check `orc music models get lyria-3-pro --json`. Submit with `orc music generate --model lyria-3-pro` using `--prompt` and a unique `--idempotency-key`. Specify target length in the prompt. Omit `--duration-seconds` and `--wait` from music generation. After approval, poll the song job by ID, fetch its result and measure the saved audio with `ffprobe`. Listen, write the actual beat and section map, and reconcile it with the approved cap before the first visual generation.

Run `orc timeline plan --stdin --json` on the planned edit before approval to quote the render. Run it again on the measured edit and send the same resolved body to `orc timeline render --stdin --json` once. Track render by job ID.

## Deliver

**<music video MP4> × 1** — <url>

- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>

Repeat for each delivered asset. Write the report in the user's language and keep IDs and flags verbatim. Link the beat and shot map and list the song source and selected range, runtime, ratio, production jobs, and actual credits spent versus quoted. Mark estimates and unknown charges. Give one next edit to try if it serves the brief. For the map, mark the model and job as not applicable.

## Errors

| Failure | Action |
| --- | --- |
| Track unavailable or rights unclear | Ask for a playable cleared copy or an approved original-track brief. Hold paid production. |
| Generated track exceeds bounds | Choose an agreed musical excerpt or revise the plan and quote before ordering visuals. |
| Motion source ends before its slot | Trim from a different verified source range, split on another beat, or quote a longer source. |
| Render estimate unavailable or HTTP 402 | Pause new submissions. Keep the planned edit, passing media, and job IDs. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Treating the requested BPM or duration as a measurement.
- Counting slot seconds as generation seconds when a model requires longer clips.
- Leaving generated shot sound in a song-led cut.
- Covering a missing beat with an unreviewed loop or freeze.

## References

- Read before connecting. [Setup](references/core-setup.md)
- Read before submitting or resuming. [Jobs](references/core-jobs.md)
- Read before pricing the full job. [Cost](references/core-cost.md)
- Read before opening or uploading source media. [Media inputs](references/core-media-inputs.md)
- Read when a service fails. [Errors](references/core-errors.md)
- Read before measuring music, generating shots, or rendering. [Workflow](references/workflow.md)
- Read before accepting shots or the final video. [QA rubric](references/qa-rubric.md)
