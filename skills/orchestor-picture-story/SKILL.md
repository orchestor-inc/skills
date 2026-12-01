---
name: orchestor-picture-story
description: >-
  Turn a supplied story into ordered illustrated pages with consistent characters and an optional narrated slideshow.
  Use when: "illustrate my picture book", "make a picture story", "turn this bedtime story into pages", "illustrate our brand story", "make a narrated storybook slideshow", "物語を絵本にして", "同じキャラクターで読み聞かせ動画を作って".
  Chain with: orchestor-generate (reference sheet and pages), orchestor-voiceover (page narration), orchestor-video-timeline (slideshow).
  NOT for: one standalone illustration (use orchestor-generate) or animated shots from an existing board (use orchestor-storyboard-to-video).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<story or script> [page count] [visual references] [narration or slideshow] [budget]"
allowed-tools: Bash
---

# Orchestor picture story

Deliver a numbered set of illustrated pages for a children's story or brand story. Preserve the story's sequence, recurring characters, and approved copy. Build and inspect a character reference sheet first, then reuse it across the pages. When requested, pair each page with its own narration and render a slideshow.

## Quick reference

| Need | Command or route | Decision |
| --- | --- | --- |
| Page breakdown | Numbered script and illustration brief | Give each page one visual beat, stable characters, and exact display or spoken text. |
| Character sheet and pages | `orc image models get` and `orc image generate` | Produce the sheet first and use its URL with `--image-urls` on each page where the character appears. |
| Narration per page | `orc tts models get`, `orc tts voices list`, `orc tts generate` | Keep the voice and language consistent. Measure each accepted take. |
| Optional slideshow | `orc timeline plan`, `orc timeline render`, then `orc jobs result` | Match page holds to measured speech, or use a silence axis. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md) and confirm one workspace and CLI or exposed MCP tools. Verify illustration and audio inspection tools. **Gate** — The story, references, and selected route are accessible.
2. **Intake.** Read the story and supplied art or product photos before asking questions. Confirm audience, page count, reading order, output format, and consent for any real face or voice. Ask only unresolved questions in one batch of at most four using the choices below. If unattended, record the defaults. **Gate** — The source story is readable, use of references is authorized, and deliverables are defined.
3. **Plan.** Write page IDs with one scene action, character and prop state, illustration framing, and approved text per page. Lock palette, medium, composition rules, and a character sheet brief. If narration is requested, write a spoken line per page and budget time for pauses. Preserve exact text and logos with a separate typeset layer where required. **Gate** — The page order tells the full story and each recurring character has stable visual traits.
4. **Quote the full job.** Use `orc image models get gpt-image-2.6 --json` for the sheet and reference-conditioned pages. For narration, use `orc tts models get qwen-audio-3.0-tts --json` and price each take with billable characters and minimums. For a slideshow, include the timeline render reserve from `orc timeline plan --stdin --json` with bounded holds and representative media URLs. Sum every paid stage and pause if any rate is unknown. **Gate** — Approval or a stated covering budget covers the total. Unattended runs require a covering budget.
5. **Produce and judge.** Follow the [recipe](references/workflow.md). Inspect the reference sheet before generating pages. Pass its URL plus relevant approved product or style references into each page request. Compare pages side by side. If narrating, generate one take per page with the same voice, inspect pronunciation, and measure it. Save job IDs and use keyed requests and `--wait` where supported. **Gate** — The sheet, pages, and any narration pass applicable [rubric rows](references/qa-rubric.md).
6. **Assemble.** Number the page files in reading order. For video, lock holds to the measured takes and pauses, preflight the exact timeline, and render the same program once. For a silent slideshow, use an explicit silence axis. **Gate** — Pages are ordered and legible, and any slideshow turns pages at the intended speech boundaries.
7. **Fix.** Name the failed row. Correct layout or timing first. For identity drift, repair the affected page from the accepted sheet. Track the quote before a paid repair, change one variable per round, and stop after three rounds. **Gate** — Required checks pass or the remaining gap is recorded.
8. **Deliver.** Return the ordered pages and index, the reusable sheet, and any requested narration or video. **Gate** — Every file opens and matches a page or job entry in the ledger.

## Intake choices

| Open decision | Choices |
| --- | --- |
| Story source | Recommended — attach or paste the full story. Alternatively share an approved outline with ending and key lines. |
| Page count and layout | Recommended — four pages for a short story. Use six or eight if the story needs more beats, or a supplied layout specification. |
| Illustration | Recommended — soft ink and a limited palette. Use supplied art direction or an approved brand palette where available. |
| Outputs | Recommended — numbered pages. Offer pages plus a silent slideshow or pages plus a narrated slideshow. |

## CLI preview

After inspecting the character sheet, use the same saved sheet URL on each relevant page. Keep the fixed traits and change the action. Add exact page text in layout.

```bash
orc image generate --model gpt-image-2.6 --image-urls https://example.com/fox-sheet.png --prompt 'Use the fox on the sheet. The fox opens a garden gate. Orange ears, white tail tip, blue scarf. Soft ink on cream paper, no lettering.' --aspect-ratio 1:1 --num-images 1 --idempotency-key fox-page-01 --wait --json --dry-run
```

For each voice take, use `--transcript` for the spoken line and `--voice '{"id":"VOICE_ID"}'` with a compatible catalog voice. TTS supports `--wait` and `--idempotency-key`. Read `data.model.pricing` for catalog rates. Before approval or generating any assets, run `orc timeline plan --stdin --json` using representative page and audio URLs and bounded holds. Include its `estimated_credits` or `estimated_usd` in the quote total. A dry run previews only the request.

After producing the pages and any voice takes, send the actual JSON to `orc timeline plan --stdin --json` and then the same approved body to `orc timeline render --stdin --json`. Render returns a job ID and takes neither `--wait` nor an idempotency key. Poll it with `orc jobs status JOB_ID --json` and check `orc jobs result JOB_ID --json`.

## Deliver

**<numbered page, sheet, narration, or video> × 1** — <url>

- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>

Repeat per artifact. Write the report in the user's language and keep IDs and flags verbatim. Link an ordered page index with titles or opening text, image URLs, and narration or video ranges if applicable. Summarize page count, ratio, slideshow runtime, selected voice, spent versus quoted credits, and one follow-up edit if useful. Label any estimates.

## Errors

| Failure | Action |
| --- | --- |
| Story or required reference missing | Ask for the specific source. Hold generation. |
| Character drifts between pages | Compare with the accepted sheet and correct the failing page from that sheet. |
| Narration overruns the planned hold | Extend the hold within the approved bounds or revise approved spoken copy and remeasure. |
| Reference model unavailable or HTTP 402 | Keep passing outputs and job IDs. Quote any compatible replacement before submitting it. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Generating all pages before approving the character sheet.
- Relying only on the previous page and letting visual drift accumulate.
- Generating exact typography or changing brand claims during illustration.
- Cutting to the next page while its previous line is still playing.

## References

- Read before connecting. [Setup](references/core-setup.md)
- Read before submitting or resuming. [Jobs](references/core-jobs.md)
- Read before pricing stills, audio, and video. [Cost](references/core-cost.md)
- Read before opening or uploading story media. [Media inputs](references/core-media-inputs.md)
- Read when a service fails. [Errors](references/core-errors.md)
- Read before planning pages or building the slideshow. [Workflow](references/workflow.md)
- Read before accepting illustrations or the export. [QA rubric](references/qa-rubric.md)
