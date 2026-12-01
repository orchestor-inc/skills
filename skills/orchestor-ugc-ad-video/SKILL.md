---
name: orchestor-ugc-ad-video
description: >-
  Turn a product photo and brief into a 15–30 second vertical creator ad with a product demo, voiceover, and captions.
  Use when: "UGC ad video", "creator-style product ad", "phone-shot product demo ad", "vertical unboxing ad", "talking creator product ad", "商品写真から UGC 広告", "開封シーン入りの縦型広告".
  Chain with: orchestor-generate (product inserts), orchestor-text-to-speech (narration), orchestor-video-timeline (assembly).
  NOT for: a single animated product shot (use orchestor-generate), multiple tests of one opening (use orchestor-video-ad-hooks), or dubbing a finished ad (use orchestor-video-dubbing).
version: 1.0.0
license: MIT
metadata:
  version: 1.0.0
argument-hint: "<product photo> <brief> [duration] [creator or portrait] [budget]"
allowed-tools: Bash
---

# Orchestor UGC ad video

Make a 9:16 creator ad from a product photo and brief. Keep the product's shape, color, packaging, and visible markings faithful to the photo. Use supplied or approved claims and copy. Obtain consent for any real person's face or voice and keep staged performances clear of invented testimonials. Add exact wording in editing.

## Quick reference

| Need | Command or model | Decision |
| --- | --- | --- |
| Creator and product stills | `orc image generate` with `--image-urls` for product shots | Reuse a supplied portrait or approved still when it fits. |
| Speech | `orc tts generate` | Match the language and measure the recording. |
| Talking presenter | `orc video generate --model kling-avatar-2.0` or `orc veed fabric` | Use one portrait and the measured speech track. |
| Product B-roll | `orc video generate` with `--image-url` | Start from an inspected product still. |
| Vertical MP4 and captions | `orc timeline plan`, `orc timeline render`, then `orc video generate --model veed-subtitles` | Use approved SRT on the rendered cut. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md) and choose the CLI or exposed MCP tools in the selected workspace. Follow the media guide for local files. **Gate** — Workspace and source files are accessible.
2. **Intake.** Read the brief, photo, supplied copy, and prior decisions. Confirm the product, audience, supported claim, CTA, language, duration, and creator material. Ask only open questions in one batch of up to four, using the options below. For unattended work, record recommended defaults and pause if a required photo, fact, or consent is missing. **Gate** — A readable product photo and enough evidence for the chosen demo are available.
3. **Plan.** Write a one-line angle and a timed 15–30 s script and shot plan in the reply or a file. Use the opening 0–3 s for the hook, then context, product reveal, demonstration, payoff, and CTA. Map each beat to an approved line, visual source, and caption cue. Pick creator stills with narration or a talking avatar with product inserts. **Gate** — Copy, shots, and CTA follow the brief and use only supported claims.
4. **Quote the whole job.** Check the chosen image, video, TTS, avatar, and caption operation schemas and pricing. Itemize stills, speech, B-roll, selected avatar route, timeline render, captions, and any other paid preparation. Use `orc estimate` or the current catalog and operation rates. Before any paid production, include a separate timeline render line from `orc timeline plan --stdin --json` using the planned timing and representative source URLs. Include a separate captions line from `orc video models get veed-subtitles --json` and the applicable operation rate or estimate. Use the 60-second billing minimum for the paid caption route. If a required rate is missing, identify the unpriced line and pause before any upstream spend. Bound duration-priced jobs and recheck against measured media. **Gate** — A verified total fits existing approval or the stated budget, or the user approves the quote once. An unattended run needs a covering budget.
5. **Produce and inspect.** Follow the [recipe](references/workflow.md). Reuse the product photo directly where it fits. Inspect any generated keyframes before animating them. Generate and measure the TTS before the avatar job. Start product inserts with `--image-url` and disable generated audio. Record each job ID and use unique idempotency keys where supported. Use `--wait` where available, then recover a timeout through `orc jobs status` and `orc jobs result` on the original ID. **Gate** — The stills, speech, and clips pass their [rubric rows](references/qa-rubric.md).
6. **Assemble.** Lay out the 9:16 cut with the voice track as the audio axis and with B-roll placed over the relevant words. Replan the exact timeline with inspected media, render that body once, then apply the timed SRT. Open and play the final captioned MP4. **Gate** — The full cut passes the applicable rubric rows, including hook, captions, lip sync where applicable, and CTA.
7. **Fix.** Name the failed row. Start with a cut, cue timing, or deterministic overlay correction. If a paid repair is required, check price and remaining approval, change one variable, and reuse passing assets. Stop after three repair rounds. **Gate** — Required checks pass or the remaining gap is recorded.
8. **Deliver.** Return the verified URL, settings, and job ledger. **Gate** — Match each artifact and charge to its job and identify any unfinished stage.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Product input and message | Recommended: attach a clear product photo and one demonstrable feature. Or share a direct image URL and approved brief. |
| Angle and CTA | Recommended: a quick demo ending in an approved action. Other angles are unboxing, problem-to-demo, and a documented comparison. |
| Creator | Recommended: synthetic creator stills with a catalog voice. Other options are an approved synthetic avatar or a real portrait and voice with consent. |
| Length and language | Recommended: 15 s in the brief's language. Offer 20 s or 30 s when the demonstration needs more time. Keep the target cut 9:16. |

