# Listing gallery production recipe

## Intake and shot list

Open source images at full size. Record SKU and variant, dimensions, finish, material, shape, visible label text and photographed angles. Mark unreadable details. Match colorway and packaging references to the correct SKU. Batch up to four unresolved questions.

| Missing decision | Options |
| --- | --- |
| Source photos | **Recommended:** the original photo plus detail and packaging angles. A single clear attachment or direct HTTPS photo URL can support a smaller set. |
| Destination | **Recommended:** marketplace, country and category. Use the seller's written specification or record a square storefront default for a preliminary set. |
| Secondary count | Three essentials, **recommended:** four including a feature-space shot if supported, or five to six with additional sourced views. |
| Scale and claims | **Recommended:** supply measurements and approved feature copy. Use only the scale visible in the source, or omit a role that needs unavailable evidence. |

Write one row per shot with SKU, role, source, fixed product details, scene, crop, processing and target dimensions. Plan one main and three to six secondaries per listing.

| Order | Role | Plan |
| --- | --- | --- |
| 01 | Main white | Use the sharpest approved source. Show the complete SKU against pure white (#FFFFFF) with the required margin and only permitted items. |
| 02 | Lifestyle | Show a credible use setting. Match material, product and typical environment. |
| 03 | Scale / in-hand | Use measured dimensions, a genuine in-hand photo or an evidenced scale comparison. Keep hand anatomy and proportions plausible. |
| 04 | Detail / macro | Crop an actual high-resolution detail when possible. Record the featured material or mechanism. |
| 05 | Feature space | Leave a low-detail area for one short verified feature. Supply clean art and exact callout copy separately unless a permitted overlay was requested. |
| 06 | Packaging | Show the actual package or supplied contents reference. Distinguish included items from props. |
| 07 | Variant colorway | Use a photo of the actual colorway and map it to the correct variant SKU. |

## Confirm export requirements

Use square 2000 × 2000 px in sRGB as a typical planning target, JPEG for opaque images when accepted, and PNG for a separate transparent cutout. Confirm marketplace and category before claiming compliance. Check aspect ratio, dimensions, byte size, format, margins, coverage, background, overlay rules and upload naming. Check main and secondary requirements individually. [Amazon product image requirements](https://sellercentral.amazon.com/gp/help/external/G1881?language=en_US) · [eBay picture policy](https://www.ebay.com/help/policies/listing-policies/picture-policy?id=4370)

If the user has no marketplace yet, state the planning size and treat it as a storefront export. When rules restrict overlays or generated scenes, select an allowed role or retain the approved photo.

## Quote the complete set

Check `orc image models get <model> --json` for reference inputs, resolution and price. Quote generated secondaries with the estimate route or catalog price. Check the Remove Background row for `orchestor/rmbg-1.0` in the applicable billing unit. Use the dedicated pricing row for USD workspaces and a verified workspace credit rate for credits workspaces. [Orchestor Platform pricing](https://platform.orchestor.io/pricing)

For optional enhancement, use the verified operation rate or MCP quote. Pass a confirmed uploaded image `media_id` or completed image `job_id` as `params.image_id`, measured source pixel `width` and `height`, and `resolution` of `2k` or `4k` to `upscale_image`. Set `params.get_cost: true` to obtain the flat credit quote without submitting. Read the exposed schema. If a future source is not yet available, use a verified rate for a capped contingency or quote that step once the source exists. Pause required paid work with an unavailable rate until it is priced or the user approves a reduced scope.

Show a line for each operation and the total. For five assets from a busy source, the plan might include one cutout, four generated secondaries, zero or one enhancement and five local exports. Reuse exact source crops where they pass. Count local compositing and resize at zero Orchestor credits.

## Produce and review

1. Export the main from the source if it already meets the spec. For a busy background, use the original with `orc image remove-background`. Poll with `orc jobs status <id>` and fetch via `orc jobs result <id>`. Inspect the transparent edge on white and dark backgrounds. Composite onto a white canvas with the required coverage. Use shadows only where allowed. If the mask removes real detail, repair it from source pixels.
2. For a generated secondary, pass the role-specific source with `--image-urls`. Keep the photographed angle unless an actual reference supports another view. Use this prompt template. “Use reference 1 for [SKU and angle]. Preserve [geometry, labels, finish, proportions]. Frame [role and activity] at [camera height and crop] in [setting]. Keep [feature area] open. Use [verified scale]. Add no copy, new logos or unverified features.”
3. Prefer a model resolution with enough pixels for the target crop. Enhance only if the best source is small and local resizing leaves insufficient detail. When `upscale_image` is available and authorized, use the quoted inputs with `get_cost` omitted, follow the connector's approval and idempotency controls, and poll its job. Compare labels, edges and texture to the source. When only the CLI is available, choose a higher-resolution source or local interpolation if sharpness survives. Record any remaining gap.
4. Export, decode and measure every file. Check the agreed size, coverage, profile, bytes and format. Compare the export with the original and mark each rubric row. Name one defect per repair and start with local fixes. Track spend before each paid repair. Stop after three rounds.

The examples preview a cutout, a quote request and a secondary generation. Use a distinct key per approved request. `orc image remove-background` uses the job lookup flow without `--wait`.

```bash
orc image remove-background --image-url https://example.com/bottle.png --mode async --idempotency-key listing-bottle-cutout --json --dry-run
orc estimate gpt-image-2.6 --input '{"model":"gpt-image-2.6","image_urls":["https://example.com/bottle.png"],"prompt":"Same bottle on a breakfast table, preserve its finish and label, no added lettering","aspect_ratio":"1:1","resolution":"2K","num_images":1}' --json --dry-run
orc image generate --model gpt-image-2.6 --image-urls https://example.com/bottle.png --prompt 'Same bottle on a breakfast table, preserve its finish and label, no added lettering' --aspect-ratio 1:1 --resolution 2K --num-images 1 --idempotency-key listing-bottle-lifestyle --wait --json --dry-run
```

## Assemble the handoff

Use a table with relative paths, SKU, role, link, measured dimensions, format, source and job IDs, and status. Include the cutout if requested or needed downstream. If the marketplace specifies a bulk-upload name, include it alongside the readable folder path. When exact export is unavailable, link the checked media at its measured size and state the gap.

```text
bottle-blue/
  main/01-main.jpg
  secondary/02-lifestyle.jpg
  secondary/03-scale.jpg
  secondary/04-detail.jpg
  secondary/05-feature-space.jpg
```
