---
name: orchestor-video-dubbing
description: >-
  Video dubbing with lip sync and target-language captions in Orchestor. Localize the dialogue in an existing video and deliver a checked version for each requested language.
  Use when: "dub this video", "translate this interview", "localize this product demo", "make an English version with lip sync", "dub and subtitle this clip", "translate a video with multiple speakers", "動画を吹き替えて", "日本語に吹き替えて字幕を付けて".
  Chain with: orchestor-video-timeline (assemble localized clips). NOT for: syncing an existing recording to a face (use orchestor-video-edit) or transcribing without a dub (use orchestor-text-to-speech).
license: MIT
version: 1.1.1
metadata:
  version: 1.1.1
argument-hint: "<source video> <target languages> [source language] [review preference]"
allowed-tools: Bash
---

# Video dubbing with Orchestor

Translate an existing video's speech, align the dub with the speakers, and add captions in the target language. Preserve meaning, speaker turns, names, and numbers. Obtain explicit consent before imitating a real person's voice. Deliver a verified localized video per approved language.

## Quick reference

| Stage | Command | Note |
| --- | --- | --- |
| Prepare audio when needed | `orc video audio-detach --video-url VIDEO_URL` | Reuse matching source audio when supplied. |
| Get a source transcript | `orc stt transcribe --audio-url AUDIO_URL --language-code en --segmentation '{"mode":"sentence"}'` | Supply source audio, with sentence timings for review. |
| Dub the source video | `orc dubbing create --video-url VIDEO_URL --source-lang en --target-lang ja --lip-sync true` | Substitute the known source and approved target codes. |
| Burn in target-language captions | `orc video generate --model veed-subtitles --video-url DUB_URL --duration-seconds 25 --captions '{"style":"simple","position":"bottom"}' --wait` | Use the verified dub as the input. Supply timed target-language SRT or let the caption model transcribe the dub. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md) and identify the workspace. Use matching MCP tools where exposed and the CLI for the other stages. **Gate** — Every planned stage has a route.
2. **Intake.** Inspect the brief, source video, available audio, and terminology first. Ask unresolved questions in one batch, up to four with two to four options and a recommendation each. For unattended work, record the resolved source language, internal review, and basic bottom captions in the brief and delivery summary. Use reviewed SRT when exact wording matters. Require the source video, explicit target language, and consent to imitate real speakers. **Gate** — The video is accessible, has speech, and measures 8–600 seconds.
3. **Plan.** Select a profile. Write a localization brief with source and targets, measured duration, speaker turns, terms to preserve, requested review, and caption placement. Decide whether matching source audio is already available. Consult the [workflow](references/workflow.md) for request fields. **Gate** — The brief identifies each language deliverable and stage.
4. **Quote the whole job.** Use [cost](references/core-cost.md) and the workflow's rate table. Run `orc video models get veed-subtitles --json`. Multiply the style rate in `data.model.pricing` by the billable seconds, applying the 60-second minimum. If the catalog omits the rate, use a verified rate for that style in the workspace billing unit. Use `--dry-run` to preview the exact request. The preview contains no price. Quote any required audio detach, one shared source transcription, and one dub and caption job per target. Use the current dedicated Audio Detach, STT 1.0, and lip-sync Dubbing 1.0 rates in the workspace billing unit. For USD, use [Orchestor Platform pricing](https://platform.orchestor.io/pricing). STT and dubbing have no CLI model pricing commands. Include any requested paid QA stages. Show unit rates, quantities, subtotals, total, and time if known. **Gate** — One approval covers the job, or existing authorization covers the verified total. In an unattended run, the stated budget authorizes the job if the verified total fits. Pause if any required rate is unavailable.
5. **Produce.** Reuse or obtain source audio and transcribe it. Check names, numbers, and speaker turns. If requested, present the transcript and draft translation for review before dubbing. The approved translation is the QA reference. The dubbing command translates the original media and has no script override. Submit one dub per approved language using the original video. Set distinct `--idempotency-key` values on transcription, dubbing, and captions. Audio detach has no idempotency flag. Save job IDs and use `orc jobs status <id>` and `orc jobs result <id>`. **Gate** — The source transcript and any requested review are complete and each dub has been retrieved.
6. **Judge and fix.** Play each dub and apply the [QA rubric](references/qa-rubric.md). Compare audible meaning, timing, and speaker identity against the source and review notes. Start with the cheapest correction. Name the defect before regenerating, change one variable per round, and stop after three rounds. Check remaining authorization before spending again. **Gate** — The dub passes the required checks before spending on captions.
7. **Assemble.** Measure the verified dub. Use `veed-subtitles` on that video to burn in captions in the target language. Prefer checked SRT when exact wording matters. Otherwise transcribe the dub in the caption operation, then inspect the resulting text. If the measured price exceeds the approved total, re-quote before submitting. **Gate** — Play the captioned output and check caption language, timing, and placement.
8. **Deliver.** Return the verified links and job summary below. **Gate** — Each delivered language has a check result and each paid stage has a recorded job ID and charge or an explicit estimate.

## Content profiles

| Profile | What to check first |
| --- | --- |
| Talking head | Use the speaker's face close-ups to check visible lip sync, especially emphasis and pauses. |
| Interview | Record who speaks when. Review interruptions, names, and turn boundaries before dubbing. |
| Product demo | Check brand names, measurements, feature claims, and whether speech and captions align with screen actions. |
| Narration-only | Use a video with narration and the supported lip-sync route. Check narration cues and mark visible lip sync inapplicable if there are no mouths on screen. |
| Multi-speaker | Map speakers and overlaps. Check that voices stay distinct and are assigned correctly. Omit the manual speaker-count override. |

## Deliver

Reply in the user's language. Keep IDs and flags as returned. Repeat the asset block for each requested language video and any requested transcript or caption file.

```text
**<deliverable and language> × n** — <url> …
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>

Job summary
- Assets: <verified files by language and unfinished stages>
- Total spent vs quoted: <actual total> / <approved total>
- Next: <optional correction or none>
```

List the intermediate stage IDs and charges so the total can be audited. Use the workspace billing unit. Label estimates and unknowns.

## Errors

| Failure | Action |
| --- | --- |
| Source outside 8–600 seconds or speech missing | Ask for a supported video or agree on a split and quote the revised job. |
| Lip-sync route rejects the request | Check the video, language codes, and `--lip-sync true`. Omit `--num-speakers`. |
| Caption language or names are wrong | Correct timed target-language SRT against the spoken dub before attempting another caption job. |
| Rate unavailable or HTTP 402 | Pause. Report the missing rate or credit shortfall and retain any finished stages. |
| Wait or submission times out | Recover the original job or ID before retrying. |

Read [shared errors](references/core-errors.md) for recovery.

## Common mistakes

- Running the dub on extracted audio instead of the original video.
- Promising the reviewed translation will be used verbatim by the dubbing operation.
- Generating captions from the original-language video.
- Starting a paid dub before confirming all required stages fit the quote.

## References

- Read before choosing the CLI or MCP. [Setup](references/core-setup.md)
- Read before submitting or resuming a job. [Jobs](references/core-jobs.md)
- Read before quoting all stages. [Cost](references/core-cost.md)
- Read before uploading or checking source media. [Media inputs](references/core-media-inputs.md)
- Read before handling a shared failure. [Errors](references/core-errors.md)
- Read before transcribing, dubbing, or captioning. [Workflow](references/workflow.md)
- Read before accepting a dub or captioned version. [QA rubric](references/qa-rubric.md)
