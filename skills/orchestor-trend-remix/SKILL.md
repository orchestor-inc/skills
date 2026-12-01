---
name: orchestor-trend-remix
description: >-
  Recast a licensed trending short with the user's character or product mascot and finish a 9:16 video with captions and cleared audio.
  Use when: "remix a trending Reel", "recast this viral short", "put this trend's motion on my mascot", "make our character do this dance", "make a finished vertical trend remix", "流行リールを自社キャラで再現して", "マスコットにこの動きを移して".
  Chain with: orchestor-video-remix (motion options), orchestor-video-timeline (vertical assembly), orchestor-background-music (a new music bed).
  NOT for: import, preset browsing, or motion transfer alone (use orchestor-video-remix) or vertical editing without motion transfer (use orchestor-social-vertical-video).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<trending short URL> <character or mascot image> <rights and consent> [caption, music, preset, budget]"
allowed-tools: Bash
---

# Orchestor trend remix

Transfer the motion of an authorized short onto the user's own character or mascot. Preserve its recognizable features, replace uncleared audio, and deliver an inspected 9:16 MP4. Use only material cleared for the job and intended distribution.

## Quick reference

| Need | Command or route | Decision |
| --- | --- | --- |
| Import the trend | `orc media-imports create` and `orc media-imports get` | Free for supported public TikTok and Instagram video posts. Inspect the saved media. |
| Standard motion transfer | `orc remix motion-transfer` | 4–15 s, up to 200 MiB, 480p or 720p. Inherits source ratio and sound. |
| Lightweight draft | `orc remix-lite motion-transfer` | Same length and size limits, 480p only. Compare current rates at the same resolution. |
| Longer motion or sound control | `orc kling motion-control` | 1–30 s with video orientation, up to 10 s with image orientation, up to 100 MB. Can mute source sound. |
| Optional preset | `orc remix restyle-presets` | Lists preset IDs and previews. Apply only if a supported CLI or MCP operation and its rate are verified. |
| Finish | Local editor or `orc timeline plan`, `orc timeline render`, and a caption pass | Keep motion in frame and use approved text and audio. |

## Workflow

1. **Setup.** If a job in this run returned HTTP 402, end the current plan and report the workspace balance or plan issue. Keep passing assets and any job IDs for resumption. End the response at the blocker and leave both immediate and later command lists empty, including previews. Replan in a new run after the workspace issue is resolved. For import, preset listing, or motion-only requests, route to `orchestor-video-remix` and end the trend remix plan. Read [setup](references/core-setup.md) and confirm the workspace. Check availability of import, motion, and the planned finishing tools. **Gate** — There is a supported route to produce a 9:16 export.
2. **Intake.** Read the source URL, supplied character image, intended placement, and any copy or music. Verify that permission covers input use, motion or choreography, and the planned distribution. Confirm consent for any real likeness, voice, or identifiable performance used and clear music separately. Public access alone conveys no reuse permission. Batch missing decisions into at most four questions with two to four options and a recommendation each. For unattended work, record creative defaults and stop at missing rights or required media. **Gate** — Required permissions and an authorized character image are present.
3. **Import and plan.** Use `orc media-imports create --url POST_URL --json` for a supported post. Keep `media_import_id` and poll `orc media-imports get IMPORT_ID --json` until ready. Play the saved file and measure duration, width, height, size, and audio with `ffprobe`. Record whether the source is 9:16 and silent. Standard and Lite inherit its ratio and sound, so plan a vertical layout or a cleared silent edit when needed. Write the time window, motion beats, reference pose, framing, captions, and sound plan. Pick one eligible motion route by length, output requirement, and verified price. If standard or Lite would ingest uncleared audio, prepare an authorized silent source or select Kling with source sound off when those input rights allow it. When a preset is requested, run `orc remix restyle-presets --json`. Verify an apply operation before quoting it. If the preset is required and application is unavailable, stop at that decision. **Gate** — The source, route, and planned finish match the brief.
4. **Quote the whole job.** Use the [workflow pricing table](references/workflow.md). Itemize preparation, motion, optional restyle, music, render, and captions with count × billable unit rate, subtotals, total in the workspace billing unit, and time if known. List free imports and reused or local stages at 0 Orchestor credits. Use `orc video models get kling-3-motion-control --json` to confirm the model and check `pricing`. Use current dedicated operation rates when the catalog gives no amount. For cloud render, run `orc timeline plan --stdin --json < mix.json` for the reserve. Read current caption pricing if used. For new music, use `orc music models get lyria-3-pro --json` and price the matching `orc music generate` job. Every required rate must be known. Use `--dry-run` to preview the request body only. Quote from the current catalog or operation rate. **Gate** — The complete quote has explicit approval or existing authorization. An unattended job needs a stated budget covering the total.
5. **Produce and judge.** Prepare the authorized sources and submit only the chosen motion request. For video orientation and replacement audio, use `orc kling motion-control --image-url MASCOT_URL --motion-video-url IMPORTED_VIDEO_URL --duration-seconds MEASURED_SECONDS --character-orientation video --keep-original-sound false --idempotency-key MOTION_KEY --json`. Set MEASURED_SECONDS to the measured clip duration rounded up. For 4–15 s choose standard Remix when 720p is required. When 480p is enough, compare Lite and standard and prefer Lite for a draft if it costs the same or less. Use a stable idempotency key per request. Motion commands have no `--wait`. Use `orc jobs status JOB_ID --json` and `orc jobs result JOB_ID --json` on the original ID. Open the motion result and mark motion and identity checks PASS or FAIL. Apply the verified optional preset only after the motion result passes, then check those rows again. **Gate** — The character, motion, and any approved restyle pass inspection.
6. **Assemble.** Use the selected local or cloud finish in the [workflow](references/workflow.md). Reconcile measured lengths against the approved quote. For cloud assembly, replan and send the same checked JSON with `orc timeline render --stdin --json < mix.json`. Both commands take JSON on stdin and have no positional arguments. Always plan a 9:16 finish. Use a checked 720 × 1280 canvas by default and contain the motion when a crop would hide it. An already-vertical clip still needs the planned caption and sound checks. Verify the final dimensions with `ffprobe`. Align edited captions to the locked cut. For a speechless clip, use a short original cue tied to the action unless the user wants a text-free cut. Use only cleared speech or a cleared music bed, and remove inherited audio when replacing it. **Gate** — The exported MP4 passes the [rubric](references/qa-rubric.md) on playback.
7. **Fix.** Name the failed row and fix the lowest-cost item first, such as crop, cue timing, or mix. Change one variable per round and stop after three rounds. Recheck approval and remaining budget before a paid repair. Ask before retrying a failed paid request with another model. **Gate** — Export checks pass or remaining gaps are recorded.
8. **Deliver.** Return the finished MP4 and job summary. **Gate** — The link resolves and the reported frame size, runtime, costs, and job IDs match the inspected output.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Footage and rights | Exact trend URL with permission for the intended use and any required participant consent (recommended). Alternatively supply a cleared recreation or an authorized silent excerpt. |
| Character reference | A clear full-body mascot or character image with the limbs needed for the motion (recommended). Alternatively supply an approved portrait for upper-body movement. |
| Motion and framing | One clear vertical segment with the complete key movement (recommended). Alternatively keep the full licensed clip within route limits or use a contained vertical layout. |
| Finish | Original on-screen copy and an independently cleared music bed (recommended). Alternatively keep fully cleared source sound, use silence, or request a listed restyle. |

