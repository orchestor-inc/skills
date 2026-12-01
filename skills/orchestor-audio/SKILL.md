---
name: orchestor-audio
description: >-
  Generate speech and music, change a recorded voice, transcribe audio, or dub a video with Orchestor.
  Use when: "read this aloud", "make a voiceover", "text to speech", "change my voice", "transcribe this recording", "make background music", "dub this video", "日本語で読み上げて", "文字起こしして".
  Chain with: orchestor-timeline (place audio in a cut). NOT for: syncing a face to existing audio (use orchestor-video-edit) or generating a new video (use orchestor-generate).
version: 1.0.1
license: MIT
argument-hint: "[tts|voice-change|transcribe|music|dub] [text-or-media]"
allowed-tools: Bash
---

# Orchestor Audio

Use Orchestor to make narration, convert a recording to another voice, obtain a transcript, generate music, or translate speech in a video. Preserve the approved words, names, and numbers in speech tasks. Obtain explicit permission from the relevant speakers before cloning or changing a real person's voice, including when a dub imitates their voice. Offer a catalog preset when permission to imitate a target voice is missing.

## Quick reference

| User wants | Command | Note |
| --- | --- | --- |
| Read a script aloud | `orc tts generate` | Select a compatible model and voice first. |
| Change a voice in a recording | `orc voice change` | Use an Eleven voice listed for `orchestor/voice-change-1.0`. |
| Get words and timecodes | `orc stt transcribe` | Use a reachable audio URL. Omit the language hint for auto-detection. |
| Make a soundtrack | `orc music generate` or `orc music generate-default` | Put the desired length and any vocal exclusions in the prompt. |
| Translate a speaking video | `orc dubbing create` | Use a video and lip sync. |

## Workflow

