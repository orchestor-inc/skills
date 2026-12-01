# Virtual try-on recipe

## Prepare the sources

Open the item photo and record visible traits that identify the product: base color, pattern spacing and orientation, material, silhouette, closures, seam placement, logo spelling and location. Request a sharper view if a detail required by the brief is unreadable. If different poses need different item views, map each view to the corresponding original photo. Check a real person's permission for this specific edit before uploading their image. Keep private source links out of the delivery.

Choose a person photo that shows where the item goes. For a jacket use a clear torso and shoulders with arms away from the chest. For glasses use an unobstructed face and ears. For shoes include feet and lower legs. For a bag show the shoulder, hand, or body area where the strap rests. Give actual size information when provided and describe apparent fit only.

## Plan and quote

Write one row per view. Put the view with the clearest product detail first.

| View | Pose and framing | Background | Focus |
| --- | --- | --- | --- |
| 01 Front | Relaxed straight-on pose, waist-up for a jacket | Plain neutral studio | Color, closures, emblem, hem |
| 02 Three-quarter | 45-degree turn, same crop and lighting | Same neutral studio | Side seam, sleeve, drape |

Choose a separate background for either view if requested. Treat a background-only variation as a different request, with the same pose and framing. Check the image catalog first. Use a dedicated route only if its current schema supports both sources and the planned outputs. If unavailable, explain that the previews use a general image editor with item and person references. For the fallback, verify a model such as `gpt-image-2.6` supports image editing and the intended ratio, resolution, format, and reference count. Inspect the request preview for both URLs.

```bash
orc image models list --json
orc image models get gpt-image-2.6 --json
```

For a supplied model, quote one image per planned view. For a synthetic model, add one text-to-image preparation job at its own rate. With two views the quote is one synthetic still if needed, plus two reference edits, plus any separately priced prep. List any local crop or approved artwork overlay at zero additional Orchestor credits. Use the live rate for the planned settings, give a total and time if known, and get whole-job approval before sending even the model preparation request.

## Produce and inspect

When using a synthetic model, make a suitably framed adult with a plain base outfit. Review realistic proportions, visible wear area, and lack of visual obstructions. Save the passing image URL and use it as the person reference for every view.

```bash
orc image generate --model gpt-image-2.6 --prompt 'Neutral waist-up studio portrait of a synthetic adult, shoulders and arms clear, plain fitted gray shirt, arms relaxed beside the torso. Natural body proportions and even light.' --aspect-ratio 4:5 --resolution 2K --num-images 1 --idempotency-key try-on-example-person --wait --json --dry-run
```

Use this prompt structure for each reference edit. “Reference 1 supplies [item and the details visible in it]. Reference 2 supplies [person and proportions]. Dress that person in [item and how it sits]. Show [pose, view, crop and background]. Preserve [visible details and contact points].” For a product with exact lettering, preserve it from the original image where possible. If rendering distorts it, use supplied artwork in a local edit or record the gap.

Pass one comma-separated string to `--image-urls`, with item first and person second. Open both source URLs in the same order used in the prompt. Replace the examples with fetchable URLs before production.

```bash
orc image generate --model gpt-image-2.6 --image-urls 'https://example.com/coat.png,https://example.com/person.png' --prompt 'Reference 1 supplies the navy coat, brass buttons and chest emblem. Reference 2 supplies the person and their proportions. Put that coat on this person, with natural shoulder fit, in a three-quarter studio view. Keep the lapel, sleeve and emblem visible.' --aspect-ratio 4:5 --resolution 2K --num-images 1 --idempotency-key try-on-example-three-quarter --wait --json --dry-run
```

For either job, persist the exact request and a unique key before submitting. Remove `--dry-run` only after the quote is covered. If a wait times out, look up the existing job in the same workspace. Substitute the saved ID for `JOB_ID`.

```bash
orc jobs status JOB_ID --json
orc jobs result JOB_ID --json
```

Inspect the clearest view with the [rubric](qa-rubric.md) before continuing. On a failed view, preserve passing views and target a single defect. Use a less occluded pose when key details disappear, or a sharper original reference when the marking is unreadable. Recheck cost before the changed request and use a new key. Stop after three repair rounds. Deliver the passing stills and a view list with the source type, dimensions, job IDs, and any gaps.
