---
name: orchestor-video-edit
description: >-
  Edit existing video, extract audio, remove image backgrounds, or animate a portrait with speech in Orchestor.
  Use when: "upscale this video", "trim this clip", "extract the audio", "dim the video", "remove the background", "burn in subtitles", "make it 9:16", "lip sync this clip", "make this portrait talk", "動画を切り出して", "字幕を焼き付けて".
  Chain with: orchestor-text-to-speech (prepare the recording), orchestor-video-timeline (assemble edited clips).
  NOT for: generating a new scene (use orchestor-generate), transferring motion (use orchestor-video-remix), or dubbing a video into another language (use orchestor-video-dubbing).
version: 1.1.0
metadata:
  version: 1.1.0
license: MIT
argument-hint: "<media> <edit> [target settings]"
allowed-tools: Bash
---

# Orchestor Video Edit

Edit a source clip or image, extract its audio, or create a talking portrait from an image and recording. Preserve the source and any picture, sound, timing, or identity the user wants to keep.

## Quick reference

| User wants | Command or model | Note |
| --- | --- | --- |
| Upscale to a target size | `orc video upscale` | Quote from measured source length, FPS band, resolution, and tier. |
| Cut a section | `orc video trim` | Give a start and either end or duration. |
| Extract a WAV or MP3 | `orc video audio-detach` | Use the whole sound track or a bounded range. |
| Dim or crop | `orc video filter check`, then `orc video filter create` | Require `valid: true` for the same program. |
| Remove an image background | `orc image remove-background` | Use an image URL. |
| Remove a video background | `orc video generate` with `sam-3.1-video` | Name the subject to keep. Select cutout or mask. |
| Burn in captions | `orc video generate` with `veed-subtitles` | Supply SRT or use the video's speech. |
| Reframe to a new aspect ratio | `orc video generate` with `luma-ray-3.2-reframe` | Say what to keep in frame. |
| Match a face in a clip to new speech | `orc video generate` with `sync-lipsync-2` | Provide the clip and the recording. |
| Make a portrait talk | `orc video generate` with `kling-avatar-2.0` or `orc veed fabric` | Provide the portrait and speech audio. |

## Workflow

