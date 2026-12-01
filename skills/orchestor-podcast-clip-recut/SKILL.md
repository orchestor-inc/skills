---
name: orchestor-podcast-clip-recut
description: >-
  Find self-contained moments in a podcast or interview and deliver 3–5 titled, captioned vertical clips.
  Use when: "recut this podcast into clips", "pull highlights from my interview", "make podcast Shorts", "make captioned audiogram clips", "select highlights from a long conversation", "ポッドキャストから縦型クリップを作って", "対談の切り抜きに字幕を付けて".
  Chain with: orchestor-text-to-speech (source transcription), orchestor-captions (reviewed captions), orchestor-video-timeline (audio-only layout).
  NOT for: captioning one locked edit (use orchestor-captions), a transcript alone (use orchestor-text-to-speech), or reformatting a preselected social cut (use orchestor-social-vertical-video).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<podcast or interview video or audio> [3–5 clips] [target platform] [cover art] [budget]"
allowed-tools: Bash
---

# Orchestor podcast clip recut

Deliver 3–5 distinct 9:16 clips, each 20–60 seconds, with an accurate title and readable captions. Use the original speech and preserve the speaker's meaning. For video, keep the active speaker visible through each turn. For audio, compose an audiogram with a still and the recorded speech.

## Quick reference

| Need | Command or route | Decision |
| --- | --- | --- |
| Source transcript | `orc stt transcribe --audio-url` | Use matching audio from the video or extract it. Read word times and listen for speaker turns. |
| Exact video selects | `orc video trim --precision exact --audio keep` | Trim the original workspace video by source timestamps. |
| Portrait reframe | Existing 9:16 framing or a local crop, split-screen, or contained layout | Preserve mouths, gestures, context, and original audio. |
| Audio-only format | `orc timeline compose --stdin --json` | Combine the cover image with a timed MP4 carrying a waveform and the excerpt audio. |
| Captions | Reviewed SRT and local burn-in or `orc video generate --model veed-subtitles` | Rebase cue times to the final clip origin. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md). Confirm the workspace and CLI or exposed MCP route, and check local media editing tools for the chosen layout. **Gate** — The recording can be opened and the required formats can be produced.
2. **Intake.** Read the recording, brief, speaker names, exclusions, cover art, and any transcript. Measure its duration and verify editing and release permissions. Ask only unresolved questions in one batch of up to four using the choices below. For unattended work, record the defaults and hold if the source or required permission is missing. **Gate** — A playable recording and a defined delivery target are available.
3. **Plan.** Write the clip count, 20–60 s bounds, candidate criteria, layout and caption route, and a per-clip template with source in/out, hook, point, and title. Fill in source times after transcription if word times are pending. **Gate** — The full job has bounded counts, source duration, and export routes for quoting.
4. **Quote the whole recut.** Use the STT 1.0 rate per started source minute for each measured chunk, and the Audio Detach flat rate if extracting through Orchestor. Quote the flat Video Trim rate per video select or the flat Timeline Compose rate per audio select. Include any paid artwork and caption burns. Use the current `orc video models get veed-subtitles --json` style rate when selected and apply the 60-second minimum to each caption export. List local steps at zero Orchestor credits. Get the operation rates from the [recipe](references/workflow.md) and pause before any paid work if a required rate is missing. **Gate** — Approval or a stated covering budget covers all stages. Unattended runs require a covering budget.
5. **Transcribe and select.** Transcribe the matched audio with `orc stt transcribe` and sentence segmentation, or reuse an already verified timed transcript. Recover returned jobs with `orc jobs status` and `orc jobs result`. Listen to each candidate and its surrounding context. Pick the strongest 3–5 complete thoughts, with an opening hook, standalone point, and ending. Record exact timecodes, titles and reasons. **Gate** — Every selected range is 20–60 s and preserves meaning without the rest of the episode.
6. **Trim, reframe and caption.** Follow the [recipe](references/workflow.md). For video, trim with exact precision and keep the speech, then frame for 9:16. For audio, build a timed waveform MP4 from the selected speech and combine it with a still using Timeline Compose. Rebase, review and burn in the SRT after picture lock. Submit once per billed operation, use keys and `--wait` where supported, and save all IDs. **Gate** — Each MP4 and caption file passes the [rubric](references/qa-rubric.md).
7. **Fix.** Name the failed check. Adjust ranges, crop or caption cues before ordering a new job. Verify coverage for any paid repair, change one variable per round, and stop after three rounds. **Gate** — Required checks pass or the remaining gap is recorded.
8. **Deliver.** Return clips with titles, source timestamps, and caption files. **Gate** — Every delivered clip maps to the original dialogue and to its costs and jobs.