## CLI syntax

If the product photo or another required input is missing, ask for it and end the current plan at intake. If only optional preferences are open and defaults satisfy the brief, record the defaults and prepare the whole-job quote.

Route matching exclusions to the named skill at intake. Replace the sample values with approved inputs. Use one valid shell command per line when listing commands. Put instructions in prose and use the user’s language for the plan. Preview writes with `--dry-run` until approved.

- `orc image models get gpt-image-2.6 --json` and `orc video models get seedance-2.5 --json`.
- `orc estimate seedance-2.5 --input '{"model":"seedance-2.5","prompt":"Slow push","image_url":"https://storage.googleapis.com/example-creative-media/pj-files/product.png","duration_seconds":5}' --json --dry-run` takes one model ID and inline JSON with API field names, including `model`, `image_url`, and `duration_seconds`.
- `orc tts generate --model qwen-audio-3.0-tts --transcript "Approved line" --voice '{"id":"voice-id"}' --wait --json` requires a compatible language and voice ID.
- For product motion use `orc video generate --model seedance-2.5 --image-url still-url --prompt "Approved move" --duration-seconds 5 --aspect-ratio 9:16 --generate-audio false --wait --json`.
- Use a stills-only creator with TTS when the request leaves presenter motion open. When a talking avatar is chosen, pass only the portrait and speech URLs to `kling-avatar-2.0` and omit `--duration-seconds`. The dedicated `orc veed fabric` operation uses `--image-url`, `--audio-url`, `--duration-seconds` and `--resolution`. It returns a job ID and has no `--wait` flag.
- `orc video generate --model veed-subtitles --video-url cut-url --duration-seconds 15 --captions '{"style":"simple","srt":"approved SRT"}' --wait --json` uses the actual caption file contents inside the JSON.
- `orc timeline plan --stdin --json < ugc-timeline.json` and `orc timeline render --stdin --json < ugc-timeline.json` take the same JSON program. Timeline commands have no `--wait` or `--idempotency-key`.

Preview the request shape with `--dry-run`. Obtain the actual estimate without the preview switch before asking for approval.

```bash
orc estimate seedance-2.5 --input '{"model":"seedance-2.5","prompt":"Slow push toward the product","image_url":"https://storage.googleapis.com/example-creative-media/pj-files/product.png","duration_seconds":5,"aspect_ratio":"9:16","generate_audio":false}' --json --dry-run
```

## Deliver

Use the user's language. Keep IDs and flags as written. Repeat the block for each delivered asset and list its production jobs in the summary. Use actual charges or label estimates.

**<captioned ad MP4> × 1** — <url>
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>

Summarize the asset list, runtime, aspect ratio, language, selected angle, total credits spent versus quoted, and one next test tied to the brief.

## Errors

| Failure | Action |
| --- | --- |
| Product photo is missing or only shows the wrong side | Ask for an original upload or a direct URL showing the required detail. Revise the storyboard around a visible feature if the user agrees. |
| Selected avatar model is unavailable | Check the other avatar route and its limits. Present the option and revised quote, then end the current run at the approval request. |
| TTS falls outside the approved timing or billing bound | Tighten or re-time the approved script at a natural pace. Requote if the approved cap would change. |
| Caption output hides the product or CTA | Correct SRT timing or placement and check the safe area on the actual export. |
| HTTP 402 | Stop and keep passing assets and job IDs for resumption. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Starting with a long introduction before showing the product or problem.
- Turning a staged demonstration into a personal testimonial.
- Animating a still with a warped lid, label, or other product feature.
- Letting generated audio double the voiceover or adding captions before the cut timing locks.

## References

- Read before choosing the CLI or MCP route. [Setup](references/core-setup.md)
- Read before submitting or recovering a job. [Jobs](references/core-jobs.md)
- Read before quoting or spending. [Cost](references/core-cost.md)
- Read before using a local file or remote URL. [Media inputs](references/core-media-inputs.md)
- Read before retrying after a shared failure. [Errors](references/core-errors.md)
- Read before picking the ad angle or writing the opening. [Angles and hooks](references/angles-hooks.md)
- Read before producing the script, assets, and cut. [Workflow recipe](references/workflow.md)
- Read before selecting keyframes or shipping the export. [QA rubric](references/qa-rubric.md)
