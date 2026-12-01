---
name: orchestor-product-video-ad
description: >-
  Turn product photos into a product-led video ad with hero, detail, in-use, and end-card shots and matched wide, vertical, or square cuts.
  Use when: "product video ad", "product launch video from photos", "hero detail and in-use shots", "product promo in three ratios", "product commercial from stills", "商品写真から商品紹介動画", "商品広告の横長版と縦型版".
  Chain with: orchestor-product-photoshoot (source-grounded stills), orchestor-generate (image-to-video), orchestor-text-to-speech (narration), orchestor-background-music (optional score), orchestor-video-timeline (final cuts).
  NOT for: product stills only (use orchestor-product-photoshoot), a creator-led ad (use orchestor-ugc-ad-video), or alternate openings over one body (use orchestor-video-ad-hooks).
version: 1.0.0
license: MIT
metadata:
  version: 1.0.0
argument-hint: "<product photos> <brief> [durations] [ratios] [budget]"
allowed-tools: Bash
---

# Orchestor product video ad

Make a product-led ad from the real product photos. Preserve geometry, color, features, packaging, and visible label markings. Use only substantiated claims. Reserve room for exact logos, legal copy, price, and CTA, then add supplied artwork or set approved text in editing. Obtain consent before using a real person's face or voice.

## Quick reference

| Need | Command | Decision |
| --- | --- | --- |
| Product stills | `orc image generate --image-urls` | Follow the product-photoshoot approach with real photos as references. |
| Motion for each shot | `orc video generate --image-url` | Use one approved still and one camera or subject action per shot. |
| Optional audio | `orc tts generate` and `orc music generate` | Use approved narration and a score that leaves speech room. |
| Matched exports | `orc timeline plan` and `orc timeline render` | Plan the exact wide, vertical, or square program for each requested cut. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md) and pick the CLI or MCP route in the correct workspace. **Gate** — The workspace, media, and required editing capability are available.
2. **Intake.** Review product photos, brand assets, approved copy, offer, destination, and prior decisions. Check which product sides and use actions the photos can substantiate. Ask the remaining questions once using the options below. Record recommended preferences when unattended. **Gate** — The source photos and any mandatory copy or artwork are available.
3. **Plan.** Write the goal, audience, one proposition, and a timed shot list in the reply or a file before spending. Include hero, detail, in-use, and end-card beats. Specify reference, action, usable timing, copy, audio, and crop per shot. Plan the master and any ratio-specific reframes or sources. **Gate** — Each shot has a reference, a supported product detail, and a usable layout for its requested ratios.
4. **Quote the whole job.** Itemize stills, motion for each planned shot, optional TTS and music, any paid artwork or caption operation, and one render per ratio. Use current model details, `orc estimate` for applicable generation, and `orc timeline plan` for the renders. **Gate** — The verified total fits existing authorization or a stated budget, or the user approves it once. An unattended run needs a covering budget.
5. **Produce and judge.** Follow the [recipe](references/workflow.md). Make product-referenced stills or reuse good supplied images. Inspect each still against the source before buying motion. Generate each planned shot via image-to-video. Use `--wait` and distinct idempotency keys where supported. Collect job IDs and inspect usable ranges, fidelity, layout, and audio against the [rubric](references/qa-rubric.md). **Gate** — All sources selected for assembly pass, including the end-card background and approved typography.
6. **Assemble.** Add exact end-card artwork in editing. Measure all sources and plan each actual program. Render that checked body once per ratio, keep IDs, and fetch results via `orc jobs status` and `orc jobs result`. Play each MP4 from first frame to end card. **Gate** — Timing, safe areas, product identity, text, and audio pass in each delivered ratio.
7. **Fix.** Name the failed row, try a deterministic fix first, and change one variable per round. Reuse passing shots and replan any changed cut. Confirm the remaining authorization for paid repairs and stop after three rounds. **Gate** — Checks pass or the gap is recorded.
8. **Deliver.** Share one verified MP4 per requested ratio and the production ledger. **Gate** — Every delivered cut has a URL, associated jobs, charge, and actual checks.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Photos and artwork | Recommended: front plus detail or use photo and any required vector or transparent logo. Or supply one clear photo and restrict shots to visible details. |
| Goal and proposition | Recommended: product consideration via one demonstrable feature. Other options are awareness via hero framing or conversion via an approved offer and CTA. |
| Duration and ratios | Recommended: 15 s at the primary placement. Offer 6 s for a short cut or 30 s for a fuller demo. Use requested 16:9, 9:16, and 1:1 versions. |
| Audio | Recommended: silent with readable copy. Offer narration, instrumental score, or both. |

