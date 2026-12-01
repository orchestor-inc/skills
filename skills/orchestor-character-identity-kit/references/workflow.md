# Produce a character identity kit

## Define the reference set

Make an identity checklist with observable traits, reference files, and allowed variation. Use features that can actually be checked, such as silhouette, head and body proportions, hairline, eye shape, colors, left and right markings, and signature accessories. Label left and right from the character's perspective. Use the authorized source to decide what remains fixed. When a fictional character's reverse side is unspecified, record the design assumption. When a real person's unseen detail matters, ask for an authorized view or mark it unknown.

| Asset | Default framing | What changes |
| --- | --- | --- |
| Canonical front | Neutral full body, plain background | Establish the base silhouette, pose, outfit, and light. |
| Side and back | Match the front camera height and scale | Change only viewpoint. Add a supplied matching-angle reference when useful. |
| Expressions | Neutral, smile, and concern headshots at the same scale | Change facial expression. Keep camera, hair, age cues, and light fixed. |
| Wardrobe | Full-body front in base and one alternate outfit | Change the approved garment. Keep silhouette, face, and pose fixed. |

Before spending, quote the exact number of paid outputs. One example uses one generated front anchor, two separate turnaround images, one three-panel expression image, and one alternate outfit image. At delivery, local crops from the expression panel share that panel's job ID. Reuse accepted source files as anchors when their framing and quality are suitable. For descriptions, create a canonical front from text before making any reference-based derivatives.

## Generate and inspect references

Check the model's reference count, ratio, edit support, and rate with `orc image models get gpt-image-2.6 --json`. Use the [media input guide](core-media-inputs.md) to prepare authorized HTTPS URLs. Put the canonical image first and any angle- or garment-specific source next. Supply them as one comma-separated `--image-urls` argument. In each prompt state the role of every image, the fixed traits, and the one intended change. Use the same medium, scale, and neutral lighting when the checklist requires a direct comparison.

The following commands are request previews. Use the actual source URLs, prompts, and keys. Remove `--dry-run` only after approval.

```bash
orc image generate --model gpt-image-2.6 --prompt 'Full-body front reference of an original fictional courier. White forelock, small scar on their left cheek, navy work jacket, neutral stance, plain light gray background.' --aspect-ratio 2:3 --num-images 1 --idempotency-key courier-front-01 --wait --json --dry-run
orc image generate --model gpt-image-2.6 --prompt 'Reference 1 sets identity and base outfit. Reference 2 sets rear jacket construction. Show a centered full-body back view in the same stance, scale, neutral light, and style.' --image-urls https://storage.googleapis.com/example-creative-media/pj-files/courier-front.png,https://storage.googleapis.com/example-creative-media/pj-files/jacket-back.png --aspect-ratio 2:3 --num-images 1 --idempotency-key courier-back-01 --wait --json --dry-run
orc image generate --model gpt-image-2.6 --prompt 'Use the reference as the courier identity anchor. Show three evenly spaced front headshots in one row, neutral, smile, concern from left to right. Match head size and light. Keep the white forelock and left cheek scar. Leave clear gutters. No text.' --image-urls https://storage.googleapis.com/example-creative-media/pj-files/courier-front.png --aspect-ratio 3:2 --num-images 1 --idempotency-key courier-expressions-01 --wait --json --dry-run
orc image generate --model gpt-image-2.6 --prompt 'Keep the front reference pose, silhouette, face, white forelock, and left cheek scar. Change only the navy jacket to the approved yellow raincoat. Plain gray background, no text.' --image-urls https://storage.googleapis.com/example-creative-media/pj-files/courier-front.png --aspect-ratio 2:3 --num-images 1 --idempotency-key courier-outfit-01 --wait --json --dry-run
```

For a photo-led front anchor that needs normalization, adapt the first prompt to one reference edit. For the side view, change the target angle while keeping the base outfit and scale. Save every returned job ID. Use the [jobs guide](core-jobs.md) for an interrupted wait. Compare the pilot derivative to the anchor before ordering the remaining views. If a multi-panel expression output fails on one face, retain the passing crops and quote a separate repair only for the affected expression.

## Assemble and document reuse

Build a contact sheet from passing images in a local image editor. Align full-body views on one baseline and expressions at eye level. Put labels in the margins and keep individual clean images. If you cannot export a raster sheet locally, make an HTML contact sheet with relative paths to the individual images and captions outside them. Keep the sheet and assets in the same delivery folder and open the sheet to verify that every panel loads.

Save `identity-checklist.md`, `reuse.md`, and `manifest.json` beside the sheet and assets. In the manifest record the character name or ID, kit revision, permitted use, source IDs, fixed traits or checklist link, and assumptions. For each asset record ID, role, pose or angle, expression, outfit, URL or path, reference IDs, model, job ID, cost and billing unit, checks, and status. Omit private consent records and credentials from the shareable files. Include expected assets that are still pending and identify their gaps.

In `reuse.md`, list the actual files to use for a new image, a side or rear view, an expression or wardrobe change, and a new video. The first example combines identity and wardrobe references to prepare a first frame. Check that image before using it in the second example. These are later jobs with their own approvals and prices.

```bash
orc image generate --model gpt-image-2.6 --prompt 'Reference 1 sets identity and reference 2 sets the raincoat. Compose a 9:16 full-body still of the same courier in the raincoat beside a doorway.' --image-urls https://storage.googleapis.com/example-creative-media/pj-files/courier-front.png,https://storage.googleapis.com/example-creative-media/pj-files/courier-raincoat.png --aspect-ratio 9:16 --num-images 1 --idempotency-key courier-shot-a-still-01 --wait --json --dry-run
orc video generate --model seedance-2.5 --prompt 'Hold the courier pose as the camera gently moves closer. Preserve the face and raincoat, with no cuts.' --image-url https://storage.googleapis.com/example-creative-media/pj-files/courier-shot-a.png --aspect-ratio 9:16 --duration-seconds 5 --generate-audio false --idempotency-key courier-shot-a-motion-01 --wait --json --dry-run
```

Check the video model and image-to-video rate using `orc video models get seedance-2.5 --json` before any later animation. For a model with a separate identity reference input, check that model's schema before adding any other images.
