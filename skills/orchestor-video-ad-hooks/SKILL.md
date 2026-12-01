---
name: orchestor-video-ad-hooks
description: >-
  Make complete A/B video ad variants by replacing the first three seconds and reusing one locked body.
  Use when: "video ad hook variants", "replace the first 3 seconds", "A/B test my ad opening", "test different opening lines", "same body new hooks", "広告の冒頭 3 秒を差し替えて", "同じ本編でフックを比較".
  Chain with: orchestor-generate (opening visuals), orchestor-text-to-speech (opening lines), orchestor-video-timeline (matched exports).
  NOT for: one simple assembly (use orchestor-video-timeline), motion transfer from a reference clip (use orchestor-video-remix), or dubbing the finished ad (use orchestor-video-dubbing).
version: 1.0.1
license: MIT
metadata:
  version: 1.0.1
argument-hint: "<ad or brief> <variant count> [axis] [budget]"
allowed-tools: Bash
---

# Orchestor video ad hooks

Deliver N complete video ads with alternate openings in the first 3 seconds. Choose one test variable for the set: hook type, opening visual, or opening line. Keep the shared body, its audio and captions, offer, disclosures, CTA, and export settings locked. Preserve the product from references and get consent for any real face or voice used in new content.

## Quick reference

| Need | Command | Decision |
| --- | --- | --- |
| Preserve the original mix for a visual test | `orc video audio-detach` | Reuse the full saved audio across all variants. |
| Make a new opening visual | `orc image generate` or `orc video generate` | Reuse permitted footage where possible. Pass the product photo when it appears. |
| Make an opening line | `orc tts generate` | Hold voice, cadence, mix, placement, and visuals fixed. |
| Assemble N full cuts | `orc timeline plan` and `orc timeline render` | Use one program per variant with identical body slots and audio boundaries. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md) and confirm the workspace and CLI or MCP route. **Gate** — The source or brief and required media are accessible.
2. **Intake.** Read the brief and play the ad when supplied. Measure duration, dimensions, frame rate, opening copy and sound, and the cut at 3 s. Ask in one batch about any missing source, positive integer N, test axis, or audio constraint. Use up to four questions with two to four choices each. If the original ad and requested count, axis, and boundary are usable, draft the openings and quote them without asking for optional preferences. In unattended runs, record default preferences and stop for a missing required source or ambiguous cut. **Gate** — The first retained frame can be locked without losing needed speech, claims, or disclosures. If 3 s splits a required line or action, ask which boundary or clean source to use.
3. **Plan.** Write a matrix before spending. Use the columns ID, Hook type, Change, and URL. Mark the URL pending until rendered. Record the exact 0–3 s visual, audio, text, and handoff separately. Keep the 0–3 s wording and overlay styling fixed for a visual-only test. For a brief, write and approve one body and end card, then create them once. Lock the opener's duration and freeze everything outside the chosen variable. **Gate** — There are exactly N planned openings, one baseline, and one shared body.
4. **Quote the whole job.** Itemize any one-time body production and audio extraction plus new opening stills, clips, TTS, N timeline renders, and any paid text work. For model-backed work, read `data.model.pricing` from the matching image, video, or TTS `models get <model> --json` command and multiply by the billable count, duration, or characters. Use the documented dedicated rates and quote each render from `estimated_credits` or `estimated_usd` in `orc timeline plan`. **Gate** — The verified total is approved once or fits existing authorization. For unattended work require a covering budget.
5. **Produce and judge.** Follow the [recipe](references/workflow.md). Inspect each opening and the shared body against the [rubric](references/qa-rubric.md). For an existing ad, slot the body at timeline `start: 3` with `source_in: 3` when those marks were approved. Reuse the unchanged original full mix for visual-only variants. For line-only changes use an approved audio stem and preserve the body audio at the identical source boundary. **Gate** — Every approved opener fits its slot at natural speed and differs only on the test variable.
6. **Assemble.** Replan each exact input, render each once, and record the job ID against its variant. Use `--wait` and idempotency keys on supporting generation commands. For timeline, take the returned ID and use `orc jobs status` and `orc jobs result`. Open every full export, comparing the join, body, and ending with the baseline. **Gate** — PASS or FAIL is recorded for each variant.
7. **Fix.** Name the failed row and correct the smallest cause. Change one variable per repair and stop after three rounds. Keep the ID and asset history for the affected variant. Replan and verify the remaining authorization before paying again. If the locked body needs repair, update the common source and revalidate the entire set. **Gate** — Each delivered cut passes or its gap is recorded.
8. **Deliver.** Return full exports and the variant matrix in ID order. **Gate** — Every row has a verified URL or a specific blocker.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Baseline | Recommended: the original ad or a clean master with stems. Or give a brief, source assets, supported offer, and CTA for a new shared body. |
| Count | Recommended: 3 variants. Offer 2 for a simple comparison or 5 for a wider test. Honor a positive integer already requested. |
| Test variable | Recommended: visual only for a clean master. Offer opening line or hook type with a locked implementation channel. |
| Opening audio | Recommended: retain the original mix for a visual test. Offer clean dialogue and music stems for a line test, or a silent baseline for a new brief. |

