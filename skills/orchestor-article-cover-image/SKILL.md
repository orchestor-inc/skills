---
name: orchestor-article-cover-image
description: >-
  Turn an article title or summary into three visual concepts and export a coordinated article cover, Open Graph preview, and square image.
  Use when: "article cover image", "blog hero art", "essay header image", "Open Graph cover", "newsletter article cover", "記事のアイキャッチ画像", "OG 画像と正方形の表紙".
  Chain with: orchestor-generate (make extra reference art), orchestor-product-photoshoot (prepare product photos used in the cover).
  NOT for: a video thumbnail (use orchestor-youtube-thumbnail) or a single image unrelated to an article (use orchestor-generate).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<article title, summary or draft> [visual direction] [dimensions] [budget]"
allowed-tools: Bash
---

# Orchestor article cover image

Design a cover from the article's title, summary, or draft. Propose three visual treatments and use the selected one across a 16:9 cover, an approximately 1.91:1 Open Graph image, and a square crop. Keep the subject recognizable at thumbnail size. Default to text-free generated art. Add exact title text as a separate overlay when requested and use generated lettering only with explicit acceptance.

## Quick reference

| Need | Command or route | Decision |
| --- | --- | --- |
| Concept selection | Written metaphor, literal, and abstract options | Tie each to the article's central idea and recommend one. |
| Model and quote | `orc image models get MODEL --json` | Price the master and any planned reference edits at their actual settings. |
| Cover master | `orc image generate` | Use a centered focal subject and crop room. Attach any source product photo with `--image-urls`. |
| Export set | Local image editor | Crop then resize to 1600 × 900, 1200 × 628, and 1080 × 1080 by default. |
| Accessibility | Alt text from final exports | Describe the visible subject and relevant action for each version. |

## Workflow

For a video thumbnail or unrelated image, hand off to the matching skill before planning any commands. If the article topic is missing, ask for the title, summary, or draft and end the current run at intake.

When a required catalog rate is unavailable, return the concept plan and the unpriced jobs. End the run at the cost gate and defer request previews and submissions until pricing can be verified.

1. **Setup.** Read [setup](references/core-setup.md) and choose CLI or matching MCP tools. Check the [media guide](references/core-media-inputs.md) for authorized source imagery. **Gate** — Workspace and source material are accessible.
2. **Intake.** Read the article title, summary or draft, and any imagery or cover requirements first. Identify the central idea, audience, tone, and factual boundaries. Ask only open questions in one batch of up to four, with 2–4 choices and a recommendation each. When unattended, record defaults and stop if the article topic is missing or too ambiguous to ground a cover. **Gate** — The article's subject and intended placements are known.
3. **Plan.** Write three distinct concepts: a metaphor tied to the thesis, a literal depiction of the subject, and an abstract treatment. Record each focal subject, tone, and crop risks. Recommend one concept and describe the chosen or proposed master, center-safe composition, sizes, text treatment, and alt-text language. Use the article or request's language unless the brief specifies another. Use the recommendation when unattended and record the assumption. **Gate** — The concept relates to the article and has a viable plan for all requested crops.
4. **Quote the whole job.** Read `data.model.pricing` from `orc image models get MODEL --json`. Quote the master and any separate concept renders, adaptations, or paid preparation. List local crops and overlays as non-billable by Orchestor. If a required rate is missing, hold production. **Gate** — One approval or a covering budget applies to the planned set. Unattended runs require a covering budget.
5. **Produce.** Follow the [workflow](references/workflow.md). Submit the selected master once using a saved request and unique idempotency key. Use `--wait`, retain the job ID, and recover delays with `orc jobs status` and `orc jobs result` on that ID. Inspect the master before cropping or sending any separately quoted adaptation. **Gate** — The chosen art is readable and available at a size suitable for the export plan.
6. **Judge and export.** Crop then resize without stretching. Open all exports at full size and at preview width. Mark [rubric](references/qa-rubric.md) rows PASS or FAIL for relevance, crop, contrast, text treatment, and exact dimensions. Write concise alt text in the planned language based on what each export actually shows. **Gate** — Each image passes the thumbnail check and has accurate alt text.
7. **Fix.** Name the failed row. Adjust framing or a local title overlay first. If a paid edit is needed, check the remaining approval and change one variable, such as camera distance. Keep passing exports and stop after three repair rounds. **Gate** — Required placements pass or their gaps are recorded.
8. **Deliver.** Link each image with dimensions and alt text. **Gate** — Each export is traced to its source job and billed once in the job summary.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Source | Recommended — share the title and a short summary. Or attach the draft or give the title alone if it clearly establishes the subject. |
| Art direction | Recommended — pick the treatment that best expresses the thesis. Offer metaphor, literal, and abstract concepts with concrete subjects. |
| Text | Recommended — text-free art. Or overlay an exact, supplied title locally, or permit generated lettering and approve it against the exact wording. |
| Sizes | Recommended — 1600 × 900, 1200 × 628, and 1080 × 1080. Or supply the publisher's exact pixel sizes or name a subset. |

## CLI preview

Keep the main subject inside the area that will survive a square center crop. Use a suitable source resolution for the largest crop and inspect the returned pixel dimensions.

```bash
orc image generate --model gpt-image-2.6 --prompt 'Editorial cover about tree shade cooling a city street. One mature tree and its crisp canopy shadow as the centered focal subject, sidewalks as expendable framing, strong contrast at small size. No lettering.' --aspect-ratio 16:9 --resolution 2K --num-images 1 --idempotency-key article-cover-example-master --wait --json --dry-run
```

## Deliver

Reply in the user's language and keep IDs and flags as written. Use the block for every file. For a local crop, cite its source model and job with zero additional Orchestor credits. Use actual charges or label estimates.

**<placement and pixel dimensions> × 1** — <url>

- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>
- Alt text: <short description of this export>

Summarize the chosen concept, export set, total credits spent versus quoted, and one next test tied to the intended publishing placement. Count shared source jobs only once.

## Errors

| Failure | Action |
| --- | --- |
| Title or brief leaves the subject uncertain | Ask for a summary or draft before choosing specific imagery. |
| Square crop cuts the subject | Reposition the crop first. If it still fails, quote a square adaptation using the approved master. |
| Preview gets muddy or too busy | Reduce secondary detail or strengthen the silhouette while keeping the chosen concept. |
| Lettering is wrong | Correct it in a local overlay using approved copy and recheck each crop. |
| HTTP 402 | Stop paid work and preserve the plan, completed exports, and original job IDs. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Presenting three color variations of the same visual idea.
- Setting the focal subject at the edge of a wide master.
- Passing an unverified Open Graph ratio to the model instead of exporting exact pixels.
- Writing alt text from the prompt without inspecting the exported crop.

## References

- Read before choosing the CLI or MCP route. [Setup](references/core-setup.md)
- Read before submitting or recovering a job. [Jobs](references/core-jobs.md)
- Read before quoting or spending. [Cost](references/core-cost.md)
- Read before using source imagery. [Media inputs](references/core-media-inputs.md)
- Read before retrying a shared failure. [Errors](references/core-errors.md)
- Read before concept selection, rendering, and cropping. [Workflow recipe](references/workflow.md)
- Read before accepting the exports and alt text. [QA rubric](references/qa-rubric.md)
