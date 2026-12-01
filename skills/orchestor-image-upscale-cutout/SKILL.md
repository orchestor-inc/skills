---
name: orchestor-image-upscale-cutout
description: >-
  Clean up existing still images with background removal, resolution enhancement, or both, and deliver checked exports.
  Use when: "remove image background", "transparent PNG cutout", "upscale this photo", "increase image resolution", "clean product cutout edges", "写真の背景を消す", "画像を高解像度化".
  Chain with: orchestor-product-photoshoot (additional product views), orchestor-generate (new scenes from the cleaned source).
  NOT for: an MP4 or video background edit (use orchestor-video-edit), generating a new product view (use orchestor-product-photoshoot), or generating from a prompt (use orchestor-generate).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<source images> [cutout, upscale or both] [target dimensions and format]"
allowed-tools: Bash
---

# Orchestor image upscale and cutout

Prepare existing still images for their next placement. Keep subject geometry, edges, material and legible details faithful to the source. Deliver a real alpha channel when transparency is requested. Measure output pixels and compare visible detail before describing the result as enhanced.

## Quick reference

| Need | Route | Check |
| --- | --- | --- |
| Transparent cutout | `orc image remove-background` or MCP `remove_background` | Pass a fetchable image URL and inspect hair, holes and semitransparent edges. |
| Enhance a source | Check `orc image models list` and `orc image models get MODEL`, then available image operations | Require explicit enhancement support. Image generation resolution alone does not establish support. |
| Dedicated image upscale | MCP `upscale_image` when exposed | Uses a confirmed source image ID, source dimensions and a supported `2k` or `4k` target. |
| Both from an opaque source | Upscale, inspect, then remove background | Use the checked upscale output URL for the cutout and verify final alpha. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md) and confirm the workspace. Use the root CLI for cutouts and inspect the connected MCP tool schema for dedicated upscale if needed. **Gate** — Each required image operation is available or its gap is identified.
2. **Intake.** Read the brief and open every original. Check orientation, dimensions, MIME type, existing transparency and delicate details. Ask one batch of up to four unresolved questions with two to four choices and a recommendation each. Use and record recommended values in unattended runs. **Gate** — The source image and the requested operation or usable default are known.
3. **Plan.** List each input, its measured source size, operation, target pixels or tier, alpha requirement, format, and edge risks. For upscale, check the current image catalog for explicit source-preserving enhancement and check whether the dedicated MCP operation is exposed. The CLI image surface may offer only generation and cutout. If no supported enhancement route is available, say so. Offer a better source or label local interpolation as a resize if it meets the brief. For a requested combined job, hold spending while a required stage is unavailable unless the user approves a reduced scope. **Gate** — Each image has a supported route and an export target.
4. **Cost gate.** Quote the whole batch before submitting. Price each cutout at the current Remove Background operation rate for `orchestor/rmbg-1.0`. For `upscale_image` quote each image with `params.get_cost: true` and read `data.credits`. For any catalog model that explicitly supports enhancement, use its applicable `pricing`. List each operation's count × verified rate, local exports at zero Orchestor credits, job total and time if known. Hold paid work if any required rate is unavailable or if the rates cannot be reconciled in the workspace billing unit. Get approval once unless already authorized. Unattended runs require a stated budget covering the total. **Gate** — The complete quote is covered.
5. **Produce.** Follow the [workflow](references/workflow.md). For opaque inputs needing both operations, enhance first, inspect fidelity and use the valid result URL for background removal. For an already transparent image, preserve its alpha and verify the chosen route supports it. Submit each intended operation once and use a distinct idempotency key where supported. Background removal uses `--mode async`. Save all IDs, poll with `orc jobs status JOB_ID --json`, and fetch with `orc jobs result JOB_ID --json` once ready. **Gate** — Each completed output and any dependent stage use the intended source.
6. **Judge and export.** Open outputs at 100% and at delivery size. Compare with originals, inspect the alpha channel, and composite over light and dark colors. Mark the [rubric](references/qa-rubric.md) rows PASS or FAIL. Export checked transparency as PNG and confirm measured dimensions, format and alpha on the re-opened file. **Gate** — The exports meet the brief or the differences are recorded.
7. **Fix.** Name the failed row. Try source selection, local mask cleanup, or export correction before repeating paid work. Change one variable at a time, keep passing files, and check remaining authorization. Stop after three rounds. **Gate** — The required checks pass or remaining defects are recorded.
8. **Deliver.** Link each file and summarize the batch. **Gate** — Each output maps to its input, dimensions, operations, charges, jobs and known gaps.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Source | Recommended: original PNG, JPEG or WebP upload. Or supply a direct HTTPS image URL. |
| Processing | Recommended: cutout for a new background, upscale for insufficient resolution. Use both when both requirements apply. |
| Size | Recommended: the actual placement dimensions. Or use a supported `2k` or `4k` tier when requested and report measured pixels. |
| Output | Recommended: PNG when transparency is required. Or use the requested opaque PNG or JPEG when alpha is unnecessary. |

## Command forms

Use this preview for one cutout. For enhancement, inspect `orc image models list --json` and any relevant `orc image models get MODEL --json` response. When dedicated MCP upscale is exposed, pass `params.image_id` as the confirmed uploaded image `media_id` or completed image `job_id` in that workspace, and pass the measured source pixel `width` and `height`. Set `resolution` to `2k` or `4k`. Use `get_cost: true` for the quote and omit it only for the approved submission.

```bash
orc image remove-background --image-url https://example.com/portrait.jpg --mode async --idempotency-key portrait-cutout-01 --json --dry-run
```

## Deliver

Use the user's language and keep IDs and flags unchanged. Repeat the block for each file. List every upstream model or operation, job and charge when two stages produced one export. Include input and output dimensions, format, alpha status and any local resize. Summarize the batch, totals spent versus quoted, any blocked items and one next placement check tied to the brief.

```text
**<processed image> × 1** — <url>
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>
```

## Errors

| Failure | Action |
| --- | --- |
| Upscale route absent | Explain the missing capability. Offer a larger original or a clearly labeled local resize if appropriate. |
| Upscale returns an image not found error | Confirm the workspace and check that the upload is complete or that the image job completed and returned an image. |
| Transparent edge is rough or opaque | Inspect the PNG alpha and composite over contrasting backgrounds. Repair the mask from source detail where possible or record the failure. |
| Output gains false detail or color | Compare with the source. Use a better input, a lower supported target or an approved local resize that preserves the geometry. |
| HTTP 402 | Stop paid work and retain checked files and job IDs. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Treating a high generation resolution as support for upscaling an existing image.
- Passing a URL where the upscale operation expects a confirmed image ID.
- Applying upscale to a transparent result without verifying alpha support.
- Accepting a checkerboard preview without reading the exported alpha channel.

## References

- Read before connecting. [Setup](references/core-setup.md)
- Read before submitting or resuming. [Jobs](references/core-jobs.md)
- Read for approval and budget rules. [Cost](references/core-cost.md)
- Read before passing a file or URL. [Media inputs](references/core-media-inputs.md)
- Read before handling a shared failure. [Errors](references/core-errors.md)
- Read before picking an operation, quoting or exporting. [Workflow](references/workflow.md)
- Read before accepting a cutout or upscale. [QA rubric](references/qa-rubric.md)
