---
name: orchestor-ad-localization
description: >-
  Adapt an approved ad for target markets with localized overlay copy, voiceover or dubbing, captions, and optional casting or setting stills.
  Use when: "localize an ad", "adapt this campaign for Mexico and Spain", "translate ad copy and voiceover", "make market-specific versions of this ad", "deliver localized ad folders", "広告を市場ごとにローカライズ", "広告の画面文言とナレーションを翻訳".
  Chain with: orchestor-video-dubbing (lip-synced speech), orchestor-voiceover (new narration), orchestor-ad-resize-pack (placement exports).
  NOT for: dubbing only (use orchestor-video-dubbing) or producing new angles from scratch (use orchestor-ad-creative-variations).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<approved ad> <markets and languages> [copy, script, glossary, consent] [budget]"
allowed-tools: Bash
---

# Orchestor ad localization

Produce a folder for each requested locale. Preserve the offer, claim strength, product, brand, and legal meaning. Deliver exact overlay copy as text with placement and timing notes. Use deterministic editing when exact wording must appear in pixels. Keep casting and setting variants optional and obtain consent for any real person's face or voice.

## Quick reference

| Need | Route | Decision |
| --- | --- | --- |
| On-screen copy and script | Locale copy sheet and timed script | Separate visible words, spoken wording, and legal copy. |
| Missing source transcript | `orc stt transcribe` | Use matching source audio and review against playback. |
| Presenter dub | `orc dubbing create --lip-sync true` | Route supported languages and consented footage. Verify the provider's spoken translation. |
| Exact narration | `orc tts generate` | Use the accepted target script and a compatible catalog voice. |
| Market-specific still | `orc image generate` with `--image-urls` | Reference the approved visual. Change only the selected casting or setting. |
| Captions | Reviewed SRT, optionally `veed-subtitles` | Time cues to accepted target audio. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md) and [media inputs](references/core-media-inputs.md). Confirm the workspace and the tools for audition, overlay, mix, captioning, and export. **Gate** — The ad and required routes can be opened and inspected.
2. **Intake.** Read the ad, editable layers, source copy and script, glossary, offer constraints, destination, and prior approvals. Check for separate music and effects stems, and inspect who speaks. Ask only unresolved questions in one batch of up to four. Record recommended defaults when unattended. **Gate** — Source and target locales, requested outputs, locked claims, and necessary permissions are clear.
3. **Plan.** Write a row per locale with language and region, exact copy by time or layer, script, voice route, captions and any optional still. Set a spoken time and character bound per cue. Preserve original packaging, prices and currency unless the user supplies approved local terms. Resolve ambiguity before producing affected audio or visuals. **Gate** — The locale brief preserves meaning and the timed edit covers the requested assets.
4. **Quote all markets together.** Price one source transcript if needed, each selected still, dub or narration take, any required extraction or mix/render, and each paid caption export. Use catalog `data.model.pricing` or verified operation rates. Price `orc dubbing create` by source video second at the Dubbing 1.0 lip-sync rate. Include the 60-second minimum for paid caption burn-in and the catalog minimum per TTS take. Treat editable text, local mixing, and SRT authoring as zero Orchestor credits. **Gate** — Every paid stage is priced and the total fits approved scope or budget. For unattended work require a covering budget. Pause on an unpriced required stage.
5. **Produce translations and media.** Follow the [recipe](references/workflow.md). Verify and reuse one source transcript. Write and time-check localized copy and scripts before recording. Wait for requested language review. Use keyed requests once per stage and locale and retain job IDs. `orc dubbing create` returns a job ID and has no `--wait` flag. Poll with `orc jobs status JOB_ID --json` and fetch with `orc jobs result JOB_ID --json`. Use `--wait` for TTS and image generation. Check any still and target track against the approved source and translation. **Gate** — The spoken audio and any still pass the [rubric](references/qa-rubric.md) before assembly.
6. **Assemble and judge.** Use the clean master and accepted audio. Preserve permitted music and effects without doubling the old dialogue. Align reviewed UTF-8 captions to the actual new audio. Supply overlay text even when a finished cut is requested. Inspect every market export with sound and muted. **Gate** — Copy, meaning, timing, captions, and requested files pass for that locale.
7. **Fix.** Name the defect and correct text reflow, cue timing, or mix first. Change one variable per round and keep passing assets. Recheck approval before any paid repair. Stop after three rounds. **Gate** — Each remaining issue has a market, affected asset, and known gap.
8. **Deliver.** Link the market folders and their manifests. **Gate** — Every requested market and job charge is accounted for.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Markets | Recommended — list country plus audience language for each folder. Or provide exact locale tags such as `es-MX` and `es-ES`. |
| Source | Recommended — supply the editable master, approved glossary and script, and audio stems. Or send a flattened master with confirmed copy and permission to transcribe. |
| Speech | Recommended — use a catalog voice for off-screen narration. Use a consented lip-sync dub for visible speakers, or select captions and copy only. |
| Visual changes | Recommended — preserve source imagery. Or request an authorized casting still, setting still, or both as separate variants. |

## CLI preview

Replace sample sources and keys. A compatible dubbing request takes the source video and a target language. For an exact spoken script, use the narration route below and the workflow's timing checks.

```bash
orc dubbing create --video-url https://example.com/ad-en.mp4 --source-lang en --target-lang ja --lip-sync true --idempotency-key market-ja-dub-01 --json --dry-run
orc tts generate --model qwen-audio-3.0-tts --transcript '使い方をご紹介します。' --voice '{"id":"Ono_Anna"}' --language ja --idempotency-key market-ja-voice-01 --wait --json --dry-run
```

## Deliver

Use the user's language. Link each locale folder and list its overlay copy, script, audio or dubbed cut, captions, and selected stills. Repeat for each asset.

**<locale and deliverable> × 1** — <url>

- Model: <id or editorial> · Cost: <credits> credits · Job: <job ID or none>
- Checks: <rubric rows passed>
- Known gaps: <or none>

Summarize completed and blocked locales, review status, all assets, actual spend versus quoted, and one next test or recovery action. Label translation review and technical playback checks separately.

## Errors

| Failure | Action |
| --- | --- |
| Market, product term, or offer is ambiguous | Ask for the exact locale or approved wording. Keep the affected line or locale pending. |
| Dub changes a claim, term, or number | Withhold the dub. Fix the script or choose a script-controlled route after approval. |
| Voice or dubbing mode is unavailable | Use a supported voice or captions-only with agreement and an updated quote where applicable. |
| Flattened source has baked-in copy that cannot be removed cleanly | Deliver the exact overlay sheet and request a clean master for the finished localized cut. |
| HTTP 402 | Stop paid work and deliver passing market assets with the remaining statuses. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Treating all speakers of one language as a single market.
- Inventing a local price, shipping claim, endorsement, or certification.
- Asking an image model to spell exact headlines or reconstruct a logo.
- Timing target captions from the source script after the speech length changes.

## References

- Read before selecting the CLI or MCP route. [Setup](references/core-setup.md)
- Read before submitting or resuming. [Jobs](references/core-jobs.md)
- Read before quoting all locales. [Cost](references/core-cost.md)
- Read before preparing sources and stems. [Media inputs](references/core-media-inputs.md)
- Read before retrying a shared failure. [Errors](references/core-errors.md)
- Read before scripting, generating, and assembling each locale. [Workflow](references/workflow.md)
- Read before accepting a locale folder. [QA rubric](references/qa-rubric.md)
