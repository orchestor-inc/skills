---
name: orchestor-campaign-mockup-set
description: >-
  Present an approved campaign key visual in realistic placement mockups and deliver the set with a manifest.
  Use when: "campaign mockup set", "put this key visual on a billboard", "bus shelter ad mockup", "phone screen campaign preview", "packaging and signage mockups", "キービジュアルの展開モックアップ", "看板とスマホの広告モックアップ".
  Chain with: orchestor-generate (reference-led scene edits).
  NOT for: designing a new brand identity (use orchestor-brand-asset-pack), producing listing photos (use orchestor-ecommerce-image-set), or making one unrelated scene (use orchestor-generate).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<approved key visual> <placements> [site photos or dimensions] [budget]"
allowed-tools: Bash
---

# Orchestor campaign mockup set

Show an approved key visual on the requested surfaces. Preserve the supplied artwork, including copy, logo, layout, and colors. Model-generated edits can redraw details. For exact placement, keep the artwork as a separate original layer and place it with a deterministic transform. If fidelity cannot be verified, deliver blank scene plates with a placement guide and state the limitation.

## Quick reference

| Need | Route | Decision |
| --- | --- | --- |
| Check edit support and price | `orc image models get gpt-image-2.6 --json` | Use the rate for the actual edit settings. |
| Make a scene or concept preview | `orc image generate --image-urls` | Pass the key visual and any authorized location photo as ordered references. |
| Keep artwork exact | Blank plate and a local placement transform | Preserve the source layer. Use four corners for a planar surface. |
| Deliver each placement | Mockup or plate, guide, and manifest | Map every requested surface to its files, checks, and status. |

## Workflow

For a request listed under `NOT for`, name the matching skill and end this workflow at the handoff.

1. **Setup.** Read [setup](references/core-setup.md) and choose CLI or the exposed MCP image tools. Inspect local media before sending it. **Gate** — The workspace and authorized source assets are accessible.
2. **Intake.** Read the brief, final artwork, site photos, sizes, and approved variants first. Identify required placements, crop permissions, and the expected use. Ask at most four unresolved questions together, with the options below. When unattended, record recommended defaults and stop for missing final artwork or authorization. **Gate** — The final visual is readable and identified by version, and each placement is understood.
3. **Plan.** Write a matrix with placement ID, source file, artwork area ratio, frame ratio, scene, fit, and required fidelity. Choose a direct reference edit only for an explicitly acceptable concept preview. If the brief still requires exact placement, keep a blank plate in the plan. For exact placement, plan a blank plate plus deterministic placement, or a plate with a guide when compositing or verification is unavailable. Flag formats that need a supplied alternate layout. **Gate** — Each placement has a route and each crop or adaptation has approval.
4. **Quote the set.** Run `orc image models get gpt-image-2.6 --json`. Read `data.model.pricing`, including any applicable image edit rates. Sum planned jobs × outputs × the applicable rate for plates and any approved concept previews. Include any other paid preparation. Mark reused files and available local compositing at zero Orchestor credits. State the total in the workspace billing unit and the time estimate if known. Stop if a required rate is unavailable. **Gate** — The whole quote is approved or already covered. Unattended runs require a stated budget that covers it.
5. **Produce.** Use the [recipe](references/workflow.md). Preview the request with `--dry-run`. After approval, submit one placement first with `orc image generate --model gpt-image-2.6 --prompt PROMPT --image-urls URLS --aspect-ratio RATIO --num-images 1 --idempotency-key KEY --wait --json`. Pass ordered references as one comma-separated `--image-urls` argument. Use a distinct key per intended edit and record its job ID. Inspect the pilot before producing the rest. Resume waits on the original ID. **Gate** — Each generated scene has a believable, usable artwork surface.
6. **Place and judge.** Apply the original art with a checked local transform where available. Inspect full-size details and the planned viewing size. Mark each applicable [rubric row](references/qa-rubric.md) PASS or FAIL. A generated preview remains a concept. If exactness cannot be verified, deliver the blank plate and its guide for that placement. **Gate** — Every exact mockup traces to the original artwork layer, and every fallback is clearly labeled.
7. **Fix.** Start with local alignment, fit, or masking. Change one variable per round and keep accepted placements. If another paid edit is needed, check coverage first. Obtain agreement before retrying on another model. Stop after three rounds and record outstanding gaps. **Gate** — Each requested placement has an accepted output or a recorded reason it is pending.
8. **Deliver.** Package the checked mockups or plates, placement guide, and manifest. **Gate** — Requested placements, outputs, costs, and job IDs reconcile.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Final artwork | Recommended — attach the approved export. Or send a direct image URL or approved variants. |
| Placements | Recommended — supply the exact list and dimensions. Or use a proposed preview set of billboard, bus shelter, and phone. |
| Scene | Recommended — use neutral realistic surroundings. Or supply authorized site photos or device references. |
| Artwork treatment | Recommended — place the original with no crop. Or supply a format-specific export or explicitly allow a concept preview. |

## Placement rules

Track the artwork rectangle separately from the outer image. Set `--aspect-ratio` to a catalog-supported ratio for the outer image. Describe the surface ratio in the prompt. A wide billboard can sit in a 4:3 photograph. A phone screen can sit in a 16:9 photograph. Measure safe areas against the intended destination. Use a flat face for box packaging unless an approved dieline or mapping is available. Preserve all artwork by default, using an approved margin or alternate export when aspect ratios differ.

```bash
orc image generate --model gpt-image-2.6 --prompt 'Use the supplied campaign visual to infer the panel ratio only. Show a street-level bus shelter with an empty flat matte poster panel and all four corners visible. Leave the panel blank.' --image-urls https://storage.googleapis.com/example-creative-media/pj-files/campaign.png --aspect-ratio 4:3 --num-images 1 --idempotency-key mockup-shelter-plate-01 --wait --json --dry-run
```

## Deliver

Use the user's language. Link the set and manifest, and include the placement guide for plate-only entries. Repeat the block for each delivered placement. Attribute a deterministic composite to its source plate job and list its additional local cost separately.

**<placement and artifact> × n** — <url>

- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>

Summarize the requested and delivered placements, verified mockups, concept previews, plate-only entries, and any pending work. Report total spent versus quoted and the next placement or verification action for any gap. Label estimates when actual charges are unavailable.

## Errors

| Failure | Action |
| --- | --- |
| Final artwork missing or illegible | Ask for the approved export or direct URL before generation. |
| Artwork changes in a generated preview | Keep it as a labeled concept only if requested. Use a blank plate with the original artwork or a plate and guide. |
| Surface is curved or corners are hidden | Use an approved mapping or an authorized flat-face alternative. If fidelity is unverified, supply a plate and describe the unresolved mapping. |
| HTTP 402 | Stop new edits. Retain checked files, pending placements, and job IDs. Tell the user to check credits or the workspace plan. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Confusing the surface's artwork ratio with the crop of the whole photograph.
- Trusting model-drawn lettering, logos, or QR codes because they look right in a thumbnail.
- Stretching a single layout to cover every placement.
- Delivering a plate without coordinates, fit constraints, or its matching source artwork.

## References

- Read before connecting. [Setup](references/core-setup.md)
- Read before submitting or resuming. [Jobs](references/core-jobs.md)
- Read before quoting or spending. [Cost](references/core-cost.md)
- Read before using a local file or remote URL. [Media inputs](references/core-media-inputs.md)
- Read before retrying. [Errors](references/core-errors.md)
- Read before selecting scene routes, placing artwork, or writing the manifest. [Workflow](references/workflow.md)
- Read before accepting a placement. [QA rubric](references/qa-rubric.md)
