---
name: orchestor-ad-resize-pack
description: >-
  Adapt one approved image or video ad to a set of placement-ready formats, with a size manifest.
  Use when: "ad resize pack", "outpaint an approved ad", "resize ads for Meta and TikTok", "reframe this ad for every placement", "export 4:5 and 1.91:1 ad sizes", "承認済み広告を配信面ごとのサイズに展開", "広告素材の縦横比違いを一括納品".
  Chain with: orchestor-video-edit (prepare source selects), orchestor-video-timeline (reassemble reframed shots).
  NOT for: creative concepts from a brief (use orchestor-ad-creative-variations), a single trim or reframe (use orchestor-video-edit), or changing market and language (use orchestor-ad-localization).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<approved image or video> <placements or exact sizes> [copy and brand layers] [budget]"
allowed-tools: Bash
---

# Orchestor ad resize pack

Adapt one approved ad for the requested Meta, TikTok, YouTube, Google, and X placements. Preserve the whole product and its on-screen action, approved claims and copy, and source audio and timing. Keep text and branding clear of placement UI. Use the source as the reference for every new composition and put exact copy and logos back in editing.

## Quick reference

| Need | Route | Decision |
| --- | --- | --- |
| Placement matrix | [Placement guide](references/placements.md) | Verify each current placement and format, then deduplicate equivalent exports. |
| Image expansion | `orc image generate` with `--image-urls` | Extend surroundings. Composite original product pixels and approved layers where required. |
| Video reframe | `orc video generate --model luma-ray-3.2-reframe` | Check supported ratios and use selects of at most 10 s. Preserve original audio separately. |
| Unsupported geometry or locked content | Proportional contain and pad in editing | Preserve every protected edge. Record any unfulfilled full-bleed requirement. |
| Delivery | Measured exports and size manifest | Include one manifest row for every requested placement, including shared and blocked exports. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md) and [media inputs](references/core-media-inputs.md). Select one workspace and confirm tools can inspect, composite, encode, and measure the final files. **Gate** — The source and the intended editing and delivery routes are accessible.
2. **Intake.** Open the master and read the approved brief and copy. Measure dimensions, duration, and audio. Locate product edges, hands in the demo, claims, logos, legal lines, and CTA. Ask up to four unresolved questions in one batch using the options below. Record recommended choices when unattended. **Gate** — The master, protected content, and requested destinations or explicit sizes are known.
3. **Plan.** Write one row per placement with modality, exact dimensions, file limits, protected content, copy region, and route. Use verified placement requirements and safe areas. Count native reuse, distinct compositions, and distinct exports separately. Start with source reuse when it fits, then image expansion or video reframe where needed. Plan a contained export of the approved source where native generation cannot retain required edges. **Gate** — Every requested row has a feasible route or a recorded blocker.
4. **Quote the whole pack.** Run `orc image models get gpt-image-2.6 --json` for image expansion or `orc video models get luma-ray-3.2-reframe --json` for video reframe. Read `data.model.pricing`. Price each distinct image master and each reframe select at its resolution and billable source duration. Add any paid trim, extraction, timeline render, or other preparation. Follow the [recipe](references/workflow.md) for fallback pricing. **Gate** — The full quote, including all dependent stages, is covered by approval or a stated budget. Pause at unknown rates. An unattended run requires a covering budget for paid work.
5. **Produce and assemble.** Use the original on each new request. Preview all writes with `--dry-run`. Submit once with a saved key where supported, use `--wait` where available, and keep the job ID. Inspect the first changed master of each route before the remainder. For video, check each reframe against its source select before reassembling in source order with original audio. Restore exact copy and brand layers and encode each exact output with proportional scale and padding where needed. Keep the whole protected image within the canvas. **Gate** — Every export comes from a passing master and retains the approved message and protected content.
6. **Judge.** Open each actual export and apply the [rubric](references/qa-rubric.md). Check measured dimensions and UI clearance for every placement, even when two rows share one file. Play videos through and compare the action, cuts, overlays, and audio against the original. **Gate** — Each manifest row has measured evidence and PASS, FAIL, or blocked status.
7. **Fix.** Name the failed row. Try an overlay move, scale-to-fit, or encoding change first. Fix one variable per round, start any regeneration from the original, and stop after three rounds. Requote any work outside approval. **Gate** — Deliverable rows pass or have a precise remaining gap.
8. **Deliver.** Link the verified files and manifest. **Gate** — Every placement and job charge reconciles to the approved plan.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Source | Recommended — attach the approved editable master or clean export and separate brand layers. Or send a flattened master and exact copy. |
| Destinations | Recommended — name the placements and campaign formats. Or supply exact dimensions and safe-area guides. |
| Tight composition | Recommended — contain the complete source on a brand-color canvas if expansion fails. Or require verified full bleed and flag blocked sizes. |
| Copy | Recommended — retain the exact approved wording and logos. Or provide placement-specific layers already approved for each size. |

