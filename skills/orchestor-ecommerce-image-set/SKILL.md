---
name: orchestor-ecommerce-image-set
description: >-
  Produce a marketplace listing gallery from product photos with a white-background main image and ordered secondary images.
  Use when: "ecommerce image set", "marketplace listing images", "storefront product gallery", "white main and secondary photos", "product detail page image set", "商品ページ用の画像セット", "モールの商品画像".
  Chain with: orchestor-product-photoshoot (plan secondary product scenes), orchestor-generate (select a model), orchestor-video-edit (remove an image background).
  NOT for: one product still without a listing set (use orchestor-product-photoshoot) or a standalone background removal (use orchestor-video-edit).
version: 1.0.1
license: MIT
metadata:
  version: 1.0.1
argument-hint: "<product photo> [marketplace and category] [secondary shots]"
allowed-tools: Bash
---

# Orchestor Ecommerce image set

Deliver a white-background main image and three to six secondary images per listing. Preserve the real SKU, including shape, proportions, finish, color and visible label details. Use the supplied photography for the product. Source measurements, package contents, colorways and claims from the brief or approved materials. Use consented references for real people.

## Quick reference

| User wants | Command or output | Note |
| --- | --- | --- |
| White main from a clean photo | Reuse the source and export locally | Choose the sharpest approved angle. |
| Cut out a busy background | `orc image remove-background` | Use the original photo, inspect the transparent result, then composite on white. |
| Stage a secondary view | `orc image generate --image-urls …` | Lock SKU identity and describe the scene. |
| Improve a small source | MCP `upscale_image` or local resize | Quote enhancement separately. Measure and inspect the exported file. |

## Workflow

1. **Setup.** If the user reports HTTP `402` for this job, report the credit issue and any verified work, then end the run. Wait for restored credits before planning another paid request. Read [setup](references/core-setup.md). Use the CLI or corresponding MCP tools in the selected workspace. For a standalone background removal or a single product still without a listing, hand off to the core skill named in the description and end this workflow. **Gate** — The needed generation and export routes are available.
2. **Intake.** Use the user's language for the plan and delivery. Open the brief, source photos, packaging, dimensions and claim materials. Ask only unresolved questions in one batch of up to four, with two to four choices and one recommendation each. If no product photo exists, request an attachment or a direct HTTPS photo URL before production. For unattended runs record defaults and use only evidenced views. **Gate** — The product is visible, the SKU is identified, and the available evidence supports the planned roles.
3. **Plan.** Write the ordered shot list before spending. Include the white main and three to six distinct secondary roles, reference per shot, fixed product details, and target export size. Include the folder-style manifest in the plan shown before approval. Put every shot in its own row with its role and planned path. Fill in links and measured dimensions after export. Confirm the marketplace, country and category rules for dimensions, background, margin, format, text and file size. Use a square `2000 × 2000 px` sRGB export as a typical planning target. For generation check a supported model setting like `--aspect-ratio 1:1 --resolution 2K`. Set the exact pixel dimensions during local export. Label unconfirmed specs as assumptions. Reuse or crop existing photos first. Reserve paid cutout for busy backgrounds and paid generation for missing contexts. **Gate** — Every row has a source, treatment and export spec. Unsupported angles and variants remain gaps.
4. **Cost gate.** Quote the complete set and any planned enhancements. Run `orc image models get <model> --json`. Read `data.model.pricing` and multiply the rate for the selected settings by the billable image count. Use `--dry-run` to preview the exact request. The preview contains no price. Use the applicable dedicated operation rate for `orchestor/rmbg-1.0` and the image-upscale quote where needed. Itemize cutouts, generated secondaries, upscales and any repair allowance. Record source reuse and local export at zero Orchestor credits. State rates, subtotals, total and time if known. **Gate** — Approve once for the quoted scope unless already authorized or covered by budget. Unattended runs need a stated budget. Pause if a required rate is unavailable. See [cost](references/core-cost.md).
5. **Produce.** Start with the main. If needed, submit `orc image remove-background` on the original, then use `orc jobs status <id>` and `orc jobs result <id>` and composite the checked cutout on white. Use `orc image generate` with the appropriate source via `--image-urls` for secondary scenes. In each prompt preserve the source SKU's geometry, color, finish and visible label. For multiple references, pass one comma-separated value. Use `--wait` on generation and a distinct `--idempotency-key` per paid request. Record each job ID and recover timeouts from the original job. Use MCP `upscale_image` for paid image enhancement. On a CLI-only run, use a larger source or resize locally. See [workflow](references/workflow.md). **Gate** — The main establishes the identity check for the set, and each paid output has a recorded job.
6. **Judge.** Open each output alongside its source and main image. Mark every applicable [QA row](references/qa-rubric.md) PASS or FAIL. Check label, edges, color, scale and the final export's actual pixel dimensions. **Gate** — Failed and unverified checks are recorded.
7. **Fix.** Name the defect and change one variable per round. Try local cleanup, a crop or a better source before paid work. Check remaining authorization and re-quote changes outside the approved scope. Ask before trying a different model after a failed paid job. Stop after three rounds. **Gate** — Required checks pass or affected assets are marked with the gap.
8. **Assemble.** Export the gallery at measured dimensions with sharp edges, safe margins and no stretching. Check byte size and decode the exports. Build the folder-style manifest and include approved feature text separately if requested. **Gate** — Manifest entries identify the checked file, source and role.
9. **Deliver.** Return the verified set in listing order and list any missing shots or marketplace requirements awaiting confirmation. **Gate** — Each URL or local path matches its manifest row and checks.

