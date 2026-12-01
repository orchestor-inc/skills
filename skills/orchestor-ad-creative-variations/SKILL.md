---
name: orchestor-ad-creative-variations
description: >-
  Produce a controlled set of static ad stills and separate headline copy for placement and creative tests.
  Use when: "ad creative variations", "static ad A/B test", "ad stills for multiple placements", "test ad angles", "paid social image variants", "広告画像のバリエーション", "静止画広告の比較案".
  Chain with: orchestor-product-photoshoot (prepare product stills), orchestor-generate (select an image model).
  NOT for: one general illustration (use orchestor-generate) or a standalone product still (use orchestor-product-photoshoot).
version: 1.0.0
license: MIT
metadata:
  version: 1.0.0
argument-hint: "<campaign brief or product> [product photo] [placements]"
allowed-tools: Bash
---

# Orchestor Ad creative variations

Deliver placement-ready static stills and a matrix of controlled comparisons. Use the real product photo as a reference when supplied. Preserve product shape, color and authentic packaging. Use claims supported by the brief and obtain consent before using a real person's likeness. Keep new headlines, calls to action and exact brand marks in separate copy or supplied overlay assets.

## Quick reference

| User wants | Command or output | Note |
| --- | --- | --- |
| Compare angles, visual concepts or placements | Variant matrix | Name a baseline and change one variable per comparison. |
| Choose an image model | `orc image models get <model> --json` | Verify reference support, aspect ratio, resolution and price. |
| Produce a still | `orc image generate` | Use `--image-urls` for a product photo and `--aspect-ratio` for the placement. |
| Recover a submitted still | `orc jobs status <id>`, then `orc jobs result <id>` | Use the original ID. |

## Workflow

1. **Setup.** If the user reports HTTP `402` for this job, report the credit issue and any verified work, then end the run. Wait for restored credits before planning another paid request. Read [setup](references/core-setup.md) and use the CLI or corresponding MCP tools in the selected workspace. For a general image or standalone product still, hand off to the core skill named in the description and end this workflow. **Gate** — The workspace and tool route are available.
2. **Intake.** Use the user's language for the plan and delivery. Read the brief, prior ads and attachments before asking. Identify the product, goal, audience, approved claims, language and destinations. Ask only unresolved questions in one batch of up to four, with two to four options and one recommendation each. For unattended runs use recommended settings and state assumptions. If both product and campaign details are missing, ask just two questions. For the product, offer an attached photo (recommended), a direct image URL, or a description for concept planning. For the campaign, offer the existing brief (recommended) or a short note with the goal and audience. End at intake when required inputs are missing. Write the matrix and generation commands once the required facts are available. **Gate** — The product and test objective are established, and each proposed claim has a source.
3. **Plan.** Write the matrix and copy in the reply or a file before spending. Give each row an ID, comparator, changed variable, angle, visual, platform/placement, ratio, target dimensions, file name and copy ID. Hold audience, CTA and other test inputs fixed. For an angle-only test, vary the approved headline with the same still. For a visual-only test, keep angle and copy fixed. Use one prompt template and substitute only the field being tested so the controls match across requests. For a format-only comparison, keep the creative and copy fixed and adapt framing. Cover square `1:1`, portrait `4:5` and vertical `9:16` if the brief leaves placements open. Verify each named placement accepts stills and check its current specs. **Gate** — Every test row differs from its named comparator on one variable. Count the baseline within the requested total. With two requested stills, write two rows and use the first as the baseline. Count reused stills and paid jobs separately.
4. **Cost gate.** Check `orc image models get <model> --json` and quote the whole job with `orc estimate <model> --input '<json>' --json` or the catalog rate. Include the model ID and exact request fields in the estimate JSON, including the planned reference URLs. Itemize new stills, paid placement adaptations and any authorized repair allowance. Count reused stills and local exports at zero Orchestor credits. Give the per-step job count, rate, subtotals, total and time if known. Use [cost](references/core-cost.md). **Gate** — Obtain approval once for the quoted scope unless the user already authorized it or a stated budget covers it. Unattended runs need a stated budget.
5. **Produce.** Render the baseline first with `orc image generate`, `--wait` and a distinct `--idempotency-key` for each paid row. Pass the original product photo via `--image-urls`. For multiple references, pass one comma-separated value. Open the baseline before submitting variations. Build each variant from the same approved reference or baseline to avoid drift. Use a local crop or padding for a placement if it preserves the composition and safe areas. Save row-to-job mappings. Use the same job ID and key for recovery. **Gate** — Each submitted row has a tracked job or a recorded failure.
6. **Judge.** Open each still and compare it side by side with its comparator and the source. Record PASS/FAIL for the [QA rows](references/qa-rubric.md). **Gate** — Product identity, one-variable comparison, placement and copy checks are recorded.
7. **Fix.** Name the failed check and make one targeted change per round. Start with copy or a local crop when either resolves the defect. Check remaining authorization before each paid repair and re-quote changes outside the approved scope. Ask before retrying a failed paid job with a different model. Stop after three rounds. **Gate** — Required checks pass or the row is marked with its gap.
8. **Assemble.** Export clean stills at the verified placement sizes and link separate copy by ID. Verify file size, format, crop and any text safe area on a placement preview. **Gate** — File names, copy and links match the matrix.
9. **Deliver.** Return the checked stills, matrix and copy in the user's language. **Gate** — Each delivered file maps to its source job and the total includes any paid repairs.

