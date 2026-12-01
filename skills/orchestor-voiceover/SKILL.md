---
name: orchestor-voiceover
description: >-
  Turn an approved script into checked narration, with the option to fit the recording to a video.
  Use when: "record a voiceover", "read this script aloud", "narrate these paragraphs", "fit narration to my cut", "make a voice track", "台本からナレーションを作って", "動画の尺に合わせて読み上げて".
  Chain with: orchestor-text-to-speech (voice catalog and synthesis), orchestor-video-timeline (mix the checked track into a cut).
  NOT for: an untimed transcript or voice change (use orchestor-text-to-speech), or replacement dialogue translated from an existing video (use orchestor-video-dubbing).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<script> [language or voice] [duration or video] [whole or paragraphs]"
allowed-tools: Bash
---

# Orchestor voiceover

Record the approved script in a compatible voice. Preserve names, facts, and intended pronunciation. Check that the recording reads naturally at the requested length. Obtain consent before using anyone's cloned voice or reference recording.

## Quick reference

| Need | Route | Check |
| --- | --- | --- |
| Model and price | `orc tts models get` | Check language, voice family, limits, and pricing. |
| Narrator | `orc tts voices list --family FAMILY --language LANGUAGE` | Audition catalog previews and keep one verified voice ID. |
| One take or separate paragraphs | `orc tts generate` | Use the approved text and identical voice settings across parts. |
| Cut silence or join takes | `orc timeline audio` with `split` or `concat` | Use measured source ranges and keep speech intact. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md) and confirm the workspace, source script, and optional cut. Choose CLI or supported MCP operations. **Gate** — The source and required tools are accessible.
2. **Intake.** Read the script, glossary, target cut, and existing decisions. Ask one batch of up to four questions with two to four options and a recommendation per question. For unattended work use the recommended defaults and record them. Ask for the script or approved wording if absent. **Gate** — Spoken copy and delivery constraints are known. A real voice requires authorization before sending a sample or using its ID.
3. **Plan.** Mark spoken text, planned pauses, approved name readings, and section boundaries. Estimate duration using the language ranges in the [workflow](references/workflow.md) and time a natural read. For a word-delimited script, calculate words per minute as spoken words × 60 ÷ speech seconds. For Japanese, time a native-language read or use a character estimate first. Confirm the video duration where relevant. Use `orc tts models get` for the model and `orc tts voices list` for compatible voices. Choose one whole take for flow or paragraph takes for independent editing. **Gate** — The script fits at a natural pace and the selected voice supports the script language and model.
4. **Quote the whole job.** Before waiting for spend approval, read the current unit rates and calculate the itemized quote. For each TTS take multiply the greater of its character count and the model minimum by the per-1,000-character rate, then divide by 1,000. Reserve one Timeline Audio job in the upfront quote if it may be needed for a requested matched WAV, using the operation rate below. Include optional paid QA. State the quantities, unit rates, total, and approximate time if known. With scenario files you cannot inspect yet, show the calculation using the quantities to be measured and obtain the actual quote before asking for spend approval. If the rate is unavailable, identify the unpriced line and pause. Use `--dry-run` to preview a request only. A preview gives no price. **Gate** — The quote fits existing authorization or the user approves once. Unattended paid work requires a covering budget.
5. **Produce and judge.** Send `orc tts generate` with the checked model, explicit language, and `voice.id`. Keep the ID, settings, and version consistent across paragraphs. Use a distinct idempotency key per intended take and `--wait`. If waiting ends early, check the original job. Listen against the script and mark each [rubric row](references/qa-rubric.md) PASS or FAIL. **Gate** — The recording preserves the copy, pronunciation, and intended pacing.
6. **Fit and assemble.** Measure each accepted take. For a timed WAV, use `orc timeline audio` where needed to join approved takes or trim edge silence. If speech runs long, request a shorter approved reading or use a longer slot. For a short take, add silence where the picture calls for it. Play against the video when supplied. **Gate** — Speech is intact and measured timing matches the video or delivery brief.
7. **Fix.** Name the failed check. Start by adjusting a reading, punctuation, or timing boundary. If a repair needs synthesis, change one variable and regenerate only the affected take with remaining approval. Stop after three rounds. **Gate** — Each goal passes or the remaining gap is recorded.
8. **Deliver.** Return the checked narration and any requested paragraph files. **Gate** — The output lists playable files, settings, timing, and matching job and cost records.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Script | Recommended: attach final spoken copy. Alternatively, paste the approved text or provide an approved draft with marked lines. |
| Voice | Recommended: one matching catalog voice. Offer a second compatible voice or an existing authorized clone when requested. |
| File layout | Recommended: a single take when pacing needs to flow. Offer labeled paragraph files or both when the editor needs replacements. |
| Timing | Recommended: use the attached cut's measured duration when the user asks for a fit. Otherwise use the stated length or a free read. |

## Timing and command forms

Start a read at 130–160 words/min for English, 140–170 for Spanish, or 130–160 for French. For Japanese start at 250–350 characters/min, then time the actual reading. For 30 s with 3 s reserved for pauses, 150 words/min allows about 67 English words. Use the timed read to adjust the draft before approval.

For the example, use `orc tts models get qwen-audio-3.0-tts --json` and `orc tts voices list --family qwen --language ja --json`. Set the voice ID from the result. Use `orc timeline audio --stdin --json` with an approved JSON body if a join, trim, or WAV conversion is needed. For `concat`, pass `parts` with each saved `url`, optional `source_in` and measured `duration`, and `output: {"format":"wav"}`. Quote Timeline Audio per job using the current [Orchestor pricing](https://platform.orchestor.io/pricing).

```bash
orc tts generate --model qwen-audio-3.0-tts --transcript '映像に合わせて読み上げます。' --voice '{"id":"Ono_Anna"}' --language ja --idempotency-key narration-ja-01 --wait --json --dry-run
```

## Deliver

Use the user's language. Keep model, voice and job IDs unchanged. Repeat the block for each file and label estimated charges.

```text
**<narration WAV or paragraph track> × 1** — <link or file>
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>
```

Summarize filenames in order, voice ID, language, measured runtime, video length or fit notes, production jobs, and total spent versus quoted. If needed, state the next correction.

## Errors

| Failure | Action |
| --- | --- |
| Unknown name reading | Check the supplied glossary or ask for phonetic spelling or a reference pronunciation. |
| Voice mismatch or unavailable model | Check language and supported model IDs in the catalog. Confirm an alternative voice and revised quote before paid work. |
| Recording overruns the cut | Measure speech versus edge silence. Trim silence or request an approved shorter read. |
| Missing clone consent | Pause that voice route and offer a compatible catalog voice. |
| `402` | Stop paid work and keep successful takes and job IDs. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Counting stage directions or written numerals as if they were spoken words.
- Changing voices between paragraphs.
- Trusting a transcript to catch a mispronounced brand name.
- Trimming through speech to hit a target duration.

## References

- Read before connecting. [Setup](references/core-setup.md)
- Read before submitting or recovering a job. [Jobs](references/core-jobs.md)
- Read before quoting or spending. [Cost](references/core-cost.md)
- Read before passing a file or URL. [Media inputs](references/core-media-inputs.md)
- Read before recovering from a shared error. [Errors](references/core-errors.md)
- Read before timing, selecting a voice, or generating. [Workflow](references/workflow.md)
- Read before listening to takes and timing the export. [QA rubric](references/qa-rubric.md)
