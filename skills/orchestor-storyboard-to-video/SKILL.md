---
name: orchestor-storyboard-to-video
description: >-
  Build a finished video from storyboard panels, with checked stills, consistent characters, animated shots, and a timed cut.
  Use when: "animate my storyboard", "turn these panels into a video", "make a cut from this shot board", "animate these keyframes in sequence", "keep the same character across storyboard shots", "絵コンテを動画にして", "このコマをつないで動画にして".
  Chain with: orchestor-generate (stills and motion), orchestor-video-timeline (assembly), orchestor-background-music (requested score).
  NOT for: animating one image (use orchestor-generate) or assembling already finished clips (use orchestor-video-timeline).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<text panels or image panels> [references] [duration and ratio] [audio] [budget]"
allowed-tools: Bash
---

# Orchestor storyboard to video

Turn ordered storyboard panels into a finished cut. Preserve approved beats, character and product identity, wardrobe, props, screen direction, and visual style. Use supplied product images as references, add exact words or logos in editing, and use real faces or voices only with consent.

## Quick reference

| Need | Route | Check |
| --- | --- | --- |
| Character and style stills | `orc image generate --image-urls` | Reuse approved full-frame panels when they fit. |
| Motion from a still | `orc video generate --image-url` | Pick a supported image-to-video duration and resolution. |
| Shared endpoint | `orc video generate --image-url ... --end-image-url ...` | Confirm endpoint support and inspect both ends of the result. |
| Finished cut | `orc timeline plan`, then `orc timeline render` | Use measured clips and approved audio. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md), confirm the workspace, and choose the CLI or supported MCP operations. **Gate** — Storyboard and required media are readable.
2. **Intake.** Read all text panels or inspect all images before asking. Identify order, intended runtime and framing, continuity requirements, and authorized audio and references. Ask up to four unresolved questions in one batch with two to four choices and a recommendation each. For unattended work, use recommended preferences and log them. Ask for panels if missing. **Gate** — Source panels and the necessary rights and approvals are available.
3. **Plan.** Write a shot list with panel, slot start and length, checked first and last frame sources, subject action, camera move, transition, and audio cue. Lock the character and style reference images, exact prompt suffix, ratio, and any model-supported seed. Confirm model capabilities and plan source lengths that cover the slots. Treat a required end frame as a dependency. If the selected route is unavailable, end the current run at planning before any still, motion, or render command. For a replacement, show only compatible routes that preserve the required endpoint and seek approval for a revised quote. **Gate** — The shot list covers the requested runtime and a supported route exists for every required endpoint.
4. **Quote the whole cut.** Before requesting approval, run the modality-specific model lookups below and multiply the operation-specific rates by still count and motion seconds. Include every new reference or endpoint still and any paid audio. Run `orc timeline plan --stdin --json` before approval even if the assets are pending. Use representative URLs and planned durations, and add its reserve to the itemized quote. State the quantities, unit rates, total, and approximate time if known. Use dry runs for request previews. Pause if a required rate is unavailable. **Gate** — The full quote fits the user's budget or is approved once. Unattended paid work requires a covering budget.
5. **Produce and approve stills.** Reuse suitable approved panels. Otherwise generate a low-cost reference still first, then the required shot frames using the same reference images and exact style suffix. Inspect a contact sheet against the storyboard and continuity notes. Get the stills approved before motion. With delegated or unattended review, apply the [rubric](references/qa-rubric.md) and record the result. **Gate** — Each still and shared endpoint passes the continuity review and is approved for animation.
6. **Animate and judge.** Use the [workflow](references/workflow.md) to animate each checked opening frame. Add the checked closing frame when continuity requires it. Inspect action, wardrobe, prop state, and entry and exit frames. Submit once per shot, use unique idempotency keys where supported, and record returned job IDs. Use `--wait` where available and recover a timeout using the original ID. **Gate** — All clips cover their slots and pass the shot rubric.
7. **Assemble.** Arrange the accepted clips in storyboard order. Use a hard cut by default, choose supported transitions where specified, and lay in cleared audio or a silent axis. Recheck the exact JSON with the actual URLs and durations, then render the passing program. **Gate** — The finished MP4 passes the timing, transitions, continuity, and mix checks.
8. **Fix.** Name the defect. Adjust a trim, transition, or mix first if that solves it. Change one variable per round, retain passing assets, and stop after three rounds. Recheck remaining approval before paid repairs. **Gate** — The check passes or the remaining gap is recorded.
9. **Deliver.** Return the verified cut and requested shots or stills. **Gate** — The links, shot IDs, measured runtime, and cost ledger agree.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Storyboard source | Recommended: ordered panels with one action each. Offer ordered images, numbered text, or a mix. |
| Format and duration | Recommended: keep the board's framing and timing. If unspecified, choose 16:9 for landscape or 9:16 for mobile and start with roughly 4–6 s per shot. |
| Visual lock | Recommended: approved character and style references. Offer approved full-frame panels or a first generated keyframe for approval. |
| Audio | Recommended: use the supplied cleared track. Offer silence or a requested narrated or music bed within the full quote. |

