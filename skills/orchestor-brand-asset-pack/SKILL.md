---
name: orchestor-brand-asset-pack
description: >-
  Turn an approved logo or brand photo and palette into a coordinated set of channel graphics, backgrounds, mockups and product scenes.
  Use when: "brand asset pack", "social branding kit", "profile images and banners", "brand pattern and mockups", "matching channel graphics", "ブランド素材一式", "SNS 用のアイコンとバナー".
  Chain with: orchestor-generate (reference-based art), orchestor-product-photoshoot (additional product sources).
  NOT for: inventing a new logo or identity, a single product shoot (use orchestor-product-photoshoot), or a marketplace gallery (use orchestor-ecommerce-image-set).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<logo or brand photo> <palette> [channels, roles, exact overlays]"
allowed-tools: Bash
---

# Orchestor brand asset pack

Build a coordinated set from approved brand art and colors. Use the logo as a visual reference when available. Place the supplied original wherever a mark must be exact, and typeset approved copy in an editor. If exact placement cannot be completed, deliver clean artwork with an overlay specification and mark it as requiring a designer. Preserve supplied product geometry, finish and claims.

## Quick reference

| Need | Route | Check |
| --- | --- | --- |
| Profile graphic | Local crop or composite from the original mark or photo | Check the mark at the displayed size and crop. |
| Banners, patterns and backgrounds | `orc image models get`, then `orc image generate --image-urls` | Use one approved visual direction and verify each destination crop. |
| Mockup or product scene | `orc image generate --image-urls` with brand and product references | Keep any logo area blank for an exact overlay. |
| Final handoff | Local composition, contact sheet and manifest | Record measured dimensions, source, job, file link and overlay status per export. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md). Confirm the workspace, reference-image tools and a way to inspect and export the files. **Gate** — The selected CLI or MCP route supports the planned generation.
2. **Intake.** Inspect the brief, logo, brand photo, palette and any product images. Read the requested account type, placements and existing guidelines. Ask up to four unresolved questions in one batch, with two to four choices and a recommendation each. Record defaults for unattended runs. **Gate** — At least one approved visual source and an approved palette or permission to sample it are present. Product scenes have an approved photo of the named product.
3. **Plan.** Make a matrix with one row per export: role, platform and placement, pixels, crop and safe area, source, generated master or reuse, overlay, and format. Include requested social avatars, banners, patterns or backgrounds, mockups and product scenes. Share masters only where crops and resolution work. For YouTube, plan a square profile export, check it at 98 × 98 px, and use a 2560 × 1440 px banner with the headline and logo inside the centered safe area of about 1544 × 423 px. For LinkedIn Pages, plan a 400 × 400 px logo and a 1512 × 256 px cover, with key art centered. Verify these and other destinations against the current specifications in the [workflow](references/workflow.md). Include the contact sheet and manifest in the plan before asking for approval. Give the manifest columns for file, measured dimensions, source, job and overlay status. **Gate** — Every role has a source, layout and export target.
4. **Cost gate.** Check `orc image models get MODEL --json` for reference support and `pricing` at the chosen settings. Quote every generated master by quantity × the applicable per-image rate, plus any other paid preparation. Write a quote row for each master or group sharing one rate and name every asset covered by that row. A preview of one master neither prices it nor covers the rest. List reused files and local composition, crop and export at zero Orchestor credits. Add the total and time if known. Hold paid work if any required price is unknown. Obtain one approval unless already authorized. Unattended work requires a stated budget covering the whole pack. **Gate** — The complete quote is covered in the workspace billing unit.
5. **Produce.** Follow the [workflow](references/workflow.md). Use the logo or brand photo in `--image-urls` with the product photo for applicable scenes. Use the same palette and lighting instruction throughout. Generate one style master and open it before submitting the rest. Reuse the exact approved brand and product sources. Submit each intended job once with `--wait` and a distinct `--idempotency-key` where supported. Keep IDs and use `orc jobs status JOB_ID --json` and `orc jobs result JOB_ID --json` after an interrupted wait. **Gate** — Each master passes the brand and subject checks and maps to its inputs.
6. **Assemble and judge.** Make the planned crops and composite the original logo and approved typography locally. If that is unavailable, supply clean artwork and specify the overlay file, placement, size and clear space. Review the contact sheet for consistency and open each export at its real display size. Mark the [rubric](references/qa-rubric.md) rows PASS or FAIL and fill the manifest. **Gate** — The files and manifest agree, and overlay work is marked accurately.
7. **Fix.** Name the failed row. Correct crop, overlay or export settings first. For a paid repair, change one variable, keep passing masters and confirm remaining approval. Stop after three rounds. **Gate** — The required checks pass or the remaining failures appear in the manifest.
8. **Deliver.** Link the exports and manifest with the job summary below. **Gate** — Each file has measured dimensions, a source, job and cost where applicable, and a usable status.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Brand input | Recommended: original logo and palette values. Or use an approved brand photo and approved sampled colors. |
| Channels | Recommended: the actual platform and account type. Or use a planning pack with one square avatar and one wide banner until the destination is known. |
| Asset roles | Recommended: avatar, banner and background. Add a mockup and product scene if approved sources exist, or use the requested list. |
| Exact overlays | Recommended: supply original art and approved copy for local composition. Or deliver clean artwork with layout instructions for a designer. |

