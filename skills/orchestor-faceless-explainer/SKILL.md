---
name: orchestor-faceless-explainer
description: >-
  Produce a narrated explainer with scene visuals, captions, and background music.
  Use when: "faceless explainer", "illustrated explainer video", "explain this without a presenter", "narrated mini-documentary", "turn this topic into a video", "顔出しなしの解説動画", "ナレーション付きの図解動画".
  Chain with: orchestor-text-to-speech (speech), orchestor-generate (scene assets), orchestor-video-timeline (assembly), orchestor-video-edit (caption pass).
  NOT for: one visual clip (use orchestor-generate), voiceover only (use orchestor-text-to-speech), or a speaking portrait (use orchestor-talking-avatar).
version: 1.0.1
license: MIT
metadata:
  version: 1.0.1
argument-hint: "<topic or script> [duration, aspect ratio, language, style]"
allowed-tools: Bash
---

# Orchestor faceless explainer

Explain one topic with a continuous narration and one still or clip per scene. Keep the visual style and narrator consistent. Source factual claims, use any supplied product photo as the product reference, and add exact labels or logos during editing.

## Quick reference

| Stage | Route | Check |
| --- | --- | --- |
| Narrate | `orc tts models get`, `orc tts voices list`, `orc tts generate` | Lock one compatible voice and language. |
| Illustrate | `orc image models get`, `orc image generate` | Check the first still and reuse the same style suffix and reference. |
| Add motion where needed | `orc video generate` with an opening image | Verify image-to-video support and scene length. |
| Add a music bed | `orc music generate-default` or supplied music | Use an instrumental track with permission to use it. |
| Assemble | `orc timeline plan`, then `orc timeline render` | Time each scene to the narration and mix music below speech. |
| Caption | `orc video generate` with `veed-subtitles` and reviewed SRT | Caption the rendered cut at its measured duration. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md) and confirm the workspace. Use the exposed MCP tools or the root CLI commands. **Gate** — The route supports each required operation.
2. **Intake.** Read the brief, script, attachments, and existing choices. Ask one batch of at most four unresolved questions with two to four choices and a recommendation each. Use the defaults below when unattended and record them. **Gate** — The topic or source script is present and any face or voice use is authorized.
3. **Plan.** Write a numbered scene table with start, end, narration, word count or read time, on-screen action, source, and still or motion choice. Use roughly 10 seconds per scene. Count the spoken English words and revise each full scene outside 26–30 before proceeding. Scale a shorter final scene. For Japanese or other languages where spaces do not delimit words, time a natural read. Check the selected image and video capabilities, TTS language and voice ID, and any requested aspect ratio. Inspect the wording and style choices in the [workflow](references/workflow.md). **Gate** — The script fits, each scene advances the explanation, and all required routes are available.
4. **Cost gate.** Quote the whole cut. Include TTS per scene with character minimums, all stills including a separate style still if needed, optional animation seconds, music, timeline render by started minute, and the caption pass with its 60-second minimum. Use `data.model.pricing` from the image, video, and TTS catalog lookups. Apply the rates to the billable counts, durations, or characters. Use the dedicated Music 1.0 job rate and `estimated_credits` or `estimated_usd` from a valid `orc timeline plan` for the render reserve. If media is pending, quote with planned durations and recheck actual inputs before each dependent paid call. Write one quote row each for narration, stills, motion, music, render, and captions. Give count × unit rate, subtotal, total credits, and time if known. Include unused or reused stages at zero. When a rate is still unknown, show that row and its billing formula and hold the full job. Wait for approval once unless already authorized. Unattended runs require a stated budget covering the total. Pause if any required rate is unavailable. **Gate** — The complete quote is covered in the workspace billing unit.
5. **Produce.** Generate and measure narration using the locked voice. Generate one still and check its palette, line weight, and composition against the brief. Require a PASS before submitting later stills or any animation. If no style reference was supplied, set `STYLE_URL` to that first accepted still’s result URL and reuse it for every later still. Use `--wait` where supported and a distinct `--idempotency-key` per distinct request where supported. Record each input, scene number, cost, and job ID. Resume any interrupted wait using the original job ID. **Gate** — Each scene has one checked visual and one matching voice take.
6. **Judge and fix.** Mark each applicable [rubric row](references/qa-rubric.md) PASS or FAIL. Listen to the exact text and check duration, palette, and visual continuity. Name any defect and start with a script, timing, or local edit. Change one variable per round, preserve passing assets, and stop after three rounds. Confirm remaining budget before paid fixes and obtain agreement before retrying a failed job on another model. **Gate** — The scene assets pass or the named gap is recorded.
7. **Assemble.** Lay out the scenes in order, aligned to the measured speech. Run the final timeline plan and render its checked program. Burn reviewed captions into the rendered cut and play the finished MP4. **Gate** — Runtime, ratio, final caption sync, and voice-over-music balance pass.
8. **Deliver.** Return the finished artifact and report below. **Gate** — Link each delivered asset to its job and checks. Identify partial work and any failed or unverified checks.

## Command forms

Complete the following quote table before any paid call. If actual media is pending, use planned quantities to get the quote, then reconcile measured quantities within the approved amount. A dry-run preview supplies request shape only.

