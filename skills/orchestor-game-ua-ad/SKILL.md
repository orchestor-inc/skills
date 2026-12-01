---
name: orchestor-game-ua-ad
description: >-
  Turn a game store page, screenshots, and captures into short user acquisition videos with gameplay evidence, captions, and an end card.
  Use when: "game UA ad", "mobile game install creative", "fail and win gameplay ad", "power-up payoff video ad", "puzzle tease ad", "ゲームのインストール広告", "実際のプレイ映像からゲーム広告".
  Chain with: orchestor-video-timeline (assemble verified shots), orchestor-captions (caption the locked cut), orchestor-ad-resize-pack (additional placements).
  NOT for: standalone game artwork (use orchestor-generate) or new openings for an already approved ad (use orchestor-video-ad-hooks).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<store page or build details> <screenshots and gameplay clips> [mechanics, CTA, ratios, budget]"
allowed-tools: Bash
---

# Orchestor game UA ad

Make short 9:16 and 1:1 install ads around a verifiable gameplay action. Ground each playable shot in real captures or screenshots from the game build. Keep the HUD, control sequence, mechanics, and outcomes faithful. Keep promotional graphics distinct from the game screen and use the actual title, approved logo and store destination.

## Quick reference

| Need | Route | Decision |
| --- | --- | --- |
| Hooks | Source-backed concepts and a timed shot list | Choose fail/recovery, power fantasy, or puzzle tease from recorded evidence. |
| Gameplay shots | Trim real clips and hold authenticated screenshots | Use contain framing when essential HUD or action touches the edges. |
| Video assembly | `orc timeline plan` and `orc timeline render` | Quote and render each distinct cut and ratio. |
| Captions and end card | Deterministic overlays and reviewed SRT | Place text outside game controls and compose exact title and CTA in editing. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md) and [media inputs](references/core-media-inputs.md). Select the workspace and check editing and playback tools. **Gate** — Store material and original captures are available and can be viewed.
2. **Intake.** Read the store page, approved claims, screenshots, gameplay clips, build or mode, and brand assets. Identify the event or legal input that can be shown. Ask only unresolved questions in one batch of at most four. Record defaults when unattended. **Gate** — Every required demo has a verified source and the game title, destination, and rights are clear. Ask for genuine capture when an essential mechanic is missing.
3. **Plan.** Write concepts tied to the observed evidence. Give each a hook by second 3, a demonstration, an observed result, and an end card. Map each beat to source filename and time range or screenshot, verified mechanic, caption, sound, and safe area. Default to two evidence-backed 15 s concepts if available, each in 9:16 and 1:1. **Gate** — Each cut and claim can be checked against the same game and build.
4. **Quote the whole job.** Run `orc timeline plan` for every distinct output program, without the preview flag to obtain `estimated_credits` or `estimated_usd` for the render line. The dry-run output does not include pricing. Add paid trim, extraction, or requested burn-in if used. Read the catalog rate for any model-backed stage. Use original captures and local overlays when they satisfy the brief. **Gate** — All paid lines are priced and the total fits the budget or approval, including when unattended. Pause if a required estimate or rate is unavailable.
5. **Produce and assemble.** Follow the [recipe](references/workflow.md). Cut genuine footage in source order where cause and effect matters. Prepare the end card from approved brand assets and exact CTA. Keep source timing for matching game audio when included. Recheck the exact timeline using saved assets and render once per output after approval. Track every returned job ID. Time captions to the locked cut and export once per aspect ratio. **Gate** — The render preserves the observed action and fits the planned runtime.
6. **Judge.** Open both ratios and apply the [rubric](references/qa-rubric.md). Play through muted and with sound. Compare each playable shot and caption against the original evidence, including the hook, HUD, and outcome. Verify the rendered end card's exact game title, logo, CTA, store destination, legibility, and hold time in each ratio. **Gate** — Every delivered variant passes truthfulness, readability, timing, and spec checks independently.
7. **Fix.** Name the failed row. Start with a caption move, contained framing, or a verified replacement select. Preserve passing cuts, change one variable per round, and stop after three rounds. Requote changes outside approval. **Gate** — Remaining gaps identify the concept and affected ratio.
8. **Deliver.** Link final MP4s, caption files, and the source-to-cut manifest. **Gate** — Each variant and charge reconciles to the plan and source proof.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Playable material | Recommended — supply direct captures of the actual mechanic and outcome. Or supply verified screenshots for a still-led cut with no implied motion or control. |
| Hook | Recommended — use the strongest recorded action. Or select fail/recovery, power payoff, or puzzle tease if the clip supports it. |
| Duration and formats | Recommended — 15 s in 9:16 and 1:1. Or specify a 6 s or 20 s cut and exact placements. |
| Close | Recommended — use the approved logo and install CTA for the actual store page. Or supply a preregistration or wishlist CTA the listing supports. |

## CLI preview

Save the [example program](references/game-timeline.json) into the working folder as `game-timeline.json`. Use actual saved capture and card URLs. The commands below preview the bundled example from the skill folder. Point them at the working copy for production. Change output dimensions for the square cut and check HUD and caption placement again.

```bash
orc timeline plan --stdin --json --dry-run < references/game-timeline.json
orc timeline render --stdin --json --dry-run < references/game-timeline.json
```

## Deliver

Use the user's language. Link the variants, sidecar captions, and source-to-cut manifest. Repeat for each finished cut.

**<concept and ratio MP4> × 1** — <url>

- Model: <operation or model ID> · Cost: <credits> credits · Job: <job ID or none>
- Checks: <rubric rows passed>
- Known gaps: <or none>

Summarize variants by angle and ratio, runtime, destination, source build, total spent versus quoted, and one next hook test supported by the capture library.

## Errors

| Failure | Action |
| --- | --- |
| Source lacks footage of a mechanic | Request genuine capture or propose a clearly still-led concept backed by the screenshots. |
| Cut implies a false cause, move, or reward | Restore the recorded sequence or use a truthful alternate. |
| HUD becomes unreadable in one format | Recompose with contain, move ad captions, and recheck every relevant frame. |
| Estimate or render is unavailable | Preserve the approved source map and passing assets. Recover any submitted job before considering a different route. |
| HTTP 402 | Stop paid work and report the affected variant and retained job IDs. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Extending a screenshot into invented gameplay or generating new HUD elements.
- Splicing an unrelated victory immediately after a failed attempt as if it were a recovery.
- Letting platform buttons or captions cover the legal move, score, or controls.
- Reusing the same card crop and cue placement for square and portrait.

## References

- Read before selecting a connection. [Setup](references/core-setup.md)
- Read before submission or recovery. [Jobs](references/core-jobs.md)
- Read before quoting renders and optional stages. [Cost](references/core-cost.md)
- Read before preparing source captures. [Media inputs](references/core-media-inputs.md)
- Read before retrying a shared failure. [Errors](references/core-errors.md)
- Read before developing a concept, assembling, or exporting. [Workflow](references/workflow.md)
- Read before accepting a variant. [QA rubric](references/qa-rubric.md)
