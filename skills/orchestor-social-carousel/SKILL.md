---
name: orchestor-social-carousel
description: >-
  Turn a topic or product into a 5–10 slide social carousel with consistent artwork and a matching copy deck.
  Use when: "Instagram carousel", "LinkedIn carousel", "swipe-through social post", "product benefits slides", "educational slide series", "Instagram 用のカルーセル", "スライドごとの画像と原稿".
  Chain with: orchestor-generate (create an approved visual reference), orchestor-product-photoshoot (prepare source product shots).
  NOT for: a captioned vertical video (use orchestor-social-vertical-video) or unrelated asset rows (use orchestor-batch-generate).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<topic or product brief> [Instagram or LinkedIn] [5–10 slides] [ratio] [budget]"
allowed-tools: Bash
---

# Orchestor social carousel

Build a 5–10 slide Instagram or LinkedIn carousel with a hook, a useful sequence, and one final CTA. Keep the slide art consistent and leave intentional space for text. Supply exact overlay copy in a separate deck, keyed to the slide files. Keep product visuals and claims grounded in the supplied material.

## Quick reference

| Need | Command or route | Decision |
| --- | --- | --- |
| Story and copy | Ordered slide plan | Use slide 01 for the hook, middle slides for value, and the last for the CTA. |
| Model and quote | `orc image models get MODEL --json` | Check ratio, edit support, and price for the exact settings. |
| Style anchor | `orc image generate` | Establish one approved look on the first slide. Include the product photo if the product appears. |
| Remaining slides | `orc image generate --image-urls` | Reuse the approved anchor and include the original product on slides depicting it. |
| Final package | Numbered image files and copy deck | Use a single `4:5` or `1:1` canvas and keep slide IDs aligned. |

## Workflow

For a video or unrelated batch, hand off to the matching skill before planning any commands. If the topic or product is missing, ask for it and end the current run at intake.

On HTTP 402, finish the current run with a partial delivery. Read the ledger, recover any already accepted jobs as access permits, then return each passing link and its recorded charge in order. List the slide rejected with 402 and all remaining slide IDs. Leave previews and retry commands for a new run after workspace credits are restored.

1. **Setup.** Read [setup](references/core-setup.md) and choose the CLI or matching MCP tools. Check the [media guide](references/core-media-inputs.md) for supplied product and brand assets. **Gate** — Workspace and source material are accessible.
2. **Intake.** Read the topic, brief, and source assets first. Confirm audience, desired action, and the claims the source supports. Ask only open questions in one batch of up to four, with 2–4 choices and a recommendation each. When unattended, record defaults and stop at a missing topic or any required source that prevents a faithful deck. **Gate** — A clear topic or product and a message supported by the brief are available.
3. **Plan.** Write a numbered 5–10 slide plan before spending. For every numbered slide, write the actual overlay wording in the plan, with a headline and any short body or CTA. Include the role, visual idea, source assets, and overlay zone in the same row. Use supported copy when the brief leaves wording open. Set a style lock covering palette, rendering medium, lighting, composition, and overlay placement. Use one common ratio. If the brief supplies exactly three distinct points and leaves the count open, plan five slides. **Gate** — The hook sets a promise, each middle slide delivers a distinct point, and the final CTA follows from the content.
4. **Quote the whole job.** Read `data.model.pricing` from `orc image models get MODEL --json`. Itemize slide 01, remaining reference edits, and any paid preparation by count and verified rate. Include slide 01 in the slide count. Quote any extra preview or second format if requested and priced separately. Pause before the first paid stage if a rate is missing. **Gate** — One approval or a covering budget applies to the whole quote. Unattended runs require a covering budget.
5. **Produce.** Follow the [workflow](references/workflow.md). Generate and inspect slide 01 first, then use it as the style anchor for all remaining slides. Repeat the same style lock with a slide-specific subject and overlay zone. Carry the original product photo into any slide that depicts it. Generate one image per slide and leave overlay copy out of the prompt. Save the exact request, distinct idempotency key, and returned job ID for each slide. Use `--wait`, then resume a timed-out job with `orc jobs status` and `orc jobs result` on the saved ID. **Gate** — Each slide has one mapped result or a recorded job status.
6. **Judge.** Open the actual slides at reading size, then view them in order as a contact sheet. Test-fit the real copy in the reserved areas and mark [rubric](references/qa-rubric.md) rows PASS or FAIL. **Gate** — The images work as a set, and each copy entry fits its assigned slide.
7. **Fix.** Keep passing slides and the accepted visual anchor. Name the failed row and first try a local crop, layout, or copy correction that preserves the brief. If a paid repair is needed, check the remaining approval and change one variable for that slide. Stop after three repair rounds. **Gate** — Passing art and copy are paired and remaining gaps are recorded.
8. **Deliver.** Link ordered slide images and the copy deck. **Gate** — IDs, filenames, QA, and charges reconcile to the job ledger.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Topic and audience | Recommended — provide a topic and target reader. Or supply a product brief and original photo, or an approved outline. |
| Platform and ratio | Recommended — Instagram `4:5` for a portrait deck. Or choose LinkedIn `1:1`, or a square Instagram deck if that suits an existing template. |
| Slide count | Recommended — six slides. Or choose five for a short sequence, or 7–10 when the brief supports more distinct points. |
| Visual direction and CTA | Recommended — simple editorial art with one supplied action. Or use brand guidelines and a product CTA, or illustration and a save CTA. |

