---
name: orchestor-virtual-try-on
description: >-
  Make still images of a person wearing a photographed garment or accessory while preserving the item's visible details.
  Use when: "virtual try-on stills", "put this jacket on my model", "show how this scarf drapes", "try on these glasses from photos", "garment on a synthetic model", "商品写真から試着画像", "この眼鏡をモデルに着用させたい".
  Chain with: orchestor-generate (make a synthetic model reference), orchestor-product-photoshoot (make separate product-only images).
  NOT for: a packshot with no wearer (use orchestor-product-photoshoot) or a creator-led try-on ad video (use orchestor-ugc-ad-video).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<garment or accessory photo> [consented model photo or synthetic model] [views] [budget]"
allowed-tools: Bash
---

# Orchestor virtual try-on

Create stills of a supplied garment or accessory on a person. Preserve visible color, pattern, materials, construction, markings, and fit cues. Obtain consent to use and edit any real person's photo. Treat the output as a visual preview and use verified measurements for sizing claims.

## Quick reference

| Need | Command or route | Decision |
| --- | --- | --- |
| Available try-on models | `orc image models list --json` | Check for a dedicated garment-on-person model. The checked catalog offered reference editing for this job. |
| Schema and price | `orc image models get MODEL --json` | Check reference support, available settings, and `data.model.pricing`. |
| Synthetic person | `orc image generate` | Make one neutral reference and inspect it before using it in edits. |
| Try-on variants | `orc image generate --image-urls` | In each edit, send the original product first and the original person reference second. |
| Recovery | `orc jobs status` and `orc jobs result` | Recover the existing job by its saved ID. |

## Workflow

Route a packshot or try-on video to the skill named in the description before planning its commands. If the item photo or required real-person consent is missing, ask for that input and end this run at intake. Leave previews and production commands for the next run.

When a required catalog rate is unavailable, return the view plan and the unpriced jobs. End the run at the cost gate and defer request previews and submissions until pricing can be verified.

1. **Setup.** Read [setup](references/core-setup.md) and choose the CLI or matching MCP tools in one workspace. Check local files and media URLs with the [media guide](references/core-media-inputs.md). **Gate** — Workspace and source files are accessible.
2. **Intake.** Read the brief and open both images if supplied. Confirm use and edit consent for a real person's photo before sending it to Orchestor. Check that the product and its wear area are visible in the sources. Ask only open questions in one batch of up to four, with 2–4 choices and a recommendation each. In unattended work, record defaults and stop at missing product photos, unclear consent for a required real model, or hidden product details the brief requires. **Gate** — The item photo and an authorized or approved synthetic model route are ready.
3. **Plan.** Write the source roles and a table with one row per view. Include pose, background, crop, and what to verify against the originals after generation. In each row name visible details such as pattern spacing and logo placement, the expected drape and contact points, and an anatomy check. Default to a front view and a three-quarter view on the same neutral background. Search the current image catalog specifically for a dedicated virtual try-on model that accepts both sources. State the result in the written plan. If none qualifies, name reference editing as the fallback and verify the selected editor. **Gate** — Each view has a source, composition, and product fidelity check.
4. **Quote the whole job.** Read `data.model.pricing` from `orc image models get MODEL --json` for each model and setting. Itemize synthetic model preparation if needed and every planned view by name. Show counts, rates, subtotals, total credits, and time if known. The catalog can price the edits before the synthetic model URL exists. A request preview can verify syntax. Show the quote and view table with its QA column, then ask for approval and wait unless existing authorization covers the total. If any required rate is missing, report it before asking for approval. **Gate** — One approval or a covering budget applies to the complete plan. Unattended runs require a covering budget.
5. **Produce.** Follow the [workflow](references/workflow.md). Inspect the synthetic source before reuse. Submit the clearest front view first and check it before sending the rest. Pass both original references in every reference edit, using a single comma-separated CLI value for `--image-urls`. Save the exact request, a distinct key per intended job, and each returned job ID. Use `--wait` and recover delays through `orc jobs status` and `orc jobs result` on the same ID. **Gate** — Each intended variant has a result or a recorded job status.
6. **Judge.** Open each still next to both sources and mark the [rubric](references/qa-rubric.md) rows PASS or FAIL. Compare color, pattern, logo, cut, scale and drape. Check the person's identity, anatomy, contact points, and requested view. **Gate** — Only inspected stills that pass the required checks enter the set.
7. **Fix.** Name a failed row and try the lowest-cost correction first. Reframe locally if the item remains visible. For a paid retry, reuse the original sources, change one variable, and confirm the remaining approval covers it. Stop after three repair rounds. **Gate** — Passing views are retained and open gaps are recorded.
8. **Deliver.** Link the approved views in plan order and reconcile their costs against the quote. **Gate** — The variant label, job ID, and QA result match each link.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Product source | Recommended — attach a clear, straight-on photo. Or supply a direct image URL or add a detail photo if a marking or clasp is hard to see. |
| Person | Recommended — use the supplied consented photo when it fits. Or provide a different consented photo or authorize a synthetic model. If no person is specified, recommend a synthetic adult. |
| Variants | Recommended — front and three-quarter on a neutral background. Or choose a close detail view or a second setting. |
| Framing | Recommended — `4:5`, with the full wear area visible. Or use `1:1` for a square slot or a compatible wider ratio if the brief calls for it. |

## CLI preview

Use direct HTTPS image URLs. Pass one comma-separated string with item first and person second. Replace the example URLs with authorized sources and check both entries in the request preview.

```bash
orc image generate --model gpt-image-2.6 --image-urls 'https://example.com/coat.png,https://example.com/person.png' --prompt 'Reference 1 supplies the navy coat, brass buttons and chest emblem. Reference 2 supplies the person and their proportions. Put that coat on this person, with natural shoulder fit, in a front studio view. Preserve visible construction and markings.' --aspect-ratio 4:5 --resolution 2K --num-images 1 --idempotency-key try-on-example-front --wait --json --dry-run
```

## Deliver

Reply in the user's language and keep IDs and flags as written. Use the block for each approved still and any requested synthetic model reference. Use actual charges or label estimates.

**<variant label and still> × 1** — <url>

- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>

Summarize source type, variant order, dimensions, total credits spent versus quoted, rejected or missing views, and one next view tied to the brief. Include any preparation or repair charges in the total.

## Errors

| Failure | Action |
| --- | --- |
| Real model consent is unclear | Hold the portrait and ask for confirmation or permission to use a synthetic model. |
| Source misses a required detail | Ask for a clearer photo of the required area before promising that view. |
| Dedicated model is unavailable | Check that reference editing supports both inputs and tell the user which route you can quote. |
| Marking or fit changes | Use a clearer original reference or a less occluded view. For an exact logo, use supplied artwork in a faithful local overlay when possible. |
| HTTP 402 | Stop new jobs and retain passing views, job IDs, and known charges. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Sending only the garment or only the portrait.
- Reusing a generated try-on as the item source for another view.
- Cropping off the wear area or judging it from a small preview alone.
- Treating plausible drape as verified sizing.

## References

- Read before choosing the CLI or MCP route. [Setup](references/core-setup.md)
- Read before submitting or recovering a job. [Jobs](references/core-jobs.md)
- Read before quoting or spending. [Cost](references/core-cost.md)
- Read before using local photos or remote URLs. [Media inputs](references/core-media-inputs.md)
- Read before retrying a shared failure. [Errors](references/core-errors.md)
- Read before preparing sources or generating variants. [Workflow recipe](references/workflow.md)
- Read before accepting try-on stills. [QA rubric](references/qa-rubric.md)