1. **Setup gate.** Read [setup](references/core-setup.md) once. Confirm the workspace and use the CLI or MCP route it describes.
2. **Intake gate.** Read the brief, attachments, and earlier decisions. Ask only about missing choices that affect the edit, such as trim points, caption source, or delivery ratio. Ask at most four questions, with two to four options and a recommendation each. If unattended, take the recommended option for preferences and log the assumption. Required inputs must be available.
3. **Plan gate.** Resolve URLs and measure media. For model-backed edits, run `orc video models list --json` when choosing a model and `orc video models get <model> --json` before quoting. For captions, run `orc video models get veed-subtitles --json`. For reframe, run `orc video models get luma-ray-3.2-reframe --json`. Check capabilities and option limits. For trim, audio detach, and filters, use a saved URL from the same workspace. For filters, run the check in the cost gate and resolve diagnostics before creating the filter. Reply in the language of the request.
4. **Cost gate.** Follow [the cost guide](references/core-cost.md). For catalog edits, estimate the actual input. Here is a basic bottom-caption example.

   ```bash
   orc estimate veed-subtitles --input '{"model":"veed-subtitles","video_url":"https://example.com/clip.mp4","duration_seconds":8,"captions":{"style":"simple","position":"bottom"}}' --json
   ```

   The model ID is the only positional argument. Put all request fields, including `model`, in `--input` JSON using API field names. Estimate accepts no other request flags. If it errors, read `data.model.pricing` with `orc video models get <model> --json`. For captions, pass the measured duration rounded up. Apply a 60-second billing minimum and the rate for the selected style. Report the job count, unit rate, total in the workspace billing unit, and approximate time if known. Use the catalog credit rate if the workspace bills in credits and the estimate returns only USD.

   Filter creation has a flat per-job charge. Save the exact create body to `filter.json` and run `orc video filter check --stdin --json < filter.json`. Require `valid: true` and use `estimate.credits` or `estimate.usd` in the workspace billing unit. A dry run previews the request only.

   For other dedicated edits, use the matching row in [Orchestor Platform pricing](https://platform.orchestor.io/pricing) for USD-billed workspaces.

   | Route | Rate row and quantity |
   | --- | --- |
   | `orc video upscale` | Video Upscale (`orchestor/video-upscale-1.0`), rounded-up measured source seconds × rate for target resolution, enhancement tier, and measured FPS band (up to 30, over 30 through 60, or over 60). |
   | `orc video trim` | Video Trim (`orchestor/video-trim-1.0`), flat per job. |
   | `orc video audio-detach` | Audio Detach (`orchestor/audio-detach-1.0`), flat per job. |
   | `orc image remove-background` | Remove Background (`orchestor/rmbg-1.0`), per image. |
   | `orc veed fabric` | Dedicated VEED Fabric 1.0 (`orchestor/veed-fabric-1.0`), rounded-up measured audio seconds × rate at 480p or 720p. |

   A dedicated edit’s `--dry-run` only previews the request. If no applicable quote or rate is available, say “quote unavailable”, state the operation’s billing basis, and ask before submitting. Report job count, unit rate, total, and approximate time if known. **Gate** — Wait for explicit approval unless the user already authorized the work or the quote fits their stated budget. Unattended runs require a stated budget that covers the quote.

5. **Submit gate.** Submit once after approval. On `orc video generate`, use `--wait` and a stable `--idempotency-key`. Use a stable key also on upscale, image background removal, and Fabric. The dedicated edit commands shown here lack `--wait`. For job lookups, poll `orc jobs status <id>` until the result is ready, then fetch it with `orc jobs result <id>`. Use only these two commands for job lookups. Keep the key and original body for an uncertain retry where supported. If a key is unavailable, resolve the original submission before considering another.
6. **Judge gate.** Open the output and inspect it against the [QA rubric](references/qa-rubric.md). Mark every applicable row PASS or FAIL. Check moving sections and audio where applicable.
7. **Fix gate.** Start with the least expensive targeted change. Change one variable per round and stop after three rounds. Recheck the quote and remaining approval before spending again. Get agreement before retrying a failed paid edit with another model.
8. **Deliver gate.** Return the checked media links and the report below. Include any failed or unverified checks.

## Duration and options

Measure the input before quoting, even when the server probes it again. If `ffprobe` is available, run this on the source file or its fetchable HTTPS URL. Repeat with the recording for audio-driven jobs. Use the measured value for time ranges and round only where the model calls for it. If measurement is unavailable or fails, ask for the measured duration or a readable copy. Never guess.

```bash
ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$MEDIA"
```

For an upscale quote, measure the duration and average source frame rate together with `ffprobe -v error -select_streams v:0 -show_entries format=duration:stream=avg_frame_rate -of json "$MEDIA"`. Use the measured values to select the billable seconds and FPS band. Use model top-level `--aspect-ratio` and `--resolution` for reframe. Use the option objects in [edit options](references/options.md) for background, captions, and model-specific upscale.

## Examples

These previews use sample media URLs and keys. Replace them with real inputs and a unique key for each distinct paid request. The Topaz example uses model-specific scaling and frame-rate controls. After approval, remove `--dry-run` from the chosen submission. Run the filter check against the real inputs before submitting the filter, even if the preview succeeded.

```bash
orc video upscale --video-url https://example.com/clip.mp4 --duration-seconds 8 --resolution 4K --enhancement-tier fast --idempotency-key upscale-example --dry-run
orc video generate --model topaz-video --video-url https://example.com/clip.mp4 --duration-seconds 8 --upscale '{"factor":2,"fps":30,"model":"Proteus"}' --idempotency-key topaz-example --wait --dry-run
orc video trim --video-url https://storage.googleapis.com/example-creative-media/pj-files/clip.mp4 --start 2 --end 6 --precision exact --audio keep --dry-run
orc video audio-detach --video-url https://storage.googleapis.com/example-creative-media/pj-files/clip.mp4 --export-format wav --range '{"start":2,"end":6}' --dry-run
orc video filter check --stdin --dry-run <<'JSON'
{"video_url":"https://storage.googleapis.com/example-creative-media/pj-files/clip.mp4","ops":[{"op":"dim","amount":0.8}]}
JSON
orc video filter create --video-url https://storage.googleapis.com/example-creative-media/pj-files/clip.mp4 --ops '[{"op":"dim","amount":0.8}]' --dry-run
orc image remove-background --image-url https://example.com/photo.png --idempotency-key image-cutout-example --dry-run
orc video generate --model sam-3.1-video --video-url https://example.com/clip.mp4 --duration-seconds 8 --prompt "Keep the person in the red jacket." --background '{"output":"cutout"}' --idempotency-key video-cutout-example --wait --dry-run
orc video generate --model veed-subtitles --video-url https://example.com/clip.mp4 --duration-seconds 8 --captions '{"style":"simple","position":"bottom"}' --idempotency-key captions-example --wait --dry-run
orc video generate --model luma-ray-3.2-reframe --video-url https://example.com/clip.mp4 --aspect-ratio 9:16 --resolution 720p --prompt "Keep the actor centered and preserve the scene." --idempotency-key reframe-example --wait --dry-run
orc video generate --model sync-lipsync-2 --video-url https://example.com/face.mp4 --audio-url https://example.com/line.mp3 --idempotency-key lipsync-example --wait --dry-run
orc video generate --model kling-avatar-2.0 --image-url https://example.com/face.png --audio-url https://example.com/line.mp3 --idempotency-key avatar-example --wait --dry-run
orc veed fabric --image-url https://example.com/face.png --audio-url https://example.com/line.mp3 --duration-seconds 8 --resolution 720p --idempotency-key fabric-example --dry-run
```

## Deliver

Use the user's language and keep IDs and flags as returned. Use one entry per result if models, costs, or jobs differ. Report the charged cost when available and label any estimate. Return URLs unchanged and omit raw JSON.

**<deliverable> × n** — <url> …
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>

## Errors

| Failure | Action |
| --- | --- |
| Source URL rejected | Use a readable HTTPS file, or use a saved URL from the same workspace for trim, detach, or filter. |
| Filter check returns `valid: false` | Use `diagnostics` to fix the program and check again. |
| Clip or recording outside model limits | Remeasure and agree on a shorter source or another route. Requote before paying. |
| No audio track | Inspect the source and ask for a version with audio if extraction or automatic captions need it. |
| HTTP 402 | Stop. Report the balance issue and the approved edit the user can resume after topping up or changing plans. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Guessing a duration or passing a rounded value as a cut point.
- Sending a trim or filter a social post URL.
- Sending `--duration-seconds` to Sync Lipsync or Kling Avatar. These models measure the input.
- Pricing short captions without the 60-second minimum or ignoring the dynamic style multiplier.
- Submitting a second job after a wait timeout.

## References

- Read before choosing the CLI or MCP route. [Setup](references/core-setup.md)
- Read before submitting or resuming a job. [Jobs](references/core-jobs.md)
- Read before quoting or spending. [Cost and approval](references/core-cost.md)
- Read before passing a file or URL. [Media inputs](references/core-media-inputs.md)
- Read before handling a shared CLI or API error. [Errors](references/core-errors.md)
- Read before choosing an edit model. [Edit models](references/edit-models.md) · [日本語](references/edit-models.ja.md)
- Read before building the edit request. [Edit options](references/options.md) · [日本語](references/options.ja.md)
- Read before inspecting the output. [QA rubric](references/qa-rubric.md) · [日本語](references/qa-rubric.ja.md)
