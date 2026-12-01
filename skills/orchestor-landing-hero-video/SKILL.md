---
name: orchestor-landing-hero-video
description: >-
  Make a muted, looping landing-page hero video and matching poster from a product or brand reference.
  Use when: "landing page hero video", "seamless homepage loop", "website hero background", "hero video and poster", "subtle motion behind the headline", "サイトのヒーロー動画", "LP 用のループ動画".
  Chain with: orchestor-generate (source stills), orchestor-video-edit (existing footage).
  NOT for: a product ad with a hook and CTA (use orchestor-product-video-ad), or editing a supplied clip (use orchestor-video-edit).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<product or brand reference> <page context> [copy placement, byte budget]"
allowed-tools: Bash
---

# Orchestor landing hero video

Deliver a muted 5–10 s loop and a poster that matches its opening crop and color. Preserve the supplied product's shape, finish, and distinctive details. Leave a quiet area for the page's live headline and CTA throughout the loop. Keep generated lettering and logos out of the media.

## Quick reference

| Need | Route | Check |
| --- | --- | --- |
| Hero still | `orc image models get`, `orc image generate --image-urls` | Inspect the product, page crop, and copy area before animation. |
| Motion with matching endpoints | `orc video models get`, `orc video generate --image-url --end-image-url` | Require both frame capabilities and use the same approved still URL twice. |
| Web exports | Local encode, poster export, and repeat playback | Measure both files and check the seam and poster transition in the page crop. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md). Confirm the workspace and the image, video, and job operations on the CLI or MCP route. **Gate** — The intended workspace and route are ready.
2. **Intake.** Read the brief, page layout and attachments first. Ask one batch of at most four unresolved questions with two to four choices and one recommendation each. Use the defaults below for unanswered preferences in an unattended run and record them. **Gate** — An approved visual source and enough page context to place the subject and copy are present.
3. **Plan.** Write one concept with the reference, subject position, headline side, desktop and mobile crops, a shallow camera move that eases back to the opening pose, duration, and video and poster targets. Check the image model accepts references and the video model supports both image-to-video and an end frame at the intended duration, ratio and resolution. **Gate** — The planned framing leaves room for the overlay at both crops and both paid stages have supported settings.
4. **Cost gate.** Read `pricing` from `orc image models get MODEL --json` and `orc video models get MODEL --json`. Quote one referenced still × its image rate and one clip × the billable 5–10 s at the applicable image-to-video rate. Include any extra planned crops that require generation. Local crop, encoding and poster export cost zero Orchestor credits. Show line totals, job total and time if known. Hold all paid work if a rate is unavailable. Get one approval unless already authorized. An unattended run requires a stated budget that covers the total. **Gate** — The complete quote is covered in the workspace billing unit.
5. **Produce.** Follow the [workflow](references/workflow.md). Generate or reuse one still, open it and check its crop, identity and copy area. Pass its exact URL as both frame inputs only after it passes. Set `--generate-audio false`. Use `--wait` and a distinct `--idempotency-key` for each approved request where supported. Keep both job IDs and recover a timeout with `orc jobs status JOB_ID --json` and `orc jobs result JOB_ID --json`. **Gate** — The accepted still and the resulting clip are available and traceable.
6. **Judge and export.** Play at least two consecutive loops and compare the boundary frames. Check the page crops at opening, midpoint and seam. Start at 720p for a typical web hero, then choose the smallest tested export that keeps detail at the actual display size. Reuse the checked still as the poster if it matches the video opening. Otherwise extract the first decoded frame from the final export. Mark the [rubric](references/qa-rubric.md) rows PASS or FAIL on the delivered files. **Gate** — The video loops without a visible jump or hold, the poster transitions cleanly, and both exports meet the agreed dimensions and byte targets.
7. **Fix.** Name the failed row. Try a local trim, crop or encode first. If motion or identity needs regeneration, change one variable, reuse passing assets, and confirm the repair is covered before spending. Stop after three rounds and retain usable outputs. **Gate** — The checks pass or the remaining defect is recorded.
8. **Deliver.** Give the final video and poster links with the job summary below. **Gate** — Each file maps to its source, jobs, checks and known gaps.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Source | Recommended: approved product photo and page brief. Or supply a brand photo and approved palette. |
| Page crop and copy | Recommended: use the actual desktop and mobile layout. Or plan a 16:9 desktop master with a quiet left third and test the stated mobile crop. |
| Motion | Recommended: a short lateral drift and return in 5 s. Or use a gentle push and pull in 8–10 s. |
| Delivery weight | Recommended: 720p first with the site's byte budget. Or use a 1080p candidate if the full-width display needs it and the byte budget allows. |

## Command forms

These previews use illustrative URLs. Replace them with the approved source and then the accepted still URL. Before quoting, check the current catalog with `orc image models get gpt-image-2.6 --json` and `orc video models get seedance-2.5 --json`.

```bash
orc image generate --model gpt-image-2.6 --image-urls https://example.com/bottle.png --prompt 'Preserve the reference bottle shape and finish. Put it on the right in soft side light and leave the left third empty for page copy. No added lettering or marks.' --aspect-ratio 16:9 --num-images 1 --wait --idempotency-key hero-bottle-still --json --dry-run
orc video generate --model seedance-2.5 --image-url https://example.com/hero-still.png --end-image-url https://example.com/hero-still.png --prompt 'Drift slightly to the right then ease back to the exact opening pose. Keep the bottle and lighting stable, leave the left third clear, and add no text or cuts.' --duration-seconds 5 --aspect-ratio 16:9 --resolution 720p --generate-audio false --wait --idempotency-key hero-bottle-loop --json --dry-run
```

## Deliver

Use the user's language and keep IDs and flags unchanged. Repeat the block for the video and poster. For a locally encoded file, cite the source model and job and state the local operation cost zero. Give duration, dimensions, aspect ratio, bytes, tested crops, headline placement, and any byte or seam gap. Summarize the assets and actual spend versus the quote. Give one next page check tied to the brief.

```text
**<video or poster> × 1** — <url>
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>
```

## Errors

| Failure | Action |
| --- | --- |
| No available model supports both frame inputs | Hold both paid stages. Describe the missing capability and offer the still as a reduced scope. |
| Headline overlaps the subject on mobile | Reposition or crop the master with the page layout, then check the clip and poster again. |
| Seam jumps or stalls | Inspect the boundary and adjacent frames. Trim a duplicate hold if it is the cause. If the pose or lighting drifts, revise the motion instruction. |
| Export exceeds the budget | Test a lower bitrate or resolution locally and recheck product details and the seam. |
| HTTP 402 | Stop paid work and keep the passing assets and job IDs. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Checking the frame match without watching playback across the boundary.
- Animating before the still passes the page crop check.
- Placing generated headline copy in the media.
- Sending a separate poster whose crop changes when the video starts.

## References

- Read before connecting. [Setup](references/core-setup.md)
- Read before submitting or resuming. [Jobs](references/core-jobs.md)
- Read for approval and budget rules. [Cost](references/core-cost.md)
- Read before passing a file or URL. [Media inputs](references/core-media-inputs.md)
- Read before handling a shared failure. [Errors](references/core-errors.md)
- Read before framing, animating or encoding. [Workflow](references/workflow.md)
- Read before accepting a still or export. [QA rubric](references/qa-rubric.md)