| Quote row | How to price |
| --- | --- |
| Narration | `orc tts models get MODEL --json`. Apply the per-character rate and minimum separately to every scene. |
| Stills and optional motion | Run `orc image models get MODEL --json` and `orc video models get MODEL --json`. Multiply the applicable rates by the planned still count and billable image-to-video seconds. |
| Music | Use Music 1.0 (`orchestor/music-1.0`) at the workspace flat per-job rate, or zero for reused approved music. |
| Render | Run `orc timeline plan --stdin --json` with planned lengths and sample workspace media URLs if assets are pending. Read the reserve for the planned started minutes. |
| Captions | Run `orc video models get veed-subtitles --json` and apply the basic style rate to the planned duration with a 60-second minimum. If the catalog omits the rate, use a verified rate for that style. If a verified service rate is unavailable, use the confirmed local editor route at zero Orchestor credits when feasible. |

For a 30-second still-based cut with three scenes and generated music, show all quantities before asking for approval. The total is the sum of three TTS character charges with their individual minimums, three stills at the applicable rates, zero animation, one music job, one started minute of timeline render, and 60 billable seconds of basic captions. If performing a plan-only pass, show that formula with any missing rates identified. A planned first-still check does not reduce the quote to scene 1.

For the reserve request, send a JSON object with `audio.duration_seconds: 30`, measured or planned `audio.parts`, and `video` slots with `source_url`, `start`, and `duration`. Use starts 0, 10, and 20 for three 10-second slots. Run plan on that complete program before seeking cost approval. For the caption quote, apply the basic style rate to the planned cut length with the billing minimum. In the caption submission, set `duration_seconds` to the measured cut length and use `{"style":"simple","position":"bottom"}` as the base `captions` settings.

Use the exact commands and filled payloads in the [workflow](references/workflow.md). List shell commands as runnable lines and place payload descriptions or timing notes in prose. Use one TTS call and one distinct key per scene. For speech, use `orc tts generate --stdin --wait --idempotency-key KEY --json` with JSON fields `model`, `transcript`, `voice: {"id":"VOICE_ID"}`, and `language`. For stills, use `orc image generate --model MODEL --prompt PROMPT --aspect-ratio 16:9 --num-images 1 --wait --idempotency-key KEY`. Write the full style suffix in the plan and include the identical string in each prompt and use `--image-urls STYLE_URL` after the first still. For animation, use `orc video generate --model MODEL --image-url STILL_URL --prompt PROMPT --duration-seconds 10 --aspect-ratio 16:9 --wait --idempotency-key KEY`.

Use `orc music generate-default --prompt PROMPT --idempotency-key KEY --json` for the priced music bed. Send the program JSON on stdin to `orc timeline plan --stdin --json` and `orc timeline render --stdin --json`. Poll render and music with `orc jobs status JOB_ID --json` and fetch with `orc jobs result JOB_ID --json`. Caption with `orc video generate --model veed-subtitles --video-url CUT_URL --duration-seconds N --captions 'JSON' --wait --idempotency-key KEY`. Put `style`, `position`, and the full `srt` string inside the captions JSON. Use `--dry-run` to preview exact requests. The preview contains no price.

## Intake options

| Missing decision | Options |
| --- | --- |
| Topic or input | **Recommended:** provide one topic and audience. Alternatively, provide a draft script or source brief. |
| Duration and destination | **Recommended:** 30 seconds at 16:9 for a general explainer. Offer 9:16 for phone-first or keep the supplied target. |
| Look | **Recommended:** flat diagrams with a consistent palette. Offer paper cutouts or a supplied visual reference. |
| Speech | **Recommended:** one catalog narrator in the script language. Offer a different compatible voice or an approved recording. |

## Deliver

Use the user's language and keep IDs and flags unchanged. Report the actual duration, aspect ratio, language, caption status, and links supporting factual claims. Repeat the block for each delivered asset. Add a job summary with the delivered assets, total spent versus quoted, and the next useful adjustment if a gap remains.

```text
**<deliverable> × n** — <url>
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>
```

## Errors

| Failure | Action |
| --- | --- |
| Narration overruns the slot | Rewrite only that line, recount, and measure the new take. |
| Visual drifts from the key | Reuse the approved reference and suffix. Correct the affected scene first. |
| Required model unavailable or `402` | Stop paid work. Report the blocker, successful assets, and any revised route requiring approval. |
| Timeline has a gap | Fix slot boundaries and rerun plan before rendering. |

For shared failures, read [errors](references/core-errors.md).

## Common mistakes

- Counting stage directions as spoken words.
- Animating every still before checking the style.
- Captioning planned timecodes before the voice and edit are locked.
- Letting visual-source audio compete with the narration.

## References

- Read before connecting. [Setup](references/core-setup.md)
- Read before tracking or recovering a job. [Jobs](references/core-jobs.md)
- Read before quoting or spending. [Cost](references/core-cost.md)
- Read before passing a file or URL. [Media inputs](references/core-media-inputs.md)
- Read before recovering from a shared error. [Errors](references/core-errors.md)
- Read before scripting, quoting, or producing. [Workflow](references/workflow.md)
- Read before viewing takes and the final cut. [QA rubric](references/qa-rubric.md)
