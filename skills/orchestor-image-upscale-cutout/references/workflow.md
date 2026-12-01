# Image upscale and cutout recipe

## Measure and choose the route

Preserve the originals. Open each source and record filename, format, dimensions, orientation, alpha, and whether fine detail is recognizable at 100%. For a cutout, identify hair, fur, fibers, lace, handles, holes, soft shadows and glass before masking. For upscale, identify actual detail to preserve, such as type, texture or product contours.

| Requested result | Order |
| --- | --- |
| Cutout only | Source → cutout → inspect alpha → transparent PNG. |
| Upscale only | Source → verified enhancement → compare detail → requested export. |
| Both, opaque input | Source → verified enhancement → inspect identity and dimensions → cutout from the upscale URL → verify alpha and export PNG. |
| Both, transparent input | Preserve useful existing alpha. Choose a verified alpha-preserving route or a local resize preserving alpha if it is acceptable. Test over contrasting colors. |

Look for explicit enhancement of an existing image in the current image catalog. Check a matching model's capabilities and request schema before use. If the catalog has no matching model, inspect the exposed MCP operations for `upscale_image`. If neither route supports the requested inputs, describe the gap. A local interpolation can meet a dimension requirement when agreed, and its output should be labeled as a resize.

## Quote each stage

For cutouts, use the current Remove Background per-image rate for `orchestor/rmbg-1.0`. This is a dedicated operation. Use the relevant rate shown for the workspace billing unit and pause if that unit's rate cannot be verified. [Orchestor Platform pricing](https://platform.orchestor.io/pricing)

For the dedicated MCP upscale, pass an already confirmed uploaded image `media_id` or completed image `job_id` in the same workspace. Prepare a local source or authorized remote original using the signed media upload path in [media inputs](core-media-inputs.md). A direct URL works for cutout, but for upscale the image must resolve by its workspace ID. The operation accepts PNG, JPEG or WebP sources within 100 MB. Pass original source width and height as positive integer pixels and choose the target separately.

Call the exposed `upscale_image` tool with these arguments for a quote. The UUID and measured dimensions below illustrate the request shape.

```json
{
  "params": {
    "image_id": "7e6e229a-655e-4ab7-afb5-05b743e1b4f4",
    "width": 640,
    "height": 480,
    "provider": "bytedance",
    "resolution": "2k",
    "get_cost": true
  }
}
```

Read the flat credit quote from `data.credits`. If the workspace bills in another unit, verify the applicable rate before totaling it with the cutout. For three photos needing both stages, quote three upscales and three cutouts plus zero Orchestor credits for local exports and checks. Quote both even though the cutout URL is pending. If the quote is unavailable for any required stage, show the missing line and pause the paid batch.

## Submit and inspect

After approval, call `upscale_image` with the same `params` fields and omit `get_cost`. Follow the connector's approval receipt flow if required and pass a stable idempotency key through MCP metadata when supported. Save the job ID. Poll it with MCP `jobs_wait` or CLI job lookup and open its result. Upscale to the selected tier and measure the returned pixel dimensions. If exact dimensions are required, locally resize or crop with the user's layout and preserve the aspect ratio.

For background removal, replace the example URL with the original source or checked upscale result. The command returns a job ID in async mode. For MCP, use `remove_background` with the matching exposed schema. A timeout resumes on the same ID.

```bash
orc image models list --json
orc image remove-background --image-url https://example.com/portrait-upscaled.png --mode async --idempotency-key portrait-upscaled-cutout --json --dry-run
orc jobs status JOB_ID --json
orc jobs result JOB_ID --json
```

Examine actual alpha with a pixel inspector or image editor. Check a known empty background pixel and a solid interior pixel. Composite the export over both white and dark gray and inspect edges at 100%. Keep the soft transition on hair and transparent materials where the source has one. Inspect small text, repeated patterns, pores and fabric for invented detail after upscale. Where pixels remain ambiguous, report the gap.

## Handoff

Name exports by input and operation, such as `portrait-2k-cutout.png`. For each, record source, actual output size, format, alpha status, models, job IDs, total charged, and the [rubric](qa-rubric.md) rows. Distinguish delivered images from unprocessed or rejected results. Keep the original available for revision.
