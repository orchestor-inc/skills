---
name: orchestor-captions
description: >-
  Produce reviewed, synchronized captions from an existing video's speech as an editable SRT or a captioned MP4.
  Use when: "caption this video", "burn in subtitles", "make an SRT", "add readable captions to this Reel", "fix the caption timing", "動画に字幕を付けて", "日本語の SRT を作って".
  Chain with: orchestor-video-edit (lock the cut first), orchestor-video-dubbing (requested target languages).
  NOT for: replacing spoken audio (use orchestor-video-dubbing) or an untimed transcript (use orchestor-text-to-speech).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<video> [SRT or burn-in] [platform] [approved captions or glossary]"
allowed-tools: Bash
---

# Orchestor captions

Turn the speech in a locked cut into readable timed captions. Preserve the spoken meaning, language, audio sync, and framing. Verify names, numbers, and any required verbatim wording against the source.

## Quick reference

| Need | Route | Check |
| --- | --- | --- |
| Matching audio track | Reuse supplied audio or use `orc video audio-detach` | Keep video time zero, including lead-in silence. |
| Transcript and timestamps | `orc stt transcribe` on the extracted or supplied audio | Keep word times and use sentence segments as a first pass. |
| Editable captions | Save reviewed cues as UTF-8 SRT | Open with the source video and check sync. |
| Permanent captions | `orc video generate --model veed-subtitles` with approved SRT | Check preset and placement on the rendered MP4. |
| Additional language | Route through `orchestor-video-dubbing` when explicitly requested | Caption each approved target track against its own timing. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md) and select the CLI or supported MCP operations. **Gate** — The workspace and source media are accessible.
2. **Intake.** Play the video and read any supplied script, SRT, glossary, and platform brief. Ask up to four unresolved questions in one batch with two to four choices and a recommendation each. For unattended work record the defaults. Ask for the recording if missing. **Gate** — The locked cut or matching audio for an SRT is present, with enough timing evidence for the requested output. Burn-in requires the video.
3. **Plan.** Write the measured duration, language, requested output, and caption limits. Record any problem spots, such as names, cross-talk, or a busy lower third. Reuse matching, verified cues if supplied. Plan `orc video audio-detach` if you need an audio URL, then `orc stt transcribe` with sentence segmentation. **Gate** — The plan ties every cue to the locked cut and preserves the original speech language by default.
4. **Quote the whole job.** Itemize any audio extraction, STT by started minute, and burn-in by source second with a 60-second minimum. Check `orc video models get veed-subtitles --json` and the current operation rate for the chosen style. If an applicable rate is unavailable, pause for a verified quote or offer SRT as a separate deliverable. Preview payloads with `--dry-run`. **Gate** — The total fits the stated budget or the user approves once. Unattended paid work requires a covering budget.
5. **Produce the cues.** Follow the [workflow](references/workflow.md) to retrieve the STT result and compare it with playback. Correct names, figures, punctuation, and misheard words. Split at phrase boundaries and use the source timestamps to place the edits. Save the checked SRT. **Gate** — Text, line length, reading speed, and timing pass the [rubric](references/qa-rubric.md).
6. **Assemble and judge.** Deliver SRT against the locked cut or burn that exact SRT into the video. Preserve approvals and record each job ID. Use an idempotency key where supported and `--wait` for burn-in. If a wait ends early, retrieve the original job. Play the actual result at its intended display size. **Gate** — Cue sync, legibility, platform placement, and source audio pass.
7. **Fix.** Identify the failed rubric row. Correct cue text, timing, or placement before considering a new paid call. Change one variable per round, reuse passing files, and stop after three rounds. Check approval and remaining cost before every paid repair. **Gate** — The checks pass or the remaining gap is recorded.
8. **Deliver.** Use the format below and identify the cut the SRT matches. **Gate** — Each verified artifact has a link or file and a matching job record where applicable.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Output | Recommended: editable SRT. Other choices: burned MP4 or both. |
| Viewing surface | Recommended: use the supplied destination and interface. If unspecified, use the source aspect ratio and a clean player. |
| Caption text | Recommended: preserve the speech with corrected spelling and punctuation. Offer strict verbatim or accessibility cues when needed. |
| Style | Recommended: `simple`. Offer `plain` or a requested supported dynamic preset after checking pricing and legibility. |

## Caption limits and commands

Start with at most two lines, 42 visible characters per line, and 17 characters per second for English. For Japanese use 16 full-width characters per line and about 4 per second. Check the target player's safe area with the [platform table](references/workflow.md).

Use `orc video models get veed-subtitles --json` and the matching [Orchestor pricing](https://platform.orchestor.io/pricing) rows for Audio Detach, STT, and subtitles. Apply the published rate in the workspace billing unit. Use the actual approved SRT when assembling the request.

```bash
orc video audio-detach --video-url https://example.com/locked-cut.mp4 --export-format wav --json --dry-run
orc stt transcribe --audio-url https://example.com/locked-cut.wav --language-code en --segmentation '{"mode":"sentence"}' --idempotency-key caption-source-01 --json --dry-run
orc video generate --model veed-subtitles --video-url https://example.com/locked-cut.mp4 --duration-seconds 20 --captions '{"style":"simple","position":"center","srt":"1\n00:00:01,000 --> 00:00:03,000\nSet the dial to zero.\n"}' --idempotency-key caption-burn-01 --wait --json --dry-run
```

## Deliver

Use the user's language. Keep model and job IDs unchanged. Report actual charges where available and label estimates. Repeat the block per artifact.

```text
**<SRT or captioned MP4> × 1** — <link or file>
- Model: <id or local edit> · Cost: <credits> credits · Job: <id or none>
- Checks: <rubric rows passed>
- Known gaps: <or none>
```

Summarize the files, cut version, language, runtime, jobs, and total spent versus quoted. If a gap affects delivery, state the next correction.

## Errors

| Failure | Action |
| --- | --- |
| Missing audio or uncertain speech | Ask for the matching track or approved wording. Mark unresolved words in the review notes. |
| Captions drift throughout the cut | Check that the extraction and the video share the same cut, start time, and duration. Repair cue times against that cut. |
| Caption overlaps platform controls or a face | Adjust placement and check the rendered framing. If all three supported positions collide, offer SRT or an editor with custom coordinates. |
| Caption route unavailable or out of range | Preserve verified SRT. Confirm any changed delivery scope and quote before another paid route. |
| `402` | Stop paid work. Keep the source, job IDs, and reviewed cues. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Transcribing a rough cut and using its timecodes after editing.
- Letting the burn-in model replace the edited cues with a new transcript.
- Splitting a name, number with units, or short phrase between lines.
- Reading cues in a desktop preview without the target platform controls.

## References

- Read before connecting. [Setup](references/core-setup.md)
- Read before submitting or recovering a job. [Jobs](references/core-jobs.md)
- Read before quoting or spending. [Cost](references/core-cost.md)
- Read before passing a file or URL. [Media inputs](references/core-media-inputs.md)
- Read before recovering from a shared error. [Errors](references/core-errors.md)
- Read before transcribing, editing cues, or burning a cut. [Workflow](references/workflow.md)
- Read before checking the SRT and final playback. [QA rubric](references/qa-rubric.md)