## Placement and naming

Use `<campaign>_<platform>_<placement>_<ratio>_<variant-id>_r<nn>.<ext>`, with `1x1`, `4x5` or `9x16` in the ratio slot. Keep the ID stable across repairs. For copy-only variants, point multiple rows to the same image and provide distinct copy IDs. See the [workflow](references/workflow.md) for a sample matrix and export sizes.

Preview with the selected workspace. Replace the sample reference and key with the approved inputs when submitting.

```bash
orc image generate --model gpt-image-2.6 --image-urls https://example.com/mug.png --prompt 'Show the same mug centered on a stone counter, soft side light, preserve its form and identity, leave the upper left clear for a headline, add no lettering' --aspect-ratio 4:5 --resolution 2K --num-images 1 --idempotency-key ad-mug-a01 --wait --json --dry-run
```

## Deliver

Link the matrix and headline sheet, with copy ID, exact headline, CTA, language and overlay position. Include the filenames, ratios, asset count, credits spent versus quoted, and the next single-variable test to try. Keep model IDs, job IDs and flags as written. Label fallback cost estimates. For each asset, use this block without raw JSON.

```text
**<still filename> × 1** — <url>
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>
```

For a reused export, cite the source job and zero incremental cost. Keep blocked rows in the matrix with their status.

## Errors

| Failure | Action |
| --- | --- |
| Offer or product claim lacks evidence | Use a supported angle or ask for the source before including the claim. |
| Still format rejected or covered by platform UI | Verify the placement and adapt the crop or layout. Ask before changing the requested format. |
| Product or label drift | Return to the original reference or composite approved source pixels and check the result. |
| Wait times out or HTTP `402` occurs | On timeout, check the original job. On `402`, stop paid work and report the credit issue and any completed rows. |

Read [errors](references/core-errors.md) for other failures.

## Common mistakes

- Changing angle and background in the same comparison.
- Counting three placement exports as three different concepts.
- Putting a headline or an unverified claim into image generation.
- Cropping the product or planned overlay under placement controls.

## References

- Read before selecting the CLI or MCP route. [Setup](references/core-setup.md)
- Read before polling or recovering a job. [Jobs](references/core-jobs.md)
- Read before quoting or spending credits. [Cost](references/core-cost.md)
- Read before attaching or uploading a product reference. [Media inputs](references/core-media-inputs.md)
- Read before handling a shared failure. [Errors](references/core-errors.md)
- Read before writing the matrix, prompts or export names. [Workflow](references/workflow.md)
- Read before comparing rendered stills. [QA rubric](references/qa-rubric.md)