## Frame and timeline commands

Check `orc image models get nano-banana-2 --json` for the reference-based still example and `orc video models get seedance-2.5 --json` for motion. Repeat the exact style suffix across shots. When using Seedance 2.5 with frame inputs, use `adaptive` with source stills already in the target ratio.

```bash
orc image generate --model nano-banana-2 --prompt 'Wide shot of the courier approaching a lamp. Cobalt raincoat, black bicycle, muted blue dusk.' --image-urls https://example.com/courier.png,https://example.com/style.png --aspect-ratio 16:9 --resolution 1K --num-images 1 --idempotency-key courier-still-01 --wait --json --dry-run
orc video generate --model seedance-2.5 --prompt 'The courier rides left to right and brakes. Cobalt raincoat, black bicycle, muted blue dusk.' --image-url https://example.com/opening.png --end-image-url https://example.com/landing.png --duration-seconds 5 --aspect-ratio adaptive --resolution 720p --generate-audio false --idempotency-key courier-motion-01 --wait --json --dry-run
```

Use `orc timeline plan --stdin --json` with `audio.duration_seconds` and ordered `video` slots containing `source_url`, `start`, and `duration`. For a silent plan set `audio.mode` to `silence`. Use slot starts 0 and 5 for two 5 s shots at a hard cut. For an incoming transition, bound the overlap by its duration. Quote from `estimated_credits` or `estimated_usd` and require `valid: true` on the final body before sending it to `orc timeline render --stdin --json`.

## Deliver

Use the user's language and keep model and job IDs unchanged. Repeat per delivered artifact. Use actual costs or label estimates.

```text
**<finished MP4 or shot asset> × 1** — <link or file>
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>
```

Summarize the files in shot order, aspect ratio, runtime, continuity references, audio source, production jobs, and total spent versus quoted. If a gap affects delivery, state the next correction.

## Errors

| Failure | Action |
| --- | --- |
| Missing shared look or character reference | Resolve the visual lock with the supplied material or an approved reference still. |
| Required frame input or duration unavailable | Pause before upstream paid work. Confirm a compatible model and revised quote or get approval for new cut points. |
| Shot starts or ends off the intended pose | Compare it to the approved endpoint. Repair the cut if the required pose already exists, or revise the affected shot. |
| Timeline reports a gap or overlap | Correct the slot starts and transition lengths, then run plan again. |
| `402` | Stop paid work and retain checked frames, clips, and job IDs. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Starting animation before reviewing the stills side by side.
- Changing the style suffix or character reference between shots.
- Treating a matching seed as evidence that the character stayed consistent.
- Using the generated clip length as the timeline slot without accounting for trim and transition overlap.

## References

- Read before connecting. [Setup](references/core-setup.md)
- Read before submitting or recovering a job. [Jobs](references/core-jobs.md)
- Read before quoting or spending. [Cost](references/core-cost.md)
- Read before passing a file or URL. [Media inputs](references/core-media-inputs.md)
- Read before recovering from a shared error. [Errors](references/core-errors.md)
- Read before planning shots, animating, or assembling. [Workflow](references/workflow.md)
- Read before approving stills or evaluating playback. [QA rubric](references/qa-rubric.md)
