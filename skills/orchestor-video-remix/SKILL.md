---
name: orchestor-video-remix
description: >-
  Video remix and motion transfer with Orchestor. Import reference videos, find restyle presets, and apply source motion to a character image.
  Use when: "import this TikTok", "import this Instagram Reel", "show restyle presets", "remix a reference video", "copy this dance onto my character", "use Remix Lite", "use Kling motion control", "この動画の動きを移して", "リールを取り込んで".
  Chain with: orchestor-video-edit (trim the reference or finish the output), orchestor-video-timeline (assemble the finished cut).
  NOT for: trimming or captioning a single clip (use orchestor-video-edit), or generating a scene from a prompt (use orchestor-generate).
version: 1.1.0
metadata:
  version: 1.1.0
license: MIT
argument-hint: "<reference-video-or-post-url> [character-image] [route]"
allowed-tools: Bash
---

# Video remix with Orchestor

Import a reference, look up restyle presets, or apply reference motion to a character image. Remix only footage the user owns or is licensed to use. Confirm that the license covers the intended use and retained audio. Use authorized character images and do not impersonate real people.

## Quick reference

| User wants | Command | Note |
| --- | --- | --- |
| Bring in a public TikTok post or Instagram Reel | `orc media-imports create`, then `orc media-imports get` | Use the saved media URL once the resource is ready. |
| Browse restyle presets | `orc remix restyle-presets` | Return the current preset IDs and preview URLs. |
| Transfer motion to a character | `orc remix motion-transfer` | 480p or 720p. Source audio and aspect ratio carry over. |
| Transfer motion at 480p with a smaller output | `orc remix-lite motion-transfer` | Use for a lower-cost, quicker draft when 480p is enough. Compare the actual quotes. |
| Control which composition to follow and whether to keep sound | `orc kling motion-control` | Select video or image orientation and set the source sound choice. |

## Workflow

