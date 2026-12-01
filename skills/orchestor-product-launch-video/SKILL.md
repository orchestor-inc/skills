---
name: orchestor-product-launch-video
description: >-
  Produce a 30–60 second product launch film and vertical cutdowns with product shots, voiceover, and music.
  Use when: "product launch video", "new product reveal film", "launch announcement with vertical cutdowns", "product feature launch film", "launch film for web and social", "新製品の発表動画", "製品ローンチ動画と縦型版".
  Chain with: orchestor-generate (keyframes and motion), orchestor-text-to-speech (voiceover), orchestor-background-music (score), orchestor-video-timeline (assembly).
  NOT for: a creator-style ad (use orchestor-ugc-ad-video), a landing page loop (use orchestor-landing-hero-video), or assembling supplied clips only (use orchestor-video-timeline).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<product source> <approved launch message> [proof, CTA, duration, vertical cuts, budget]"
allowed-tools: Bash
---

# Orchestor product launch video

Turn a product and launch message into a 30–60 second 16:9 launch film and one or more 9:16 cutdowns. Keep the product faithful to the source. Build the story around a problem, reveal, features, proof, and CTA. Use approved claims and visible evidence. Add exact copy and marks with supplied graphics or deterministic editing.

## Quick reference

| Need | Route | Check |
| --- | --- | --- |
| Product keyframes | `orc image generate --image-urls` | Reference the actual product photo or screenshot for every generated product still. |
| Product motion | `orc video generate --image-url` | Animate inspected keyframes. Keep the demo evidence separate. |
| Voiceover and music | `orc tts generate` and `orc music generate` | Verify language and voice, then measure both tracks. |
| Master and cutdowns | `orc timeline plan`, then `orc timeline render` per edit | Price and render each aspect ratio with its own timing and framing. |

## Workflow

For a request listed under `NOT for`, name the matching skill and end this workflow at the handoff.

1. **Setup.** Read [setup](references/core-setup.md) and choose CLI or the available MCP tools. Check how local media will be made accessible and confirm the editing route for exact title cards. **Gate** — The workspace and required production routes are available.
2. **Intake.** Read the product, approved message, photo or capture, proof, CTA, language, and placement specs. Confirm consent for any real person whose likeness or voice the film will use. Ask about only the unresolved choices, in one batch of up to four questions using the options below. When unattended, record defaults. **Gate** — The product and approved message are known, planned claims have evidence, the CTA is approved, and necessary face or voice rights are clear.
3. **Plan both edits.** Write a timed two-cut script and shot table with time, beat, source, framing, spoken line, on-screen copy, and evidence. For additional cutdowns, make a timing column per version. Show the timed table before the quote. Give the problem, reveal, features, proof, and CTA one row each, in that order. Put the reveal earlier in the vertical cut, cut secondary features, and keep proof for every retained claim. Plan format-specific crops or keyframes and a readable closing card. Give each cut a narration track and a soundtrack entry. Reuse one compatible cue across the edits when it fits. Put an audio check for each export in the plan. Listen for clear narration, music below it, and a clean ending. **Gate** — Every line has a source, every cut fits its slot, and every planned shot has usable material or a named production method.
4. **Quote the full job.** Run `orc image models get gpt-image-2.6 --json`, `orc video models get seedance-2.5 --json`, `orc tts models get qwen-audio-3.0-tts --json`, and `orc music models get lyria-3-pro --json` for the examples. Read `data.model.pricing`. Quote stills per image, motion by all billable image-to-video seconds, each voiceover take by characters and any minimum, music per output, and any other paid preparation. Run `orc timeline plan --stdin --json` separately for the master and each cutdown, using planned timing and representative workspace URLs if needed. Require `valid: true` for each plan and add each render's `estimated_credits` or `estimated_usd` in the workspace billing unit. Report quantities, subtotals, total, and time when known. Use `--dry-run` to preview a request. The preview supplies no price. Pause before any paid work if a required rate is missing. **Gate** — The whole quote fits existing approval or the user approves once. Unattended production requires a stated covering budget.
5. **Produce and inspect.** Make and check a pilot still before animating. Use `orc image generate --model gpt-image-2.6 --prompt PROMPT --image-urls PRODUCT_URL --aspect-ratio RATIO --num-images 1 --wait --idempotency-key KEY --json`. For clips use `orc video generate --model seedance-2.5 --prompt PROMPT --image-url STILL_URL --aspect-ratio RATIO --duration-seconds N --generate-audio false --wait --idempotency-key KEY --json`. Use `orc tts generate` with `--transcript`, `--voice`, and `--language`, and `orc music generate --model lyria-3-pro --prompt PROMPT --idempotency-key KEY --json`. Use the [recipe](references/workflow.md) to measure and fit the audio. Use a distinct key for each supported job. Record each job ID and recover waits from the original job. **Gate** — The product frames, source proof, voice, music, and cards pass the applicable [rubric checks](references/qa-rubric.md).
6. **Assemble and judge.** Replan each cut with measured media. Set `audio.duration_seconds`, contiguous video slots, a soundtrack under speech, and the appropriate output dimensions. Require `valid: true` and resolve warnings. Verify the remaining budget, then run `orc timeline render --stdin --json` once with the exact checked body for each cut. Timeline plan and render take neither a wait flag nor an idempotency key. Save each render ID. Play every export with sound off to check the visuals. Listen to every export for intelligible narration, a low music bed, and a clean ending. **Gate** — Both orientations pass story, framing, proof, exact copy, runtime, and audio checks.
7. **Fix.** Name any failed row. Try a cut point, crop, or mix adjustment before regenerating source assets. Change one variable per round, preserve accepted assets, and stop after three rounds. Replan changed cuts and check the remaining approval before any new charge. Obtain agreement before retrying on another model. **Gate** — Each cut passes or has a named gap.
8. **Deliver.** Return the checked exports and summary. **Gate** — Each ratio and runtime matches its file, and the listed charges reconcile with the job ledger.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Product source and message | Recommended — attach a product photo and one approved launch promise. Or provide an approved product capture and brief. |
| Proof and CTA | Recommended — provide an actual demo and approved next action. Or supply a verified detail, screenshot, or approved evidence and CTA. |
| Edit lengths | Recommended — 30 s master and 15 s vertical cut. Or choose a 45 or 60 s master and specify the cutdowns. |
| Narration | Recommended — a catalog voice in the brief's language. Or provide an authorized voice recording. |