## CLI syntax

If neither an ad nor a usable brief is available, stop the current plan at intake. For a complete brief, carry known decisions forward and quote before offering to run it. N counts only the requested exports. Reuse an existing baseline as a reference without an additional render.

Route matching exclusions to the named skill at intake. Replace the sample values with approved inputs. Use one valid shell command per line when listing commands. Put instructions in prose and use the user’s language for the plan. Preview writes with `--dry-run` until approved.

- `orc video audio-detach --video-url ad-url --export-format wav --json` extracts the full mix. It has no `--wait` or `--idempotency-key`.
- `orc image generate --model gpt-image-2.6 --image-urls photo-url --prompt "Approved shot" --wait --json` creates a referenced still. For motion use `orc video generate --model seedance-2.5 --image-url still-url --prompt "Approved action" --duration-seconds 4 --generate-audio false --wait --json` and select a 3 s interval.
- `orc tts generate --model qwen-audio-3.0-tts --transcript "Approved line" --voice '{"id":"voice-id"}' --wait --json` uses a compatible voice ID.
- `orc timeline plan --stdin --json < hook-h01.json` and `orc timeline render --stdin --json < hook-h01.json` take the same JSON program. Put `start`, `source_in`, `duration`, and `output` settings inside the program. Timeline commands have no `--wait` or `--idempotency-key`.

For a visual-only test, place the full original mix on the audio axis from 0 s. Save the proposed timing program with representative URLs so you can quote it before paid production. The preview below checks the request shape. Remove `--dry-run` for the pre-approval quote, and replan with actual assets before render.

```bash
orc timeline plan --stdin --json --dry-run <<'JSON'
{"audio":{"url":"https://storage.googleapis.com/example-creative-media/pj-files/original-mix.wav","duration_seconds":18},"video":[{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/h01-open.mp4","start":0,"duration":3},{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/original-ad.mp4","start":3,"source_in":3,"duration":15}],"output":{"width":1080,"height":1920,"fps":30,"format":"mp4"}}
JSON
```

## Deliver

Use the user's language. Report measured runtime and ratio. Keep IDs and flags as written and label estimated charges.

**<variant MP4> × 1** — <url>
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>

Repeat for each completed variant. Give a table with **ID | Hook type | Change | URL**. Identify the baseline and test variable. Summarize the asset list, total credits spent versus quoted, and the next A/B test setup. Keep audience, placement, offer, and delivery settings comparable. Select the opening retention metric before running the test.

## Errors

| Failure | Action |
| --- | --- |
| Ad is 3 s or shorter, or the split clips a required claim | Ask for a clean master or an approved split that preserves the required content. Keep the same resolved split across the set. |
| Burned-in text conflicts with the new opening line | Request a clean shot or approval for a consistent deterministic overlay. Preserve body text and disclosures. |
| Opening line is mixed into continuous music | Request clean stems or offer visual-only testing. Verify the original body mix survives the boundary. |
| HTTP 402 or one variant fails | Save completed IDs and programs. Stop paid work on 402. Otherwise diagnose the failed variant and retry within approval. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Changing the picture and the spoken copy in one variant.
- Deriving the next export from the previous variant.
- Padding a short line with dead air or rushing speech to hit the boundary.
- Exporting isolated openings when the user asked for complete A/B cuts.

## References

- Read before choosing the CLI or MCP route. [Setup](references/core-setup.md)
- Read before submitting or recovering a job. [Jobs](references/core-jobs.md)
- Read before quoting or spending. [Cost](references/core-cost.md)
- Read before using local files or remote URLs. [Media inputs](references/core-media-inputs.md)
- Read before retrying after a shared failure. [Errors](references/core-errors.md)
- Read before building the test matrix, openings, or full exports. [Workflow recipe](references/workflow.md)
- Read before checking variable isolation or delivering exports. [QA rubric](references/qa-rubric.md)