1. **Set up.** Read [setup](references/core-setup.md) once and choose the CLI or MCP route. For MCP, use the exposed audio tools such as `tts_generate`, `voice_change`, `stt_transcribe`, and `music_generate`. Check the tool schema for its inputs. Use `jobs_wait` and `jobs_result` on MCP when available. Check for a dubbing tool and use the CLI if unavailable. **Gate** — Confirm the workspace and access for the chosen route.
2. **Review the brief.** Read the prior conversation and available script or media first. Ask at most four questions about missing decisions. Give two to four options and a recommendation per question. For example, offer explicit source language or auto-detection for transcription, and recommend an explicit hint when the language is known. In unattended runs, use recommended defaults and record them. **Gate** — Obtain required input and any voice permission. If either is unavailable, stop.
3. **Plan one take.** Record the operation, source, model or dedicated route, language, expected length, and acceptance checks. For TTS, run `orc tts models list --json` if you need to choose a model. Run `orc tts models get <model> --json`, then `orc tts voices list --family <family> --json` using its `voice_family` (for example, `qwen` for `qwen-audio-3.0-tts`). Check language and `supported_models`. For voice change, run `orc tts voices list --family eleven --purpose voice_change --json`. For named music, run `orc music models list --json` when choosing and `orc music models get <model> --json` for the selected model. Measure source media per the [media input requirements](references/core-media-inputs.md). Reply in the language of the request. **Gate** — The source is accessible and the model supports the planned input.
4. **Cost gate.** Follow [the cost guide](references/core-cost.md). The public `orc estimate` endpoint handles image and video generation inputs. This TTS example previews the estimate syntax only.

   ```bash
   orc estimate qwen-audio-3.0-tts --input '{"model":"qwen-audio-3.0-tts","transcript":"ご利用ありがとうございます。","voice":{"id":"Ono_Anna"},"language":"ja"}' --json --dry-run
   ```

   The model ID is the only positional argument. Put all request fields, including `model`, in `--input` JSON using API field names. Estimate accepts no other request flags. For TTS, get the quote from `data.model.pricing` with `orc tts models get <model> --json`. Apply the documented rate and character minimum. For named music, read `data.model.pricing` with `orc music models get <model> --json` and apply its per-audio rate.

   For the dedicated routes, use the matching row in [Orchestor Platform pricing](https://platform.orchestor.io/pricing) for USD-billed workspaces. Use these billing quantities:

   | Route | Rate row and quantity |
   | --- | --- |
   | `orc music generate-default` | Music 1.0 (`orchestor/music-1.0`), flat per audio job. |
   | `orc stt transcribe` | STT 1.0 (`orchestor/stt-1.0`), per started minute of measured source audio. |
   | `orc voice change` | Voice Changer (`orchestor/voice-change-1.0`), per measured source second. |
   | `orc dubbing create` | Dubbing 1.0 with lip sync (`orchestor/dubbing-1.0`), per measured source video second. The duration flag is a hint. |

   If no applicable quote or rate is available, say “quote unavailable”, state the operation’s billing basis, and ask before submitting. Report the job count, unit rate, total in the workspace billing unit, and approximate time if known. **Gate** — Wait for explicit approval unless the user already authorized the work or the quote fits their stated budget. Unattended runs require a stated budget that covers the quote.

5. **Submit once.** Use a fresh idempotency key for each distinct approved take. Use `--wait` with TTS and voice change. Save the returned job ID for all routes. For job lookups, poll `orc jobs status <id>` until the result is ready, then fetch it with `orc jobs result <id>`. Use only these two commands for job lookups. On timeout, resume the original job using the [jobs guide](references/core-jobs.md). **Gate** — Fetch a successful result before judging it. Reuse the same key only for identical input when recovering from an ambiguous submission.
6. **Judge.** Open the output and listen to it or compare the transcript against the original recording. For transcription, check names, numbers, and sentence timing. Use the [audio rubric](references/qa-rubric.md) and record PASS or FAIL for each applicable check. **Gate** — Mark any check you cannot perform as unverified.
7. **Fix.** Correct a transcript or adjust the edit locally when that resolves the issue. For regeneration, change one variable at a time and apply the cost gate again. Get approval before retrying a failed paid job with a different model. **Gate** — Stop when the checks pass or after three correction rounds. Keep the best verified take and report remaining gaps.
8. **Deliver.** Use the format below. **Gate** — Include the verified artifact, actual reported cost, job ID, and any missing checks or unfinished items.

## Speech and transcription

Start with `qwen-audio-3.0-tts` for a single-speaker script when the catalog confirms language and voice support. Use the [TTS reference](references/tts-models-and-voices.md) for model and voice discovery. The TTS request uses `transcript`, nested `voice.id`, and an explicit language when known.

The examples below preview requests. Replace sample inputs and keys with the ones for the job. Remove `--dry-run` only after the cost gate passes.

```bash
printf '%s\n' '{"model":"qwen-audio-3.0-tts","transcript":"ご利用ありがとうございます。","voice":{"id":"Ono_Anna"},"language":"ja"}' | orc tts generate --stdin --wait --idempotency-key narration-take-1 --json --dry-run
```

For voice change, supply exactly one source. Use a same-workspace upload ID or its audio or video URL. The source needs 1–300 seconds of audio. Check the Eleven voice ID in the current catalog first.

```bash
printf '%s\n' '{"file_id":"file_0123456789abcdef01234567","voice":{"id":"hpp4J3VqNfWAUOO0d1Us"}}' | orc voice change --stdin --wait --idempotency-key voice-take-1 --json --dry-run
```

Transcription uses `orchestor/stt-1.0` and returns text and word timings in the result artifact. Use `--segmentation '{"mode":"sentence"}'` when the user needs sentence timecodes.

```bash
orc stt transcribe --audio-url https://example.com/take.mp3 --language-code ja --segmentation '{"mode":"sentence"}' --idempotency-key transcript-take-1 --json --dry-run
```

## Music and dubbing

Read [music](references/music.md) to choose the default route or a named model and describe the arrangement. Read [dubbing](references/dubbing.md) for source requirements, language flags, and the restriction on speaker count. For lip-sync translation, pass the known source language, the target language, and `--lip-sync true`. Omit `--num-speakers`. For lip sync to an existing recording, use `orchestor-video-edit`.

```bash
orc music generate-default --prompt 'About 20 seconds of quiet piano. No vocals.' --idempotency-key music-take-1 --json --dry-run
orc dubbing create --video-url https://example.com/clip.mp4 --source-lang en --target-lang ja --lip-sync true --idempotency-key dub-take-1 --json --dry-run
```

## Deliver

```text
**<deliverable> × n** — <url> …
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>
```

Reply in the user's language. Keep model IDs, job IDs, and flags unchanged. For transcription, include the requested text or a link to the transcript artifact. If only part of a batch completed, list the completed outputs and identify the pending or failed jobs. Report missing cost or check evidence as unknown. Keep raw JSON out of the reply.

## Errors

| Failure | Action |
| --- | --- |
| Model unavailable or voice unsupported | Check the live model and voice catalogs. Confirm a compatible replacement before using it. |
| Voice and language mismatch | Choose a compatible voice or obtain the user's explicit approval for that mismatch. |
| Source unreadable or outside the duration limit | Check the URL or workspace upload, then check the actual media duration. |
| Dubbing rejects speaker count | Omit `--num-speakers` when using `--lip-sync true`. |
| HTTP 402 | Stop. Report the credit shortfall and tell the user how to resume after topping up or changing plan. |
| Submission or wait times out | Look up the original job before any retry. |

For shared failures, read [errors](references/core-errors.md).

## Common mistakes

- Using the displayed voice name or a voice ID from another model family.
- Treating voice permission as implied by access to a recording.
- Using `--wait` on transcription, music, or dubbing.
- Treating an accepted job or a successful dry run as proof that the output is ready.
- Adding another paid transcription for QA without including it in the quote.

## References

- Read [setup](references/core-setup.md) before choosing CLI or MCP.
- Read [jobs](references/core-jobs.md) before submitting or resuming a job.
- Read [cost](references/core-cost.md) before quoting a paid operation.
- Read [media inputs](references/core-media-inputs.md) before using a local file or URL.
- Read [errors](references/core-errors.md) before recovering from a failed request.
- Read [TTS models and voices](references/tts-models-and-voices.md) before selecting a voice for TTS or voice change.
- Read [music](references/music.md) before planning a track.
- Read [dubbing](references/dubbing.md) before translating video speech.
- Read [audio QA rubric](references/qa-rubric.md) before accepting a result.