1. **Setup gate.** Read [setup](references/core-setup.md) once. Confirm the workspace and choose the CLI or MCP route.
2. **Intake gate.** Read the brief, supplied media, and prior decisions first. Confirm the user has rights to the reference and any audio they intend to reuse. Ask only for missing inputs or decisions, such as a character image or whether to keep sound. Ask up to four questions with two to four choices and a recommendation each. If unattended, use recommended preferences and log the assumption. Missing rights or required media stop submission.
3. **Plan gate.** When browsing presets, run `orc remix restyle-presets --json`. For a supported post, use `orc media-imports create --url <post-url> --json` and poll `orc media-imports get <media_import_id> --json` until the saved URL is ready. Use a fetchable HTTPS video file directly when available. Before quoting motion, measure the source with `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$MEDIA"`. Use the measured value for billing and the duration flag. Select a segment with visible motion and a character image that supports the pose. See [the recipes](references/remix-recipes.md) for route limits. Reply in the language of the request.
4. **Cost gate.** Follow [the cost guide](references/core-cost.md). Preset listing and `orc media-imports create` cost 0 credits. For dedicated motion, use the matching row in [Orchestor Platform pricing](https://platform.orchestor.io/pricing) for USD-billed workspaces.

   | Route | Rate row and quantity |
   | --- | --- |
   | `orc remix motion-transfer` | Remix Motion Transfer (model ID `orchestor-remix`) at the selected 480p or 720p resolution. |
   | `orc remix-lite motion-transfer` | Remix Lite Motion Transfer (`orchestor-remix-lite`) at 480p. |
   | `orc kling motion-control` | Kling 3 Motion Control (`kling-3-motion-control`), per measured source second rounded up. |

   For Remix and Lite, let `s` be measured source seconds. Use `max(ceil(s), max(81, 4 × ceil(s × 16 / 4) + 1) / 16)` billable seconds to account for provider frame rounding. Multiply by the rate for the selected route and resolution. The public `orc estimate` endpoint accepts image and video generation inputs, and a dedicated motion `--dry-run` previews the request only. For Kling model capabilities, use `orc video models get kling-3-motion-control --json`. For pricing, use the dedicated rate above.

   If no applicable quote or rate is available, say “quote unavailable”, state the operation’s billing basis, and ask before submitting. State the job count, unit rate, total in the workspace billing unit, and approximate time if known. **Gate** — Wait for explicit approval unless the user already authorized the work or the quote fits their stated budget. Unattended runs require a stated budget that covers the quote.
5. **Submit gate.** Send the approved request once. Use a stable `--idempotency-key` on motion commands. These operations lack `--wait`. Poll an existing import with `orc media-imports get <media_import_id> --json`. For job lookups, poll `orc jobs status <id>` until the result is ready, then fetch it with `orc jobs result <id>`. Use only these two commands for job lookups. If submission is uncertain, resolve the original request before trying again.
6. **Judge gate.** Open the saved reference or generated video. Use the [QA rubric](references/qa-rubric.md) and mark applicable rows PASS or FAIL. Compare the character and motion across the whole clip.
7. **Fix gate.** Fix source selection, cropping, or the motion prompt before considering a model change. Change one variable per round and stop after three rounds. Requote any paid fix and confirm approval. Get agreement before retrying a failed paid job with another model.
8. **Deliver gate.** Return the checked URLs, outcome, and any remaining issues using the report below.

## Choose the route

Use standard Remix when the user needs 720p. Use Lite for a 480p draft. Both take a 4–15 second clip and use its sound and aspect ratio. Use Kling when a longer reference or separate orientation and sound controls matter. Kling allows up to 30 seconds with video orientation and 10 seconds with image orientation. Restyle presets are a read-only catalog. Pass the returned ID to a supported restyle operation only when it is available in the selected route.

## Examples

Replace sample URLs, the import ID, and idempotency keys with real values. These commands preview requests. Remove `--dry-run` to list presets, import the licensed post, or submit the approved motion job.

```bash
orc media-imports create --url https://www.tiktok.com/@example/video/7420000000000000000 --json --dry-run
orc media-imports get job_7513b52d-3669-4ffe-b317-8b02000715eb --json --dry-run
orc remix restyle-presets --json --dry-run
orc remix motion-transfer --video-url https://example.com/motion.mp4 --image-urls https://example.com/character.png --duration 8 --resolution 720p --idempotency-key remix-example --dry-run
orc remix-lite motion-transfer --video-url https://example.com/motion.mp4 --image-urls https://example.com/character.png --duration 8 --resolution 480p --idempotency-key remix-lite-example --dry-run
orc kling motion-control --image-url https://example.com/character.png --motion-video-url https://example.com/motion.mp4 --duration-seconds 8 --character-orientation image --keep-original-sound false --idempotency-key kling-motion-example --dry-run
```

## Deliver

Use the user's language and keep IDs and flags as returned. For an import, return the saved URL and its job ID. For a presets-only request, return the names, IDs, and preview links with the no-job fields marked n/a. Omit raw JSON.

**<deliverable> × n** — <url> …
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>

## Errors

| Failure | Action |
| --- | --- |
| Unsupported host, login required, or removed post | Ask for a public TikTok or Instagram post the user may use, or a direct HTTPS video file. |
| Import failed or URL missing | Check the import's terminal status, error, and warnings before using it. |
| Motion duration or size rejected | Measure the actual file and prepare a reference within the route's limits. Requote the edit. |
| Preset list or motion provider unavailable | Report the error. Use IDs from a successful list. Ask before switching any approved paid route. |
| HTTP 402 | Stop. Report the balance issue and which operation can resume after topping up or changing plans. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Treating public access as permission to remix the footage or its sound.
- Passing the social post URL as the motion video URL.
- Using Lite for a 720p deliverable.
- Passing an edited duration that differs from the measured source. Trim the reference first when needed.
- Reusing another request's idempotency key or resubmitting while the first job is still running.

## References

- Read before choosing the CLI or MCP route. [Setup](references/core-setup.md)
- Read before submitting or resuming a job. [Jobs](references/core-jobs.md)
- Read before quoting or spending. [Cost and approval](references/core-cost.md)
- Read before passing a file or URL. [Media inputs](references/core-media-inputs.md)
- Read before handling a shared CLI or API error. [Errors](references/core-errors.md)
- Read before importing a reference or picking a motion route. [Remix recipes](references/remix-recipes.md) · [日本語](references/remix-recipes.ja.md)
- Read before inspecting the output. [QA rubric](references/qa-rubric.md) · [日本語](references/qa-rubric.ja.md)