## CLI previews

These are separate motion routes. Preview them and submit only the quoted choice after approval. Replace sample URLs and keys with the actual approved values. Offer a listed preset only if you can verify its apply operation. Never send a preset ID as a motion flag.

```bash
orc media-imports create --url https://www.tiktok.com/@example/video/7420000000000000000 --json --dry-run
orc remix motion-transfer --video-url https://example.com/motion.mp4 --image-urls https://example.com/mascot.png --duration 8 --resolution 720p --idempotency-key trend-standard-01 --json --dry-run
orc remix-lite motion-transfer --video-url https://example.com/motion.mp4 --image-urls https://example.com/mascot.png --duration 8 --resolution 480p --idempotency-key trend-lite-01 --json --dry-run
orc kling motion-control --image-url https://example.com/mascot.png --motion-video-url https://example.com/motion.mp4 --duration-seconds 22 --character-orientation video --keep-original-sound false --idempotency-key trend-kling-01 --json --dry-run
```

## Deliver

Use the user's language and keep IDs unchanged. Report the asset list, source segment, measured duration and dimensions, caption and music status, total spent versus quoted, and any next adjustment needed to pass the rubric.

```text
**<vertical trend remix MP4> × 1** — <link>
- Model: <motion model ID> · Cost: <credits> credits · Job: <motion job ID>
- Checks: <rubric rows passed>
- Known gaps: <or none>
```

Include the import ID and any restyle, music, render, or caption job IDs in the job summary. Mark partial output and label estimated charges.

## Errors

| Failure | Action |
| --- | --- |
| Import blocked or host unsupported | Ask for an authorized file or direct HTTPS media URL. Keep any existing import ID. |
| Source too long, too large, or hard to track | Find a clean interval within limits or offer an eligible route for the full motion. Requote changes. |
| Rights or consent missing | Pause motion transfer and request cleared material. Use silence only when the visual rights are already cleared. |
| Preset listed with no verified apply route | Explain the limit. Omit an optional preset with disclosure. If required, ask whether to proceed with a different finish. |
| Pricing missing, model unavailable, or HTTP 402 | Pause paid work. Report the unpriced or failed stage and keep passing assets and job IDs. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Using a social post URL as the motion video input.
- Keeping source audio in standard or Lite without clearance.
- Choosing Lite for a native 720p request or sending a 22 s source to a 15 s route.
- Passing a restyle preset ID to a motion command.
- Checking a successful job status without watching the exported 9:16 cut.

## References

- Read before selecting CLI or MCP. [Setup](references/core-setup.md)
- Read before submitting or recovering a job. [Jobs](references/core-jobs.md)
- Read before quoting the whole job. [Cost](references/core-cost.md)
- Read before preparing a local file or URL. [Media inputs](references/core-media-inputs.md)
- Read before retrying after a shared failure. [Errors](references/core-errors.md)
- Read before selecting a route, quoting, or assembling. [Workflow](references/workflow.md)
- Read before accepting motion and the export. [QA rubric](references/qa-rubric.md)