## Cut design

Assemble the 16:9 master at 1920 × 1080 and the 9:16 cutdowns at 1080 × 1920 unless the destination specifies otherwise. Use the same product, message, visual palette, and approved CTA across formats. Reframe individual shots for vertical. Use a vertical keyframe and clip only if the wide source can't safely retain the product, proof, or readable copy. Quote those jobs in advance. Use the actual placement preview to check safe areas.

```bash
orc video generate --model seedance-2.5 --prompt 'Slow push toward the supplied bottle. Preserve the cap, body, and markings. Keep the product in frame and add no text.' --image-url https://storage.googleapis.com/example-creative-media/pj-files/launch-reveal.png --aspect-ratio 16:9 --duration-seconds 5 --generate-audio false --idempotency-key launch-reveal-wide-01 --wait --json --dry-run
```

## Deliver

Use the user's language. Link the checked master and each cutdown. Repeat the block per export. Include links to the timed script and shot plan, with narration and music if requested.

**<launch film or cutdown> × 1** — <url>

- Model: <id or render operation> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>

Summarize each runtime and aspect ratio, launch message, evidence and CTA, source jobs and charges, total spent versus quoted, and any remaining cut or verification step. Mark estimates and incomplete exports explicitly.

## Errors

| Failure | Action |
| --- | --- |
| Product photo, message, or evidence is missing | Ask for the approved input. Remove an unsupported claim from the plan if approved. |
| Keyframe or clip changes the product | Stop dependent animation or editing on that shot. Use the approved source still or fix the failed shot from its reference. |
| Narration overruns or the cue is short | Retiming or an approved shorter line comes first. Use a checked music loop when suitable. Requote a new generation when needed. |
| Invalid or unpriced timeline | Correct the program, confirm the render price for every cut, and hold new paid work until the whole job is priced. |
| HTTP 402 | Stop new paid jobs. Save ready media and render IDs and tell the user to check credits or the workspace plan. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Using a generated product demonstration as proof of a feature.
- Animating several shots before checking the product in their source stills.
- Cropping the master into a vertical export without recutting the reveal and checking the CTA.
- Buying stills before quoting narration, music, and both renders.
- Letting soundtrack or source clip audio compete with voiceover.

## References

- Read before connecting. [Setup](references/core-setup.md)
- Read before submitting or resuming. [Jobs](references/core-jobs.md)
- Read before quoting or spending. [Cost](references/core-cost.md)
- Read before preparing media URLs. [Media inputs](references/core-media-inputs.md)
- Read before retrying. [Errors](references/core-errors.md)
- Read before timing the story, making source media, or rendering. [Workflow](references/workflow.md)
- Read before accepting the master or a cutdown. [QA rubric](references/qa-rubric.md)