## CLI preview

Generate the hook artwork with space for its headline. The preview uses the first image as slide 01 and as the style reference for the remaining slides. For the continuation command, see the [workflow](references/workflow.md).

```bash
orc image generate --model gpt-image-2.6 --prompt 'Editorial still life of a travel mug and cleaning brush. Cream and deep blue palette, matte surfaces, soft light from the left, subject low right, plain upper-left area for overlay. Text-free art.' --image-urls https://example.com/mug.png --aspect-ratio 4:5 --resolution 2K --num-images 1 --idempotency-key carousel-example-slide-01 --wait --json --dry-run
```

## Deliver

Link the slide files in order and link or include the copy deck. Use the user's language and preserve IDs and flags. Use the block per generated slide and any separately generated preparation artifact. Use actual charges or label estimates.

**<slide ID and label> × 1** — <url>

- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>

Identify the copy deck as a locally authored asset if it has no model or job ID. Summarize platform, ratio, ordered assets, total credits spent versus quoted, missing slides, and one next test tied to the brief.

## Errors

| Failure | Action |
| --- | --- |
| Brief supports too few distinct points | Ask for source material or use a five-slide structure with a useful example or recap grounded in the source. |
| Anchor drifts on later slides | Reuse the accepted slide 01 reference, preserve the style lock, and revise only the failing slide. |
| Generated text or busy overlay zone | Check whether a local crop or layout change preserves the art. If needed, repair the offending slide with a clearer empty area. |
| HTTP 402 | End the current submission run. Return passing image links, known charges, and the remaining slide IDs from the ledger in order. Resume after workspace credits are restored. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Spending slide 01 on housekeeping or opening with a generic title.
- Asking the image model to render the overlay copy.
- Mixing canvas ratios or swapping to the last generated slide as the style anchor.
- Making claims the brief cannot support or letting images and copy drift out of order.

## References

- Read before choosing the CLI or MCP route. [Setup](references/core-setup.md)
- Read before submitting or recovering a job. [Jobs](references/core-jobs.md)
- Read before quoting or spending. [Cost](references/core-cost.md)
- Read before using product and brand assets. [Media inputs](references/core-media-inputs.md)
- Read before retrying a shared failure. [Errors](references/core-errors.md)
- Read before writing the slide plan or producing the set. [Workflow recipe](references/workflow.md)
- Read before accepting the slides and copy deck. [QA rubric](references/qa-rubric.md)
