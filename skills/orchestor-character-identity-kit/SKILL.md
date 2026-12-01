---
name: orchestor-character-identity-kit
description: >-
  Build a reusable character reference sheet, individual reference images, and an identity checklist.
  Use when: "character identity kit", "character turnaround sheet", "front side and back character views", "expressions and outfit reference sheet", "consistent character references for future shots", "キャラクターの三面図と表情集", "衣装差分付きのキャラクター設定資料".
  Chain with: orchestor-generate (reuse selected reference images in new shots).
  NOT for: a single character illustration or clip (use orchestor-generate), or a speaking portrait (use orchestor-talking-avatar).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<character description or 1–3 images> [expression and outfit brief] [budget]"
allowed-tools: Bash
---

# Orchestor character identity kit

Make a reusable reference sheet and individual images from a description or one to three images. Keep recognizable features fixed across front, side, and back views, expressions, and outfits. Obtain consent for any real person's likeness before sending images or generating likenesses. Orchestor has no identity training. The kit preserves identity through explicit references, prompts, and inspection on later jobs.

## Quick reference

| Need | Route | Decision |
| --- | --- | --- |
| Check support and rate | `orc image models get gpt-image-2.6 --json` | Check text and reference edit capabilities and pricing. |
| Establish the character | Accepted front image or `orc image generate` | Use text for an original character when no images exist. Pass supplied photos or illustrations with `--image-urls`. |
| Build the sheet | `orc image generate --image-urls` and local layout | Reuse the same accepted front view. Keep individual files for later prompts. |
| Reuse in a later shot | `orc image generate --image-urls` or `orc video generate --image-url` | Select angle, pose, and outfit to match the shot. |

## Workflow

For a request listed under `NOT for`, return the named skill and a brief reason. For one animation from one image, hand off to `orchestor-generate`. End the kit workflow at routing. The receiving skill owns its command plan.

1. **Setup.** Read [setup](references/core-setup.md) and choose CLI or exposed MCP tools in the selected workspace. **Gate** — The route can accept the sources and return inspectable outputs.
2. **Intake.** Read the description and any supplied images first. Identify whether the subject is fictional or a real person, then record authorized uses. Agree on visible traits, the base outfit, and the intended style. Ask only unresolved questions in one group of up to four, using the options below. When unattended, record defaults and stop if the character or required consent is missing. **Gate** — There is a usable description or one to three readable references with permission for the intended use.
3. **Plan.** Plan a handoff with a reference sheet, clean individual images, `identity-checklist.md`, `reuse.md`, and `manifest.json`. Write the checklist and coverage matrix for front, side, and back, facial expressions, and outfits before the quote. Record fixed traits, allowed variation, and which reference owns each trait. Default to a neutral anchor, side and back in the base outfit, a matching expression panel, and one alternate outfit. State what is inferred from unseen angles. **Gate** — The matrix covers the intended use and resolves conflicting identity details.
4. **Quote the kit.** Include a kit scope line and a reuse line in the approval request. The scope line names the sheet, clean images, identity checklist, reuse guide, and manifest. The reuse line names the accepted front plus a relevant view or outfit for images (`--image-urls`) and one checked, shot-matched still for video (`--image-url`). State that Orchestor has no identity training. Run `orc image models get gpt-image-2.6 --json`. Use `data.model.pricing` for the exact anchor and reference edit settings. Itemize a new anchor if needed, both turnaround views, expression outputs, alternate outfits, and any other paid preparation. Count all outputs and quote the total and time estimate when known. If a rate is missing, pause. **Gate** — The whole quote is approved or covered. Unattended work requires a stated budget that covers it.
5. **Produce.** Reuse an adequate front anchor or generate it first and inspect it before deriving anything. Use `orc image generate --model gpt-image-2.6 --prompt PROMPT --image-urls URLS --aspect-ratio RATIO --num-images 1 --idempotency-key KEY --wait --json` for each derivative. Omit `--image-urls` only for an original text-based anchor with no input images. Pass ordered references as one comma-separated `--image-urls` argument, such as `FRONT_URL,PROFILE_URL`. Use a distinct key per request and save every job ID. Follow the [recipe](references/workflow.md) and resume waits by original ID. **Gate** — The anchor passes the identity checks and each planned derivative is tied to its inputs and job.
6. **Judge and assemble.** Compare the outputs at full size and side by side at matching scale. Mark applicable [rubric rows](references/qa-rubric.md) PASS or FAIL. Assemble the sheet locally from accepted assets and add labels outside the images. Keep clean, individual files and reuse notes. **Gate** — Each accepted panel has a stable source, and missing or inferred details are marked.
7. **Fix.** Repair cropping or labels locally first. For a generated defect, return to the accepted anchor and change only the failed variable. Preserve passing panels, check budget for every paid repair, and stop after three rounds. **Gate** — The affected row passes or the gap is recorded.
8. **Deliver.** Link the kit, manifest, checklist, and reuse instructions. State the training limitation and the exact image and video inputs in the handoff. **Gate** — Asset IDs, references, job IDs, and charges reconcile, and the next generation can identify the right individual file.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Character source | Recommended — use the clearest approved reference images. Or provide a written description for an original fictional character. |
| Real-person use | Recommended — confirm consent for creating and reusing the likeness as requested. Or switch to an original fictional character. |
| Expression range | Recommended — neutral, smile, and concern. Or use three production-specific expressions. |
| Outfit set | Recommended — base outfit and one approved alternate. Or supply the exact wardrobe list and references. |

