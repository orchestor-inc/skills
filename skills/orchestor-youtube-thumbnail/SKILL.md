---
name: orchestor-youtube-thumbnail
description: >-
  Create a YouTube thumbnail with a clear focal point, thumbnail-size checks and an optional vertical cover.
  Use when: "YouTube thumbnail", "video feed thumbnail", "thumbnail concepts", "thumbnail with a face", "vertical cover variant", "YouTube サムネイル", "動画のサムネ案".
  Chain with: orchestor-generate (choose an image model), orchestor-video-timeline (assemble the source video when needed).
  NOT for: a generic widescreen image (use orchestor-generate) or an edit to the video itself (use orchestor-video-edit).
version: 1.0.0
license: MIT
metadata:
  version: 1.0.0
argument-hint: "<video title or topic> [face, product, or frame reference] [cover format]"
allowed-tools: Bash
---

# Orchestor YouTube thumbnail

For a request outside thumbnail production, name the matching core skill and end this workflow before planning any commands. Leave the next plan to the selected skill. Make the video's subject and promise readable at small size. Plan three to five concepts and render the recommended concept by default. Use real product references and consented face photos when supplied. Match the video's actual content and leave room for a three- to five-word overlay. Generate text only when the user accepts that option and exact brand text can be added separately.

## Quick reference

| User wants | Command or output | Note |
| --- | --- | --- |
| Compare approaches | Three to five written concepts | Recommend one and identify the evidence in the video. |
| Wide thumbnail | `orc image generate` with `--aspect-ratio 16:9` | Aim for a 1280 × 720 export or a larger equivalent master. |
| Vertical cover | `orc image generate` with `--aspect-ratio 9:16` | Include on request and check that layout independently. |
| Exact words and logos | Local overlay or separate copy and layout instructions | Keep the clean master. |
| Targeted revision | `orc image generate --image-urls …` | Change one named element from the best accepted image. |

## Workflow

1. **Setup.** If the user reports HTTP `402` for this job, report the credit issue and any verified work, then end the run. Wait for restored credits before planning another paid request. Read [setup](references/core-setup.md) and select the CLI or corresponding MCP tools in the workspace. **Gate** — The route and workspace are available.
2. **Intake.** Read the title, topic, synopsis, video frames, references and any brand guidance. Ask only unresolved questions in one batch of up to four with two to four options and a recommendation each. Use the user's language for the plan and delivery. If both title and topic are missing, ask what the video shows. Face and product photos are optional unless the brief requires a specific identity. Record recommended assumptions when unattended. **Gate** — The concept can be grounded in what the video shows.
3. **Plan.** Show a shortlist of three to five written concepts in the first plan, even when rendering just one or adding a vertical cover. For each include framework, focal subject, evidence, overlay words and placement. Try face + emotion, before/after, a big object, visual contrast or a curiosity gap as the material allows. Recommend one and explain its one-glance read. In a before/after composition, make one state dominant and keep the other visibly smaller or quieter. Plan a clean `16:9` master at 1280 × 720 equivalent or larger and an independent `9:16` reframe only on request. Include the post-render check in the plan. View at about 120 px wide for legibility, contrast and a single focal point. Allow one named change per repair and cap repairs at three. Confirm upload specs if the user needs a ready-to-upload file. **Gate** — Each selected concept has a truthful promise, a focal point and an overlay area. Distinguish written concepts from paid renders.
4. **Cost gate.** Run `orc image models get <model> --json` to check settings and pricing. Quote the whole job using `orc estimate <model> --input '<json>' --json` or the catalog rate. Include the model ID and exact request fields in the estimate JSON, including the planned reference URLs. Itemize wide images, any paid vertical remake and any authorized repair allowance. When the user requests both ratios, quote the vertical render before asking for approval, even if a successful crop may avoid that charge. Count local export and text placement at zero Orchestor credits. Give rates, subtotals, total and time if known. **Gate** — Wait for approval unless already authorized or within the stated budget. Unattended runs need a stated budget. See [cost](references/core-cost.md).
5. **Produce.** Make the selected wide concept first with `orc image generate`, `--wait` and a distinct `--idempotency-key` per paid request. Add supplied face or product photos via `--image-urls` with explicit reference roles. For multiple images, pass one comma-separated value, such as `--image-urls https://example.com/before.png,https://example.com/after.png`. Keep overlay copy out of the generation prompt unless the user accepts rendered text. Use a local vertical crop only if the focal point and text space survive. Record each job ID and recover timeouts from the original job. **Gate** — The wide result is available for inspection before advancing to any paid vertical remake.
6. **Judge.** Open the result at full size and at about 120 px wide. Check subject recognition, text legibility, contrast and a single focal point. Preview proposed overlay copy even if delivering a clean master. Mark each applicable [QA row](references/qa-rubric.md) PASS or FAIL for each ratio. **Gate** — Results and any unverified rows are recorded.
7. **Fix.** Name the visible defect. Change one element per round, such as text position, crop, background tone or expression. Start with a local adjustment. Recheck remaining authorization and quote changes outside the approved scope. Ask before trying a different model after a failed paid job. Stop after three rounds. **Gate** — Required checks pass or the remaining problem is reported.
8. **Assemble.** Add requested exact text through a local overlay, or supply copy and layout instructions. Preserve a clean master where possible. Verify pixel size, encoding, safe areas and mobile readability after export. **Gate** — Each export and its text treatment match the plan.
9. **Deliver.** Link the chosen thumbnail and any requested cover or alternates. **Gate** — Each file is measured and linked to its source job, cost and check results.