## CLI preview

These commands preview a portrait image expansion and a portrait video reframe. Confirm the selected input and model before costing. The [recipe](references/workflow.md) covers other ratios and exact pixels.

```bash
orc image generate --model gpt-image-2.6 --image-urls https://example.com/approved.png --prompt 'Extend the background above and below. Keep the complete product and original packaging. Leave clean space for the approved headline layer.' --aspect-ratio 9:16 --resolution 2K --num-images 1 --idempotency-key pack-portrait-still-01 --wait --json --dry-run
orc video generate --model luma-ray-3.2-reframe --video-url https://example.com/approved-select.mp4 --prompt 'Extend the surroundings while following the demo. Keep the entire product and hands visible through the last frame.' --aspect-ratio 9:16 --resolution 1080p --idempotency-key pack-portrait-video-01 --wait --json --dry-run
```

## Deliver

Link the size manifest and asset folder. Use the user's language and repeat for each distinct asset.

**<size and asset> × 1** — <url>

- Model: <id or source edit> · Cost: <credits> credits · Job: <job ID or none>
- Checks: <rubric rows passed>
- Known gaps: <or none>

Report placement coverage, unique export count, generated or reused masters, total cost spent versus quoted, and one next test or recovery action. Include blocked rows and any verified master that still needs exact export.

## Errors

| Failure | Action |
| --- | --- |
| A placement rejects the input modality or its specs are unavailable | Record the incompatible or unverified row. Obtain the exact placement or a supplied spec before claiming eligibility. |
| Native ratio is unavailable | Use an approved contained export or mark the full-bleed row blocked. Never crop protected content. |
| Packaging or demo action changes | Keep the original product layer or source clip, or repair only the failing composition. |
| Reframe loses audio or changes timing | Restore the synchronized original track and check against the source before exporting. |
| HTTP 402 or uncertain submission | Halt new jobs on 402. Recover known job IDs and follow [shared errors](references/core-errors.md) before any retry. |

## Common mistakes

- Treating a ratio as an exact size or assuming all formats on a platform accept the same file.
- Cropping product edges or the final CTA to fill the canvas.
- Leaving distorted generated lettering in a brand or legal layer.
- Reusing portrait output for several placements without checking each UI overlay.

## References

- Read before selecting a connection. [Setup](references/core-setup.md)
- Read before submitting or resuming. [Jobs](references/core-jobs.md)
- Read before pricing the pack. [Cost](references/core-cost.md)
- Read before preparing the approved master. [Media inputs](references/core-media-inputs.md)
- Read before recovering from shared failures. [Errors](references/core-errors.md)
- Read before building the destination matrix. [Placements](references/placements.md)
- Read before expanding, reframing, or exporting the master. [Workflow](references/workflow.md)
- Read before accepting any rendition. [QA rubric](references/qa-rubric.md)