## CLI syntax

If the product photo or another required input is missing, ask for it and end the current plan at intake. If optional preferences are open and defaults satisfy the brief, record the defaults and quote all requested cuts together.

For a matching exclusion, hand off to the named skill and end this workflow at the handoff. A stills-only request goes to `orchestor-product-photoshoot` before any commands are planned. Replace the sample values with approved inputs. Use one valid shell command per line when listing commands. Put instructions in prose and use the user’s language for the plan. Preview writes with `--dry-run` until approved.

- Use `orc image models list --json` or `orc video models list --json` to find a catalog entry. Use `orc video models get seedance-2.5 --json` to check its motion capabilities and current rate.
- `orc estimate seedance-2.5 --input '{"model":"seedance-2.5","prompt":"Slow push","image_url":"https://storage.googleapis.com/example-creative-media/pj-files/product.png","duration_seconds":5}' --json --dry-run` takes one model ID and inline JSON with API field names, including `model`, `image_url`, and `duration_seconds`. Apply the same syntax with an image-model ID and an image request for stills.
- `orc image generate --model gpt-image-2.6 --image-urls photo-url --prompt "Approved shot" --aspect-ratio 16:9 --wait --json` accepts comma-separated reference URLs.
- `orc video generate --model seedance-2.5 --image-url still-url --prompt "Approved move" --duration-seconds 5 --aspect-ratio 16:9 --generate-audio false --wait --json` animates the verified keyframe.
- `orc timeline compose --stdin --json < end-card.json` optionally composites approved artwork. `orc timeline plan --stdin --json < product-wide.json` and `orc timeline render --stdin --json < product-wide.json` take the same checked program. Set dimensions in JSON at `output.width` and `output.height`. Timeline commands have no `--wait` or `--idempotency-key`.

Preview one request before filling in the real inputs.

```bash
orc estimate seedance-2.5 --input '{"model":"seedance-2.5","prompt":"Slow push toward the product","image_url":"https://storage.googleapis.com/example-creative-media/pj-files/product.png","duration_seconds":5,"aspect_ratio":"16:9","generate_audio":false}' --json --dry-run
```

## Deliver

Use the user's language and keep IDs as written. Report actual charges or label estimates. Repeat the block per aspect ratio.

**<product ad MP4 and ratio> × 1** — <url>
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>

Summarize the asset list and runtime, source and job IDs, total credits spent versus quoted, and an appropriate next cut or placement test.

## Errors

| Failure | Action |
| --- | --- |
| Product detail is missing in the reference | Ask for that view or plan a shot around a visible, supported detail. |
| Detail bends during motion | Reduce movement, replace the slot with the approved still if acceptable, or retry from the same still with one motion change. |
| Important detail falls outside a ratio's crop | Reframe or use a compatible fit. Quote a ratio-specific still and shot if it needs regeneration. |
| Pricing is unavailable for a required stage or the workspace returns 402 | Pause the job and retain the shot list, approved sources, and IDs. Resume when the quote or balance can be verified. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Generating an unseen product side or an unsupported demonstration.
- Paying for motion before comparing the keyframe with the product photo.
- Generating the exact end-card logo, CTA, or price in the image prompt.
- Cropping every ratio from the same center point without checking the result.

## References

- Read before choosing the CLI or MCP route. [Setup](references/core-setup.md)
- Read before submitting or recovering a job. [Jobs](references/core-jobs.md)
- Read before quoting or spending. [Cost](references/core-cost.md)
- Read before using a local file or remote URL. [Media inputs](references/core-media-inputs.md)
- Read before retrying after a shared failure. [Errors](references/core-errors.md)
- Read before writing the shot list or producing the cuts. [Workflow recipe](references/workflow.md)
- Read before approving a shot, mix, or delivery cut. [QA rubric](references/qa-rubric.md)