## Shot roles

Use lifestyle, scale/in-hand and detail/macro as the starting three secondaries. Replace an unsupported role with another evidenced shot. Add feature-callout space, packaging and variant colorways when source material supports them. Keep exact feature copy separate unless an approved overlay is requested and allowed by the marketplace. Keep other SKUs and alternate color exports clearly identified.

Preview a busy-background cutout and a lifestyle secondary. Use the approved source URL and a unique key when submitting.

```bash
orc image remove-background --image-url https://example.com/bottle.png --idempotency-key listing-bottle-main --mode async --json --dry-run
orc image generate --model gpt-image-2.6 --image-urls https://example.com/bottle.png --prompt 'Same bottle on a breakfast table, preserve its finish and label, no added lettering' --aspect-ratio 1:1 --resolution 2K --num-images 1 --idempotency-key listing-bottle-lifestyle --wait --json --dry-run
```

## Deliver

Provide a folder-style manifest. Start with the following columns.

| Role | Export path |
| --- | --- |
| White main | `bottle-blue/main/01-main.jpg` |
| Lifestyle | `bottle-blue/secondary/02-lifestyle.jpg` |
| In-hand scale | `bottle-blue/secondary/03-scale.jpg` |
| Detail | `bottle-blue/secondary/04-detail.jpg` |
| Feature space | `bottle-blue/secondary/05-feature-space.jpg` |

For each row report role, SKU, actual dimensions and format, source, URL and status. Summarize asset count, total credits spent versus quoted and the next shot or check that would improve the listing. Reply in the user's language and keep IDs and flags as written. Label fallback cost estimates. For each asset, report:

```text
**<filename> × 1** — <url>
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>
```

For a source-only export, write `Model: none · Cost: 0 credits · Job: none`. For a derived export, cite its source job and any enhancement job. Use the original artifact link with its actual dimensions if exact-size export is unavailable.

## Errors

| Failure | Action |
| --- | --- |
| Photo too small or label unreadable | Ask for a sharper source or record an unverified check. |
| Cutout clips an edge or removes a translucent part | Restore pixels from the source, try a cleaner photo or report the defect. |
| Colorway, rear view or box contents lack evidence | Request an actual image for that role or offer an evidenced substitute. |
| HTTP `402` | Stop production and report the credit issue, successful assets and blocked rows. Resume once credits are available. |

Read [errors](references/core-errors.md) for other failures.

## Common mistakes

- Regenerating a main image that can be exported from source photography.
- Inventing a rear label, packaging contents or colorway from a single front view.
- Calling an export 2000 px without measuring it.
- Adding promotional text to the main image.

## References

- Read before selecting the CLI or MCP route. [Setup](references/core-setup.md)
- Read before polling or recovering a job. [Jobs](references/core-jobs.md)
- Read before quoting or spending credits. [Cost](references/core-cost.md)
- Read before preparing a product source. [Media inputs](references/core-media-inputs.md)
- Read before handling a shared failure. [Errors](references/core-errors.md)
- Read before planning shots, cutout, enhancement and export. [Workflow](references/workflow.md)
- Read before judging a listing export. [QA rubric](references/qa-rubric.md)
