---
name: orchestor-generate
description: >-
  Create and edit images, generate videos, and retrieve generation results with Orchestor.
  Use when: "generate an image", "make a picture", "edit this image", "make a video", "animate this photo", "first and last frame", "which model should I use", "check my generation job", "画像を生成", "写真を動画に".
  Chain with: orchestor-video-timeline (assemble generated clips), orchestor-text-to-speech (add narration).
  NOT for: product stills from a product photo (use orchestor-product-photoshoot), edits to existing videos (use orchestor-video-edit), or motion transfer and video restyling (use orchestor-video-remix).
version: 1.1.0
metadata:
  version: 1.1.0
license: MIT
argument-hint: "<prompt or job ID> [reference images] [model]"
allowed-tools: Bash
---

# Orchestor Generate

Create images and videos from text, edit still images with references, or animate a photo. Preserve the requested subject and unchanged elements. Check that the selected model supports the planned inputs and follow the cost gate before any paid job.

## Quick reference

| User wants | Command or model | Note |
| --- | --- | --- |
| A new image | `orc image generate` · `gpt-image-2.6` | Lower-cost choice: `seedream-5-flash`. |
| An edit to an image | `orc image generate` with `--image-urls` | State what to change and what to preserve. |
| A new video | `orc video generate` · `seedance-2.5` | Lower-cost text-to-video: `veo-3.1-lite`. |
| Animate a photo or match two frames | `orc video generate` with `--image-url` and optional `--end-image-url` | Confirm first-frame and end-frame support. |
| Use a subject or style reference in a clip | `orc video generate` with `--reference-images` | Check reference support and input limits. |
| Choose a model | `orc image models list` or `orc video models list` | Get the selected model's current settings and price. |
| Retrieve an existing job | `orc jobs status` and `orc jobs result` | Use the existing job ID. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md) once. Use the CLI or the corresponding MCP tools in the selected workspace. For an existing job, run `orc jobs status <id>` and `orc jobs result <id>` and skip generation. **Gate** — The workspace and route are available.
2. **Intake.** Read the brief, attachments, and prior decisions first. Ask only unresolved questions, up to four with two to four options each. Mark the recommendation. In unattended runs, apply and record the recommended settings where possible. **Gate** — The subject and required sources are available.
3. **Plan.** Run `orc image models list --json` or `orc video models list --json` when choosing a model. Before quoting, run `orc image models get <model> --json` or `orc video models get <model> --json` to check availability, capabilities, constraints, and operation-specific limits. Set count or duration, aspect ratio, reference roles, and the prompt. For video, describe subject motion and camera motion separately. Specify a locked camera when the composition should stay fixed. **Gate** — The model is available and supports the request.
4. **Cost gate.** Use [the cost guide](references/core-cost.md) and estimate with the actual input.

   ```bash
   orc estimate gpt-image-2.6 --input '{"model":"gpt-image-2.6","prompt":"A red cube on white","num_images":1}' --json
   orc estimate seedance-2.5 --input '{"model":"seedance-2.5","prompt":"Clouds over a coast at dawn","duration_seconds":5}' --json
   ```

   The model ID is the only positional argument. Put all request fields, including `model`, in `--input` JSON using API field names. Estimate accepts no other request flags. If it errors, read `data.model.pricing` with `orc image models get <model> --json` or `orc video models get <model> --json`. Apply the rate for the actual operation and settings to the total count or duration. Report the job count, unit rate, total in the workspace billing unit, and approximate time if known. Use the catalog credit rate if the workspace bills in credits and the estimate returns only USD. If the price cannot be verified, report that the quote is unavailable and pause. **Gate** — Wait for explicit approval unless the user already authorized the work or the quote fits their stated budget. Unattended runs require a stated budget that covers the quote. In an interactive run, one explicitly requested image priced at 2 credits or less can proceed if the user has not asked for prior confirmation. State the price at delivery.

5. **Submit.** Use `--wait` on the CLI and record the job ID. Set a unique `--idempotency-key` for each distinct request and reuse it only for identical input. If waiting times out, check the original job. For job lookups, poll `orc jobs status <id>` until the result is ready, then fetch it with `orc jobs result <id>`. Use only these two commands for job lookups. On MCP, use the corresponding job tools. **Gate** — Fetch a successful result before judging.
6. **Judge.** Open each output. Play each video and check subject motion, camera motion, and supplied first and last frames. Mark the applicable [rubric rows](references/qa-rubric.md) PASS or FAIL. **Gate** — Record failed or unverified checks.
7. **Fix.** Start with the cheapest fix that addresses the failed row, such as a local correction or deterministic crop. If generation is needed, change one variable per round and pass the cost gate again. Stop after three rounds. Ask before retrying a failed paid job on a different model. **Gate** — Required checks pass, or record the gap and stop.
8. **Deliver.** Use the format below. For partial results, report the verified outputs and what remains. **Gate** — Each URL corresponds to a recorded job, cost, and check result.

