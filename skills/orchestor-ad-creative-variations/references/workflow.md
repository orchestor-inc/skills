# Static ad production recipe

## Intake and plan

Read the brief, product photo, approved copy and any existing test data. Record the SKU, audience, desired action, copy language and the source for each claim or offer. Use previous performance only if supplied. Ask only for consequential gaps and batch up to four questions.

| Missing decision | Options |
| --- | --- |
| Product inputs | **Recommended:** photo plus approved brief. Use a direct image URL, or work from a product description to plan concepts while the photo is unavailable. |
| Test variable | **Recommended:** compare one element against the current creative. Choose an angle, visual concept or placement. |
| Placement | **Recommended:** use the named placements. For a new cross-placement plan use square feed, portrait feed and full-screen vertical, or use one placement for a tighter test. |
| Copy source | **Recommended:** use the supplied claims and CTA. Use neutral language or leave copy blank until approved. |

Write one row per planned output or copy pairing. Each non-baseline row names its comparator. If only placement changes, adjust layout to keep the subject and copy inside the safe area. Keep the visual idea fixed. Interpret cross-placement outcomes as placement comparisons.

Example for a mug brief confirming a removable lid. Hold audience (commuters), CTA (Shop now), lighting and SKU fixed.

| ID | Compare to | Changed variable | Angle | Visual concept | Placement / ratio | Copy ID | Image work |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A01 | Baseline | — | Morning commute | Mug on stone counter | Square feed / 1:1 | C01 | Generate |
| A02 | A01 | Angle | Easy cleaning | Mug on stone counter | Square feed / 1:1 | C02 | Reuse A01 |
| A03 | A01 | Visual concept | Morning commute | Mug on a desk | Square feed / 1:1 | C01 | Generate |
| A04 | A01 | Format | Morning commute | Mug on stone counter | Portrait feed / 4:5 | C01 | Crop if it fits, otherwise recompose |
| A05 | A01 | Format | Morning commute | Mug on stone counter | Vertical / 9:16 | C01 | Reframe if it fits, otherwise recompose |

Write copy separately, with exact wording, language, claim source, CTA, alignment and a safe placement. For C01 use “Your commute companion”. Use “Removable lid, easy access” for C02 if the brief supports it. Aim for about three to seven words and check the actual placement's text limits. Keep source labels intact. Use approved logo or packaging pixels when fidelity matters.

## Placement targets

These are working export sizes. Verify still eligibility, UI safe area, minimum size, file format and maximum file size for the platform, objective and placement. [Meta Ads Guide for Feed](https://business-auth.facebook.com/business/ads-guide/update/image/facebook-feed) · [Meta Ads Guide for Stories](https://business-auth.facebook.com/business/ads-guide/update/image/facebook-story/outcome-sales/pixel)

| Use | Planning size | Composition |
| --- | --- | --- |
| Square feed | 1440 × 1440 (1:1) | Leave a clean margin for overlay and keep the product in frame. |
| Portrait feed | 1440 × 1800 (4:5) | Leave room for the taller composition and check details at feed size. |
| Full-screen vertical | 1080 × 1920 (9:16) | Check the placement UI mask. Keep the product and overlay inside the verified safe area. |

## Quote and produce

Check the model's reference count, ratios, resolution and price with `orc image models get <model> --json`. Use the exact request body for the quote. The sample matrix has five rows and needs two new stills if both format crops pass. For uncertain crops, quote each potential paid recompose as a named contingency with a maximum job count. Show per-stage subtotals and the total before approval. Stop if an applicable rate is unavailable.

Use this prompt template. “Reference 1 shows [product and SKU]. Preserve its [shape, finish, color, packaging]. Show [visual and setting] with [lighting and camera]. Frame for [placement and ratio]. Keep [copy area] clear and add no ad lettering. Change only [visual variable] from [baseline], keeping [fixed elements].” For a ratio-only recompose, supply the original product and accepted baseline if the model allows both. Use the former for identity and the latter for layout.

These commands preview a quote request, a square baseline and a vertical adaptation. Replace the sample inputs and keys. Open the baseline first and record each job against its row. If `--wait` times out, recover via `orc jobs status <id>` and `orc jobs result <id>`.

```bash
orc estimate gpt-image-2.6 --input '{"model":"gpt-image-2.6","image_urls":["https://example.com/mug.png"],"prompt":"Same mug on stone, soft light, left space, no added lettering","aspect_ratio":"1:1","resolution":"2K","num_images":1}' --json --dry-run
orc image generate --model gpt-image-2.6 --image-urls https://example.com/mug.png --prompt 'Same mug on stone, soft light, left space, no added lettering' --aspect-ratio 1:1 --resolution 2K --num-images 1 --idempotency-key ad-mug-square --wait --json --dry-run
orc image generate --model gpt-image-2.6 --image-urls https://example.com/mug.png --prompt 'Same mug on stone, soft light, clear upper middle inside safe area, no added lettering' --aspect-ratio 9:16 --resolution 2K --num-images 1 --idempotency-key ad-mug-vertical --wait --json --dry-run
```

## Review and assemble

Compare the actual exports with the baseline and reference. View at placement size with a temporary overlay and current UI mask if available. Try a local crop, background padding or copy edit to fix a named defect. Change one variable per round and stop after three rounds. Keep successful rows and mark blocked ones. Retain the clean still separately from the overlay preview.

Export at the agreed size without stretching. Decode each export and record its measured size and format. Name files like `mug_meta_feed_4x5_a04_r01.jpg` with the actual extension. Link each name in the matrix to the asset, exact copy ID, source job and QA outcome. If the export step is unavailable, list the master dimensions and mark the requested size as pending.
