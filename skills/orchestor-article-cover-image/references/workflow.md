# Article cover recipe

## Plan three concepts

Read enough of the article to state its central claim or topic in one line. Write three concepts as separate proposals, each with a focal subject, visual approach, and crop risk. Ground the literal treatment in the article and avoid details that imply an unsupported event or finding. For an article on tree shade and street cooling, the plan could read as follows.

| Treatment | Subject and framing | Crop risk |
| --- | --- | --- |
| Metaphor | A single umbrella formed by a leafy canopy above a paving stone | Keep the canopy silhouette and the paving sample together in the center. |
| Literal | One street tree casting a clear patch of shade onto pavement | Put the trunk and recognizable shadow in the shared crop. |
| Abstract | A centered leaf shape dividing warm and cool color fields | Keep the change in color and the full central shape visible in the square. |

Recommend the treatment that makes the article easiest to recognize at small size. Generate the selected concept by default. If the user wants images of all three to compare, include all three generation jobs in the quote and explain which placements will be exported for each.

## Plan exports and quote

Compose the master in `16:9`. Keep essential features in roughly the central 55% of the width and 90% of the height, with expendable detail at the edges. On a 16:9 master, a square center crop retains only 56.25% of the width. Inspect the actual framing before cropping. Give any separately approved title overlay space within the intended crop. Keep generator art text-free unless the user explicitly accepts generated lettering, and use a local overlay for exact wording.

| Placement | Default pixels | Adaptation |
| --- | --- | --- |
| Article cover | 1600 × 900 | Keep the wide composition. |
| Open Graph | 1200 × 628 | Crop to the exact export ratio, approximately 1.91:1. |
| Square | 1080 × 1080 | Center or reposition the crop on the focal subject. |

Honor publisher-supplied dimensions. Check the chosen model's output ratios, formats, resolution, and reference support. Verify that the planned master can cover the intended pixel sizes after crop.

```bash
orc image models get gpt-image-2.6 --json
```

Quote one master per approved concept with `data.model.pricing`. Add separate lines for each planned paid adaptation or source preparation. Local crop, resize, title overlay, and alt text use zero additional Orchestor credits. If an adaptation becomes necessary after inspection, quote it and verify coverage before the new submission.

## Render and inspect

Use the prompt slots “[editorial concept] about [article topic]. One clear [focal subject] in the crop-safe center. [Medium, palette and lighting]. Expendable edge detail, strong silhouette, no letters.” If a supplied product belongs in the cover, pass its original photo through `--image-urls` and name what to preserve. Save the exact request and key before submitting. Replace example inputs as needed and remove `--dry-run` only once the quote is covered.

```bash
orc image generate --model gpt-image-2.6 --prompt 'Editorial cover: a leafy umbrella above a single sunlit paving stone, a metaphor for tree shade cooling streets. Center the canopy and stone, bold silhouette, warm pavement and cool green shade, expendable edge detail. No letters or watermarks.' --aspect-ratio 16:9 --resolution 2K --num-images 1 --idempotency-key article-cover-example-metaphor --wait --json --dry-run
```

If the square composition genuinely needs a different layout, use the approved master as the reference and keep the concept and palette. Review the cost of the additional edit before submitting.

```bash
orc image generate --model gpt-image-2.6 --image-urls https://example.com/cover-master.png --prompt 'Recompose this editorial cover for a square, pulling back until the leafy umbrella and paving stone both fit. Preserve the subject, colors, and rendering. No lettering.' --aspect-ratio 1:1 --resolution 2K --num-images 1 --idempotency-key article-cover-example-square --wait --json --dry-run
```

For a timeout, resume on the saved job ID. Substitute it for `JOB_ID`.

```bash
orc jobs status JOB_ID --json
orc jobs result JOB_ID --json
```

## Export and write alt text

Use a local editor to crop to the required ratio, then resize to the exact pixel dimensions. Reposition the crop when center framing clips important detail. Avoid stretching and use a larger source or agree on smaller dimensions if a crop would require upscaling. This center-crop example uses Python with Pillow and an already inspected local master.

```bash
python3 - <<'PY'
from PIL import Image, ImageOps

exports = {
    "article-cover.png": (1600, 900),
    "article-og.png": (1200, 628),
    "article-square.png": (1080, 1080),
}

with Image.open("cover-master.png") as source:
    master = ImageOps.exif_transpose(source).convert("RGB")
    if any(master.width < width or master.height < height for width, height in exports.values()):
        raise SystemExit("Master is too small for one or more exports.")
    for filename, size in exports.items():
        ImageOps.fit(master, size, Image.Resampling.LANCZOS).save(filename)
PY
```

Inspect every export against the [rubric](qa-rubric.md) at exact size and around 320 px wide. For each version write concise alt text describing the visible subject and its context. Describe the distinctive visual and omit details cropped out of that version. For the literal tree cover, “A street tree casts a broad patch of shade across sunlit pavement” is suitable if that action is visible. If an overlay supplies information absent elsewhere, include that information in the alt text. Deliver links, dimensions, alt text, QA, and the source-job ledger.
