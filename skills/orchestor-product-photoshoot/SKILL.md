---
name: orchestor-product-photoshoot
description: >-
  Create product stills with Orchestor using a photo of the actual product.
  Use when: "product photo", "packshot", "white background", "lifestyle image", "Pinterest pin", "hero banner", "static ad pack", "levitating product", "restyle this product photo", "商品写真", "物撮り".
  Chain with: orchestor-generate (animate a finished still).
  NOT for: images without an existing product (use orchestor-generate), product video (use orchestor-generate), or video restyling (use orchestor-video-remix).
version: 1.1.0
metadata:
  version: 1.1.0
license: MIT
argument-hint: "<product photo> [mode] [count] [destination]"
allowed-tools: Bash
---

# Orchestor Product Photoshoot

Create stills of an actual product using its source photo. Keep the product's shape, color, label, and logo unchanged. Change the setting, lighting, or framing as requested. Preserve existing package text and claims. Keep new slogans, badges, and product claims out of the image.

## Quick reference

| User wants | Command or model | Note |
| --- | --- | --- |
| A catalog or studio still | `orc image generate` · `gpt-image-2.6` | Pass the product photo with `--image-urls`. |
| A low-cost preview | `seedream-5-flash` | Check the live edit price and model limits. |
| Several still ad formats | `orc image generate` | Plan one job per ratio and quote the whole set. |
| A seasonal or visual restyle | `orc image generate` with `--image-urls` | Preserve the product and the original composition. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md) once. Use the CLI or the corresponding MCP tools in the selected workspace. **Gate** — The workspace and route are available.
2. **Intake.** Read the brief and inspect attached photos and brand guidance first. Ask up to four unresolved questions from the intake table, with two to four choices each. In unattended runs, take the recommended settings where possible and record the assumptions. **Gate** — A usable photo of the real product is available. Request a clearer view if the required label or logo cannot be checked.
3. **Plan.** Name the mode in the plan. Use `product_shot` for an unspecified studio still. Choose the scene, ratio, and count. For the default model, run `orc image models get gpt-image-2.6 --json`. Substitute the selected model ID if using another model. Check availability, edit support, ratios, and `max_images`. Prepare the source photo using [media inputs](references/core-media-inputs.md). **Gate** — The request preserves the product and the model supports the settings.
4. **Cost gate.** Follow [the cost guide](references/core-cost.md). Include the source photo and edit settings in the quote.

   ```bash
   orc estimate gpt-image-2.6 --input '{"model":"gpt-image-2.6","prompt":"Studio photograph on white. Preserve the product and label.","image_urls":["https://example.com/product.png"],"aspect_ratio":"1:1","num_images":1}' --json
   ```

   The model ID is the only positional argument. Put all request fields, including `model`, in `--input` JSON using API field names. Estimate accepts no other request flags. If it errors, read `data.model.pricing` with `orc image models get <model> --json`. Apply the rate for the edit settings to the total images across all jobs. Report the job count, unit rate, total in the workspace billing unit, and approximate time if known. Use the catalog credit rate if the workspace bills in credits and the estimate returns only USD. If the price cannot be verified, report that the quote is unavailable and pause. **Gate** — Wait for explicit approval unless the user already authorized the work or the quote fits their stated budget. Unattended runs require a stated budget that covers the quote. In an interactive run, one explicitly requested image priced at 2 credits or less can proceed if the user has not asked for prior confirmation. State the price at delivery.

5. **Submit.** Pass the photo with `--image-urls` and use `--wait`. Set a unique `--idempotency-key` for each distinct request and retain every job ID. Reuse a key only for identical input. If waiting times out, check the original job. For job lookups, poll `orc jobs status <id>` until the result is ready, then fetch it with `orc jobs result <id>`. Use only these two commands for job lookups. On MCP, use its job tools. **Gate** — Fetch each successful result before judging.
6. **Judge.** Open the finished stills beside the source photo. Mark each [rubric row](references/qa-rubric.md) PASS or FAIL. Zoom in on lettering and logos and check shadows, contact points, and reflections. **Gate** — Record failed or unverified checks for each still.
7. **Fix.** Use the cheapest correction that addresses the failed row. Try a crop or other local correction when it preserves the product. If paid generation is needed, change one variable per round and pass the cost gate again. Stop after three rounds. Ask before retrying a failed paid job on a different model. **Gate** — Required checks pass, or record the gap and stop.
8. **Deliver.** Use the report below. For a partial set, deliver the verified stills and state which shots or ratios are missing. **Gate** — Each URL has a matching job, cost, and check result.

