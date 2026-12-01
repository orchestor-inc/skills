---
name: orchestor-talking-avatar
description: >-
  Make a captioned talking video from an authorized portrait and a script or recording.
  Use when: "talking avatar", "make my headshot speak", "speaking portrait", "photo presenter", "have this photo read my script", "顔写真を話させる", "話すアバター動画".
  Chain with: orchestor-text-to-speech (speech), orchestor-video-edit (lip sync and captions), orchestor-video-timeline (join takes).
  NOT for: captions or a lip-sync edit alone (use orchestor-video-edit), audio alone (use orchestor-text-to-speech), or a translated cut of an existing video (use orchestor-video-dubbing).
version: 1.0.0
license: MIT
metadata:
  version: 1.0.0
argument-hint: "<portrait> <script or audio> [language, duration, aspect ratio]"
allowed-tools: Bash
---

# Orchestor talking avatar

Produce a captioned presenter video with approved speech, stable identity, and visible lip sync. Obtain permission to use any real likeness or voice for the specific message and distribution before handing the assets to a service. Keep approved brand text and claims exact.

## Quick reference

| User has | Route | Check |
| --- | --- | --- |
| Script and portrait | `orc tts generate`, then a portrait route | Choose a compatible catalog voice and measure the speech. |
| Portrait and audio | `orc video generate` with `kling-avatar-2.0` or `orc veed fabric` | Compare pricing, framing and duration rules against the same speech. |
| Existing speaking footage plus replacement audio | `orc video generate` with `sync-lipsync-2` | Use the footage as the visual source when explicitly requested. |
| Multiple approved takes | `orc timeline plan` and `orc timeline render` | Join at sentence boundaries and align the audio. |
| Final cut | `orc video generate` with `veed-subtitles` | Burn in approved text using timings from the cut. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md). Use the exposed MCP tool where supported and the CLI for dedicated routes when needed. **Gate** — Workspace and tool access are confirmed.
2. **Intake.** Read the portrait, script or audio, and previous decisions first. Ask one batch of at most four questions with two to four options and a recommendation each. Record unattended defaults. Verify the permission described below before any upload or paid submission. **Gate** — Usable media, approved speech and required permissions are present.
3. **Plan.** Write the exact lines, their estimated or measured duration, destination, crop, voice, preferred route, and caption text. Prefer supplied audio. If only a script is available, resolve model, language and stock voice with `orc tts models get` and `orc tts voices list`. Compare both portrait lanes in the [workflow](references/workflow.md). Kling accepts rounded-up speech lengths of 2–60 s. The dedicated Fabric command accepts 1–300 s of audio up to 10 MB, with 480p or 720p output. In the plan, give a side-by-side comparison at the same speech duration. Record each route’s audio cap, crop and resolution, sync acceptance check, and billable seconds. Compare framing explicitly for both options. Kling has no aspect-ratio override for this route and may leave output dimensions unlisted. Fabric has a resolution choice and no aspect-ratio flag. Prepare the portrait crop for the target in both cases and verify the real output dimensions and headroom. Use sentence boundaries for any split. **Gate** — Route, framing, and planned speech fit the inputs and delivery.
4. **Cost gate.** Use `orc video models get` and `orc estimate` with Kling's actual inputs. Compare rounded-up audio seconds for Kling and the dedicated `orchestor/veed-fabric-1.0` rate at the chosen resolution. Show the two alternatives, choose one route for the total, and price captions in that total. Also include TTS, any requested lip-sync pass, assembly, and transcription if needed. Caption billing uses the basic rate and a 60-second minimum. If a price is unresolved, show its quantity and formula and pause the full job. Show each subtotal, total credits, and approximate time if known. Estimate from the planned audio duration before TTS and recheck measured duration before avatar generation. Pause if a required price is unavailable. Wait for approval once unless authorized, and require a covering budget when unattended. **Gate** — The whole job fits the approved amount.
5. **Produce.** Listen to the user audio or generate and inspect the speech first. Use one approved route for the portrait or the optional replacement speech on existing footage. Record each exact request and job ID. Submit once with `--wait` and a distinct key where supported. Dedicated Fabric returns a job to track. **Gate** — The rendered takes contain the approved voice and usable visual framing.
6. **Judge and fix.** Use the [rubric](references/qa-rubric.md). Scrub lip closures near the start, middle, and end. Compare the portrait to the delivered frames. Name a defect before changing one variable. Prefer correcting the crop, source boundaries, or caption timing first. Check budget before paid fixes, ask before switching a failed job to another model, and stop after three rounds. **Gate** — Each required check passes or has a recorded gap.
7. **Assemble.** Join takes if split. Burn reviewed captions after locking the cut. Play the final MP4 again to confirm end timing, speech, and identity. **Gate** — The finished render passes the rubric.
8. **Deliver.** Use the format below. **Gate** — The links open and each result has its route, measured duration, cost, job ID, and checks.

