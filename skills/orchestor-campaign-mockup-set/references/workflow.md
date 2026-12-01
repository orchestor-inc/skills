# Produce the campaign mockup set

## Plan the placement matrix

Keep the approved export untouched. Record its filename, version or checksum, pixel dimensions, and any authorized alternate layouts. If the artwork is a vector or a print file, use a faithful raster preview in a format the model accepts and keep the approved original for placement. Separate the intended artwork area from the mockup frame. Use measured dimensions when supplied. The ratios below are examples for previews.

| Placement | Artwork area | Scene instruction |
| --- | --- | --- |
| Billboard | Use site dimensions, such as 3:1 | Show the full board from street height with a readable face. |
| Bus shelter | Use the shelter panel, such as 2:3 | Show all four panel corners at eye level. Keep reflections off small copy. |
| Phone screen | Use the safe display rectangle, such as 9:16 | Keep screen corners visible and leave room around insets or a notch. |
| Social post | Use the supplied placement ratio, such as 4:5 | Use a flat export or a neutral feed surround without invented platform labels. |
| Packaging | Use one panel measured from the supplied dieline | Show a rigid box face with corners visible. Require an approved map for a wrap. |
| Signage | Use the measured face, such as 2:1 | Select a physical scale and viewing angle with room for the full mark. |

For each row specify outer frame, target surface, fit, permitted crop, realistic lighting, and required checks. Choose contain with approved margins or obtain an approved alternate artwork ratio. Preserve the artwork's proportions before applying the scene perspective.

## Quote and generate the first scene

Use `orc image models get gpt-image-2.6 --json` to verify model modes, reference constraints, and pricing. Multiply each route's planned output count by its applicable image edit rate. Sum all placements and paid preparation before generating the pilot. A plate and a concept edit for the same surface are two outputs.

Use this prompt pattern. Identify the role of each reference by order. Specify the placement, camera angle, material, lighting, visible target corners, and whether the panel should be blank or carry concept art. For a blank plate, tell the model to use the key visual for panel proportions or scene context and leave the target surface empty. For a direct concept edit, request the entire artwork on the named face and label the resulting image as a concept.

These write examples are previews. Replace sample values, verify the exact request, and remove `--dry-run` only when authorized. If there are two references, pass a comma-separated list in role order.

```bash
orc image generate --model gpt-image-2.6 --prompt 'Reference 1 shows artwork proportions. Reference 2 shows the approved site. Edit the site photo to show a clean blank billboard face, with all four corners visible and no objects over it. Keep the site perspective and daylight consistent.' --image-urls https://storage.googleapis.com/example-creative-media/pj-files/campaign.png,https://storage.googleapis.com/example-creative-media/pj-files/site.jpg --aspect-ratio 16:9 --num-images 1 --idempotency-key mockup-board-plate-01 --wait --json --dry-run
orc image generate --model gpt-image-2.6 --prompt 'Show the entire supplied campaign artwork on the flat face of a standing sign in a daylight lobby. Keep the original layout and show all four face corners. This is a concept preview.' --image-urls https://storage.googleapis.com/example-creative-media/pj-files/campaign.png --aspect-ratio 4:3 --num-images 1 --idempotency-key mockup-sign-concept-01 --wait --json --dry-run
```

Keep the pilot and the remaining jobs in a ledger. Record job IDs and charges. Run the same workflow for the remaining approved placements once the pilot passes. Recover submitted jobs through the original IDs using the [jobs guide](core-jobs.md).

## Place the artwork or prepare the fallback

1. Open a blank plate at its delivered dimensions. In a layer-based editor, import the original artwork without redrawing or rasterizing the source layer. Set approved margins or alternate artwork before the perspective step.
2. For a usable planar surface, pin the artwork corners to the measured surface corners in top-left, top-right, bottom-right, bottom-left order. Keep image-space coordinates from the top-left of the plate. Clip the transformed layer to the target surface. Keep masks and any scene shading on separate layers. Keep copy and marks clear. Use the original layout directly for a flat social export.
3. Save the layered or reproducible placement, then export and inspect the flattened image. Perspective and resampling change display pixels. Verify source integrity by checking the original layer and comparing the export to the expected transform at full size. Check copy, marks, colors, and any scannable elements again at the intended viewing size.
4. When the editor, transform, or verification is unavailable, deliver the blank plate and guide. Give the plate dimensions, original art file and version, target surface, four ordered corners in pixels (or a supplied approved map), fit and margin instructions, crop limits, and occlusion notes. For a non-planar or obstructed surface, explain which mapping or mask still needs to be authored. Label the file as a scene plate awaiting placement.

## Package the results

Use stable placement IDs such as `billboard-01` and `phone-01`. Write `manifest.json` with one row per requested placement. Record source art version, intended surface and ratios, status (`verified_mockup`, `concept_preview`, `plate_only`, or `pending`), file paths or URLs, guide link, source and export dimensions, model, job ID, cost and billing unit, checks, and gaps. Include passing files and unresolved entries. Preserve the approved artwork in the authorized delivery location or link its controlled location.