## Command forms

Read `orc image models get gpt-image-2.6 --json` before budgeting. For a pack with one banner master that can serve both covers, one pattern, one mockup and one product scene, quote one banner image and three other images at their applicable rates. List the two avatars, cover crops, overlays, contact sheet and manifest as zero-cost local work. Give the complete sum before the approval pause. This preview creates a clean banner master. Use the comma-separated URL list to include the original brand reference and the approved product photo when both are needed.

```bash
orc image generate --model gpt-image-2.6 --image-urls https://example.com/brand-mark.png,https://example.com/bottle.jpg --prompt 'Use the mark for color cues only. Use deep blue #143854 and cream #FFF2DE. Preserve the bottle silhouette and finish. Create a clean central banner composition with open space for the supplied mark. Add no lettering or logo.' --aspect-ratio 16:9 --resolution 4K --num-images 1 --wait --idempotency-key brand-pack-banner-master --json --dry-run
```

## Deliver

Use the user's language and keep IDs and flags unchanged. Repeat the block for each asset. Cite the source and say local processing cost zero when it applies. Link the manifest and summarize the asset list, total spent versus quoted and any designer overlays still needed. Give one next preview check for the requested placement.

```text
**<asset> × 1** — <url>
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>
```

## Errors

| Failure | Action |
| --- | --- |
| Palette or source permission is missing | Request the approved source, values, or permission to sample the existing art. |
| A mark or type was generated | Reject that master. Restore the original by compositing onto clean art or record the designer overlay. |
| Banner crop loses key art | Reposition the existing master first. Generate a dedicated wide composition only if needed and covered. |
| Reference-capable model is unavailable | Hold generation. Report which approved originals can be exported directly and what would require a compatible model. |
| HTTP 402 | Stop paid work and retain passing files and job IDs. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Asking a model to redraw an exact logo or trademark.
- Filling an extreme banner crop with a stretched square image.
- Varying the palette or lighting instruction between related assets.
- Recording the intended dimensions or overlay status before opening the finished file.

## References

- Read before connecting. [Setup](references/core-setup.md)
- Read before submitting or resuming. [Jobs](references/core-jobs.md)
- Read for approval and budget rules. [Cost](references/core-cost.md)
- Read before passing a file or URL. [Media inputs](references/core-media-inputs.md)
- Read before handling a shared failure. [Errors](references/core-errors.md)
- Read before selecting placements, producing masters or assembling the handoff. [Workflow](references/workflow.md)
- Read before accepting masters or exports. [QA rubric](references/qa-rubric.md)