## Intake choices

| Open decision | Choices |
| --- | --- |
| Source | Recommended — attach the cleanest available video. Alternatively supply the original audio or a direct authorized URL. |
| Count | Recommended — three distinct clips. Use four or five when the source has enough standalone points. |
| Framing | Recommended — track the active speaker with cuts or adjusted crops. Use a contained or split layout if both speakers matter. |
| Text | Recommended — original-language captions and short factual titles. Use the supplied glossary or platform style where provided. |

## CLI preview

Use a workspace video URL. Start and end are absolute source seconds and the exact trim keeps the original speech.

```bash
orc video trim --video-url https://storage.googleapis.com/example-creative-media/pj-files/episode.mp4 --start 84.2 --end 114.2 --precision exact --audio keep --json --dry-run
```

- Upload through `orc files upload-url create` with `--content-type`, `--size-bytes`, and `--filename`, then transfer to the signed storage URL as described in [media inputs](references/core-media-inputs.md).
- STT and Timeline Compose are dedicated operations. Look up their documented operation rates. Neither has a model lookup command. A dry run previews the request.
- For STT pass `--audio-url` and `--segmentation '{"mode":"sentence"}'`. Each chunk may be at most 600 s. Record its source offset and use a distinct `--idempotency-key`. STT, trim and compose return job IDs. Poll by ID and omit `--wait` on these commands.
- For each audio-only clip, use FFmpeg's `showwaves` filter on the excerpt audio and encode a timed MP4 carrying that same audio. Keep the cover as its own image file. Call `orc timeline compose --stdin --json` once per clip with `operation: "stack"`, the cover as `image.url`, the timed waveform MP4 as `video.url`, and a 1080 × 1920 output. Quote four clips as four times the flat Compose job rate.
- Prefer local framing and captions when the editor supports the layout and placement. For paid captions, pass the final MP4 via `--video-url`, the rounded-up measured `--duration-seconds`, and actual SRT text in the JSON `--captions` object's `srt` field.

## Deliver

**<clip title> × 1** — <MP4 url> · <SRT url>

- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>

Repeat per clip. Write the report in the user's language and keep IDs and flags verbatim. Include each source range and duration, the hook or point, the output ratio, all production jobs, and total credits spent versus quoted. Label estimates. Link the candidate list and identify one additional candidate or edit to try if useful.

## Errors

| Failure | Action |
| --- | --- |
| Transcript has uncertain names or timestamps | Listen to the source, correct the words and timing, or omit the uncertain passage. |
| Fewer than three usable moments | Report the gap and keep the strongest candidates. Ask before relaxing the selection criteria. |
| Tight crop cuts out speaker or reaction | Switch layouts or use a contained frame and preserve original speech. |
| HTTP 402 or a render timeout | On 402 stop new submissions. On timeout recover the existing job ID. Preserve passing clips in both cases. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Leading with setup that makes sense only to regular listeners.
- Cutting out a qualifier that changes the speaker's point.
- Applying one fixed center crop to a conversation with changing speakers.
- Using episode timecodes in a clip-local SRT or supplying an audio URL as the Compose video input.

## References

- Read before connecting. [Setup](references/core-setup.md)
- Read before submitting or resuming. [Jobs](references/core-jobs.md)
- Read before quoting transcription and exports. [Cost](references/core-cost.md)
- Read before opening or uploading episode media. [Media inputs](references/core-media-inputs.md)
- Read when a service fails. [Errors](references/core-errors.md)
- Read before recording source timecodes or exporting. [Workflow](references/workflow.md)
- Read before accepting candidate selections or exports. [QA rubric](references/qa-rubric.md)