## Reuse rules

For a new image, put the canonical front view first in `--image-urls`, followed by the relevant angle, expression, or outfit as the model allows. Identify each role in the prompt. For a new video, build and inspect one shot-specific still with the correct pose, framing, outfit, and aspect ratio. Pass that single still as `--image-url` to a compatible image-to-video model. For example, the later job can use `orc video generate --model seedance-2.5 --image-url STILL_URL --prompt PROMPT --duration-seconds 5 --wait --idempotency-key KEY --json`. Inspect the clip for drift. Include the reuse commands in the kit and quote any later generation separately.

```bash
orc image generate --model gpt-image-2.6 --prompt 'Full-body left profile of the referenced courier in the same navy jacket. Keep the white forelock and left cheek scar on the correct side. Match the neutral pose and lighting.' --image-urls https://storage.googleapis.com/example-creative-media/pj-files/courier-front.png --aspect-ratio 2:3 --num-images 1 --idempotency-key courier-left-01 --wait --json --dry-run
```

## Deliver

Use the user's language and keep IDs and flags as written. Link the sheet, individual files, identity checklist, reuse notes, and manifest. For a locally assembled sheet, list source jobs and its additional local cost. Repeat the block per delivered artifact or group outputs from the same job.

**<character asset> × n** — <url>

- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>

Summarize accepted views, expressions and outfits, assumptions about unseen details, any reuse restrictions, and credits spent versus quoted. Suggest the first reference combination for the next requested shot.

## Errors

| Failure | Action |
| --- | --- |
| Real-person consent is missing | Pause before upload or generation. Ask for consent covering the intended use or offer a fictional subject. |
| References disagree on a fixed trait | Identify the conflict and ask which reference governs it. Keep derived candidates on hold until resolved. |
| A view drifts or flips a fixed detail | Return to the original anchor and correct the affected view only. Label any open gap. |
| HTTP 402 or required model unavailable | Stop new paid requests. Keep accepted images and job IDs. For 402, tell the user to check credits or the workspace plan. Obtain agreement before retrying a failed job on another model. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Using a failed derivative as the reference for the next view.
- Mirroring an image and moving a one-sided feature to the wrong side.
- Changing pose, lighting, and wardrobe in one comparison panel.
- Sending a labeled contact sheet as the opening frame of a video.

## References

- Read before connecting. [Setup](references/core-setup.md)
- Read before submitting or resuming. [Jobs](references/core-jobs.md)
- Read before quoting or spending. [Cost](references/core-cost.md)
- Read before using a local file or remote URL. [Media inputs](references/core-media-inputs.md)
- Read before retrying. [Errors](references/core-errors.md)
- Read before choosing the anchor, building the sheet, and preparing reuse instructions. [Workflow](references/workflow.md)
- Read before accepting any asset. [QA rubric](references/qa-rubric.md)