## Intake options

| Missing decision | Options |
| --- | --- |
| Where is the product photo? | **Recommended:** attach a sharp photo with the label visible. Alternatively, share a reachable HTTPS URL. |
| What kind of shot do you need? | **Recommended:** use the mode indicated by the brief, or `product_shot` for an unspecified still. Offer up to three relevant alternatives from the modes below. |
| How many images do you need? | **Recommended:** one. Offer three or four for a set, subject to the model limit and budget. |
| Where will you use the image? | **Recommended:** match the named destination, or use the mode's starting ratio. Offer up to four relevant choices such as square catalog, portrait feed, full-screen vertical, or wide banner. |

## Modes

| Mode | Shot | Starting aspect ratio |
| --- | --- | --- |
| `product_shot` | Plain catalog or studio shot | `1:1` |
| `lifestyle_scene` | Product in use or in a real setting | `4:3` or `4:5` |
| `moodboard_pin` | Styled flat lay or vertical pin | `2:3` |
| `hero_banner` | Wide shot with room for copy to be added later | `16:9` |
| `ad_creative_pack` | Coordinated static ads | `1:1`, `4:5`, `9:16` |
| `conceptual_product` | Suspended product, splash, or sculptural scene | `1:1` |
| `restyle` | Same product and composition in a new mood or season | Match the input |

Follow the [mode guide](references/modes.md) for scene, lighting, and camera settings. In each prompt, say how to frame the scene and tell the model to preserve the referenced product's shape, color, label, and logo. Leave requested copy space blank. For an ad pack, use one job per ratio. Keep product, lighting, and camera treatment consistent and reframe for each placement. Vary the scene only when making creative variants. Within each ratio, use `--num-images` up to the live model limit.

The example previews one catalog still. Replace the source URL and use a unique key for the approved request. Remove `--dry-run` only after passing the cost gate.

```bash
orc image generate --model gpt-image-2.6 --image-urls https://example.com/product.png --aspect-ratio 1:1 --num-images 1 --prompt 'Centered studio photograph on seamless light gray. Use the product in the reference. Preserve its shape, color, label and logo. Soft light from the left, 85 mm lens. Keep existing label text legible. No added text or claims.' --idempotency-key 'example-catalog-shot-01' --wait --json --dry-run
```

## Deliver

Report in the user's language. Keep model IDs, job IDs, and flags as written. Use the job charge if available. Label a fallback estimate as an estimate. Keep raw JSON out of the reply. Repeat the block for each job in a multi-ratio set.

```text
**<deliverable> × n** — <url> …
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>
```

## Errors

| Failure | Action |
| --- | --- |
| Photo missing, inaccessible, or blurry | Ask for a sharp attachment or a direct HTTPS file URL. Pause if the identity details are unreadable. |
| Label, logo, or product shape changes | Mark the row FAIL. Use a tighter preservation instruction or a clearer view of the same product, changing one variable per round. |
| Model rejects the ratio or count | Check model capabilities. Keep the requested ratio and split the count into supported batches when appropriate. Requote the plan. |
| HTTP `402` | Stop and tell the user the workspace needs more credits or a plan change. |

For shared failures, read [errors](references/core-errors.md).

## Common mistakes

- Describing the product in text while omitting the source photo.
- Using light that makes the product's actual color unrecognizable.
- Adding typography in banner copy space or inventing package claims.
- Quoting only the first job in a multi-ratio pack.
- Delivering stills before checking the label and logo at full size.

## References

- Read before choosing the CLI or MCP route. [Setup](references/core-setup.md)
- Read before polling or recovering a job. [Jobs](references/core-jobs.md)
- Read before quoting or spending credits. [Cost](references/core-cost.md)
- Read before preparing a product photo. [Media inputs](references/core-media-inputs.md)
- Read before recovering from a shared error. [Errors](references/core-errors.md)
- Read before selecting a scene, camera, or ratio. [Mode guide](references/modes.md)
- Read before inspecting a still. [QA rubric](references/qa-rubric.md)