## Intake options

| Missing decision | Options |
| --- | --- |
| What output do you need? | **Recommended:** one still for a static brief or one short clip for a motion brief. Offer a still, a clip, or a small set of stills as relevant. |
| What should it depict? | **Recommended:** describe the subject and desired action or edit. Alternatively, attach a reference and say what to keep. |
| Where will you use it? | Square feed still (`1:1`), portrait feed still (`4:5`), full-screen vertical (`9:16`), or widescreen (`16:9`). **Recommended:** use the named destination, otherwise square for images or wide for video. |
| How can you share the required reference? | **Recommended:** attach the file. Alternatively, share a reachable HTTPS URL. Name the missing first or last frame when required. |

## Models and examples

Use the [image catalog](references/image-models.md) or [video catalog](references/video-models.md) to shortlist. Check the live model detail for the actual operation. For local files, follow [media inputs](references/core-media-inputs.md). Build the prompt with the [prompting guide](references/prompting.md). For a model recommendation, report compatible models and current rates. Submit a job only when the user asks for a generated or edited asset.

The examples preview requests. Replace the sample media URLs and key for each approved request. Remove `--dry-run` only after passing the cost gate.

```bash
orc image generate --model gpt-image-2.6 --prompt 'A red cube on a white background' --aspect-ratio 1:1 --num-images 1 --idempotency-key 'example-red-cube-01' --wait --json --dry-run
orc image generate --model gpt-image-2.6 --prompt 'Change only the sky to dusk. Preserve the buildings, framing and street.' --image-urls https://example.com/street.png --idempotency-key 'example-dusk-edit-01' --wait --json --dry-run
orc video generate --model seedance-2.5 --prompt 'Clouds move across a coast at dawn. Slow forward camera move.' --duration-seconds 5 --aspect-ratio 16:9 --idempotency-key 'example-coast-01' --wait --timeout 10m --json --dry-run
orc video generate --model seedance-2.5 --prompt 'A slow push-in from the garden gate to the flowers. End with the final framing.' --image-url https://example.com/start.png --end-image-url https://example.com/end.png --duration-seconds 5 --aspect-ratio 16:9 --idempotency-key 'example-garden-01' --wait --timeout 10m --json --dry-run
```

For first-frame animation, supply the opening image and omit the end image. Use visual references for identity or style when they can appear anywhere in the clip.

## Deliver

Report in the user's language. Keep model IDs, job IDs, and flags as written. Use the job charge if available. Label a fallback estimate as an estimate. Keep raw JSON out of the reply. Repeat the block for each job.

```text
**<deliverable> × n** — <url> …
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>
```

## Errors

| Failure | Action |
| --- | --- |
| Model constraints start with `Unavailable` | Stop before submitting. Offer a supported option and a new quote if the user is open to a change. |
| Ratio, duration, resolution, or reference combination rejected | Read the operation-specific settings. Ask before changing a requested requirement. |
| Reference cannot be fetched | Use a direct HTTPS file URL accessible to the service or follow the local file instructions. |
| `--wait` timed out after submission | Check the original job. If the response lost its ID, follow the recovery procedure in the job reference. |
| HTTP `402` | Stop and tell the user the workspace needs more credits or a plan change. |

For shared failures, read [errors](references/core-errors.md).

## Common mistakes

- Using the lower-cost text-to-video model to animate an opening frame.
- Passing a style reference as a first frame when it only describes the look.
- Treating a client timeout as a reason to submit again.
- Sending all available references when a few clear ones cover the brief.
- Reporting a completed job as visually verified before opening the file.

## References

- Read before choosing the CLI or MCP route. [Setup](references/core-setup.md)
- Read before polling or recovering a job. [Jobs](references/core-jobs.md)
- Read before quoting or spending credits. [Cost](references/core-cost.md)
- Read before using a local file or remote URL. [Media inputs](references/core-media-inputs.md)
- Read before recovering from a shared error. [Errors](references/core-errors.md)
- Read before choosing an image model. [Image models](references/image-models.md)
- Read before choosing a video model. [Video models](references/video-models.md)
- Read before writing a prompt or assigning reference roles. [Prompting](references/prompting.md)
- Read before inspecting outputs. [QA rubric](references/qa-rubric.md)