## Concept and text choices

Pair a simple composition with the video's actual payoff. Use a consented face if expression tells the story, or make the object large enough to read on its own. Keep the optional three- to five-word overlay short in the user's language. For languages that use different word boundaries, aim for a similarly short phrase. See [workflow](references/workflow.md) for frameworks and prompt slots.

Preview with a direct reference URL when the thumbnail needs an exact subject. Replace the sample URL and job key with the approved inputs for production.

```bash
orc image generate --model gpt-image-2.6 --image-urls https://example.com/tap.png --prompt 'Clean thumbnail photograph of the same tap on the left, one bright water drop, dark uncluttered space on the right for a short title overlay, no added lettering' --aspect-ratio 16:9 --resolution 2K --num-images 1 --idempotency-key thumbnail-tap-wide --wait --json --dry-run
```

## Deliver

Give the selected concept, file links, measured dimensions, aspect ratios, overlay words and status (clean, local overlay or generated text). Summarize asset count, total credits spent versus quoted and the next concept or edit to test. Reply in the user's language, keep IDs and flags as written, and label fallback estimates. Use one block per asset without raw JSON.

```text
**<thumbnail or cover> × 1** — <url>
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>
```

For local exports, cite the source job and zero incremental cost. If export tools are unavailable, link the checked master with its measured size and export status.

## Errors

| Failure | Action |
| --- | --- |
| Concept implies a result absent from the video | Use a promise the video actually delivers. |
| Face reference unavailable or consent unconfirmed | Use an object-led concept, or ask for a consented reference if the likeness is required. |
| Rendered type is wrong at full size or unclear at mobile size | Correct exact words with a local overlay on a clean image. Record a gap if this cannot be verified. |
| Wait times out or HTTP `402` occurs | On timeout, check the original job. On `402`, stop paid work and report the credit issue. |

Read [errors](references/core-errors.md) for other failures.

## Common mistakes

- Rendering every written concept when the user requested one thumbnail.
- Crowding the frame with faces, arrows or type that compete with the main subject.
- Treating the large preview as a mobile legibility check.
- Reusing a center crop for a vertical cover without opening the result.

## References

- Read before selecting the CLI or MCP route. [Setup](references/core-setup.md)
- Read before polling or recovering a job. [Jobs](references/core-jobs.md)
- Read before quoting or spending credits. [Cost](references/core-cost.md)
- Read before attaching a face, product or video frame. [Media inputs](references/core-media-inputs.md)
- Read before handling a shared failure. [Errors](references/core-errors.md)
- Read before selecting frameworks or preparing prompts and exports. [Workflow](references/workflow.md)
- Read before inspecting the thumbnail or cover. [QA rubric](references/qa-rubric.md)
