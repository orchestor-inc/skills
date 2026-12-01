# Social carousel recipe

## Write the sequence

Read the supplied facts or product material. Pick one audience, one benefit, and one action the reader can take. Use one short heading per slide and at most two short lines of body copy as a starting point. Keep the final CTA to a single action. Prefer one idea per middle slide. Use a stable ID and zero-padded filename from the start.

| ID and filename | Role | Overlay copy example | Art and placement |
| --- | --- | --- | --- |
| 01, slide-01.png | Hook | A cleaner travel mug in four steps | Mug and brush low right, upper left clear |
| 02, slide-02.png | Value | Take the lid apart | Lid and gasket low right, upper left clear |
| 03, slide-03.png | Value | Scrub the threads | Detail of a soft brush at the rim, upper left clear |
| 04, slide-04.png | Value | Rinse each part | Parts over a sink low right, upper left clear |
| 05, slide-05.png | Value | Air-dry before reassembly | Parts on a drying mat low right, upper left clear |
| 06, slide-06.png | CTA | Save this mug-cleaning checklist | Mug and folded towel low right, upper left clear |

Use product-specific steps only if the approved brief supports them. For five slides use three value slides. For 7–10, add genuinely distinct examples, steps, or a recap. Write the exact copy deck before generation. Each row needs the slide ID, filename, headline, optional body, CTA when applicable, and intended overlay zone.

## Set the style lock and quote

Use one ratio across the deck, such as `4:5` for an Instagram portrait set or `1:1` for a square Instagram or LinkedIn set. Typical local export targets are 1080 × 1350 for `4:5` and 1080 × 1080 for `1:1`. Use the brief's exact dimensions when given. Keep a consistent margin around copy, starting at 8% of width and height. Write a fixed block for palette, medium, light direction, contrast, framing and overlay zone. Plan a limited, intentional composition change if a slide needs one, and retain the rest of the block.

```bash
orc image models get gpt-image-2.6 --json
```

Check the model's supported ratio, reference editing, resolution, and `data.model.pricing`. Quote one image for slide 01, a reference edit for each of the remaining slides, and any separately needed preparation or exports with a verified rate. For the six-slide example, quote one anchor and five edits. If the anchor includes a supplied product reference, use the edit rate for that job. List local resizing, copy, and layout checks at zero additional Orchestor credits. Hold all paid work until the whole quote is covered.

## Produce the ordered images

Generate slide 01 first. Use the CLI preview in the skill entry for an example with a product reference. Open the result and check the main style and overlay rows before reusing its URL. For each later slide, repeat the same style lock and substitute its subject. Describe where to leave clear space and omit the exact overlay copy from the prompt. Use the same passing slide 01 in each edit. When the product is in the scene, include the original photo and assign it the product role, even if the anchor also shows it. For two sources use a single comma-separated `--image-urls` value.

```bash
orc image generate --model gpt-image-2.6 --image-urls 'https://example.com/slide-01.png,https://example.com/mug.png' --prompt 'Reference 1 supplies the style and layout. Reference 2 supplies the exact travel mug and lid. Show the mug lid and its removable gasket low right. Cream and deep blue palette, matte surfaces, soft light from the left, plain upper-left area for overlay. Text-free art.' --aspect-ratio 4:5 --resolution 2K --num-images 1 --idempotency-key carousel-example-slide-02 --wait --json --dry-run
```

Use fetchable URLs from approved assets and save the exact submitted request and distinct key per slide. Remove `--dry-run` only when covered. If a wait times out, recover the existing job. Substitute its saved ID for `JOB_ID`.

```bash
orc jobs status JOB_ID --json
orc jobs result JOB_ID --json
```

## Review and package

View the slides together in numeric order at phone reading size. Test the supplied headline, body, and CTA in the planned zones using a temporary overlay or layout preview. Compare the product against its original photo. Use the [rubric](qa-rubric.md) to catch title spill, unreadable contrast, and inconsistent focal scale. Keep the exported artwork clean unless assembled slides were explicitly requested. For an assembled edition add type locally with the approved copy and check those exports too.

Deliver slide files in order and a copy deck as a linked document or table in the reply. Preserve filename references when replacing any failed slide. Record any unavailable slide and its copy in place so the rest of the sequence remains usable.