## Command forms

Use `orc estimate MODEL --input 'JSON' --json` for catalog models, with `model` and the actual input fields in JSON. Use the dedicated Fabric price sheet row and measured seconds to quote `orc veed fabric`. The dedicated Fabric command is a submission, and its dry run previews inputs. Before the cost approval, look up `orc video models get veed-subtitles --json` and plan a quote with `orc estimate veed-subtitles --input '{"model":"veed-subtitles","video_url":"https://example.com/avatar-cut.mp4","duration_seconds":8,"captions":{"style":"simple","position":"bottom"}}' --json`, substituting the planned duration and final URL when known. If an estimate needs an asset that does not exist yet, use the verified rate and planned billable seconds for the quote, then recheck the measured cut. The routes accept these flags. Use `--dry-run` to preview requests and see the [workflow](references/workflow.md) for complete examples.

| Route | Command form |
| --- | --- |
| TTS | `orc tts generate --stdin --wait --idempotency-key KEY --json` with `model`, `transcript`, `voice.id`, and `language` in the body. |
| Kling | `orc video generate --model kling-avatar-2.0 --image-url PORTRAIT_URL --audio-url SPEECH_URL --wait --idempotency-key KEY` |
| Fabric | `orc veed fabric --image-url PORTRAIT_URL --audio-url SPEECH_URL --duration-seconds N --resolution 720p --idempotency-key KEY`. Poll with `orc jobs status JOB_ID --json` and fetch with `orc jobs result JOB_ID --json`. |
| Sync | `orc video generate --model sync-lipsync-2 --video-url FOOTAGE_URL --audio-url SPEECH_URL --wait --idempotency-key KEY` |
| Join | `orc timeline plan --stdin --json` and `orc timeline render --stdin --json` with the same program body. Poll render by ID. |
| Captions | `orc video generate --model veed-subtitles --video-url CUT_URL --duration-seconds N --captions 'JSON' --wait --idempotency-key KEY`. Put `style`, `position`, and reviewed `srt` inside the captions JSON. |

## Intake options and permission

| Missing decision | Options |
| --- | --- |
| Visual source | **Recommended:** one clear, well-lit headshot with a visible mouth. Offer authorized footage if the user wants its exact performance. |
| Speech | **Recommended:** reuse the approved recording when supplied. Otherwise offer a compatible catalog voice or request an authorized recording. |
| Frame | **Recommended:** match the requested destination. Otherwise keep the source framing or offer a crop preview. |
| Permission | **Recommended:** confirm permission for this exact message and audience. Offer an original fictional portrait with a catalog voice if permission is unavailable. |

The permission must cover each real person's likeness and any real voice used, including replacement speech or an imitation. Possession of a file, public availability, and earlier permission for a different message do not establish consent here. Stop on unclear consent or a misleading endorsement. Keep any required synthetic-media disclosure with the delivery.

## Deliver

Use the user's language. Keep model IDs, job IDs and flags unchanged. Provide measured duration, dimensions, speech language, and caption status. Add a job summary with assets, credits spent versus quoted, and the next useful adjustment if a gap remains.

```text
**<deliverable> × n** — <url>
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>
```

## Errors

| Failure | Action |
| --- | --- |
| Missing permission | Hold upload and production. Request confirmation or offer an original presenter and stock voice. |
| Audio exceeds the route's limit | Split at a sentence boundary and requote, or choose a compatible authorized route. |
| Sync drifts | Check audio alignment and face visibility before any regeneration. |
| Model unavailable or `402` | Stop paid work and report the model or workspace credit issue. |

For shared failures, read [errors](references/core-errors.md).

## Common mistakes

- Buying both avatar takes for a price comparison.
- Passing Kling a requested video length instead of measuring speech.
- Using Fabric's catalog video-router limits or price for the dedicated command.
- Burning auto-captions without checking names and numbers.

## References

- Read before connecting. [Setup](references/core-setup.md)
- Read before tracking or recovering a job. [Jobs](references/core-jobs.md)
- Read before quoting or spending. [Cost](references/core-cost.md)
- Read before passing a file or URL. [Media inputs](references/core-media-inputs.md)
- Read before recovering from a shared error. [Errors](references/core-errors.md)
- Read before choosing a portrait route, timing the script, or producing. [Workflow](references/workflow.md)
- Read before judging the avatar and captions. [QA rubric](references/qa-rubric.md)
