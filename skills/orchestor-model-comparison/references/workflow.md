# Run a model comparison

## Shortlist and freeze the inputs

For stills, start with `orc image models list --json`. For clips use `orc video models list --json`. Get each candidate's settings with `orc image models get MODEL --json` or `orc video models get MODEL --json`. Check `data.model.capabilities`, `constraints`, and any operation-specific settings. Screen for text-to-image, image editing, text-to-video, or image-to-video as required. A video opening frame and a general reference image are different inputs. Compare models supporting the same role. Upload a local reference once and reuse its direct URL.

Write a matrix with model ID, capability, shared prompt and reference, ratio, resolution, duration for video, count, unit price, estimated credits, and timing estimate if known. Use one image or clip per model. For a video test with no timing requirement, choose a short duration such as 5 seconds only if all models support it. Use a shared audio setting when audio is in scope. Log provider defaults that cannot be aligned and how they affect interpretation. Apply a seed only when every model supports the same field, and record that a shared seed cannot equate different models' sampling.

For each candidate, match the actual settings to its rate. For images use a verified per-image rate or the matching resolution-specific option for the operation. For video use duration × the matching per-second rate or the documented flat job rate, applying any minimums. Some models list a separate image-to-video rate. For example, three rates of 1.25, 0.75, and 1.25 credits for one still each give 3.25 credits total. Recalculate from current rates.

## Preview and submit

These previews use the same prompt and 1:1, 1K image settings across three catalog models. Run them in the intended workspace. For a live comparison, replace the sample run ID `comparison-demo` with a unique run ID and keep the full key and exact request for each model. Remove `--dry-run` only when the whole quote is covered. Use catalog-tested IDs and settings for the actual run.

```bash
orc image generate --model gpt-image-2.6 --prompt 'A cobalt ceramic mug on pale linen, side view with the entire handle visible' --aspect-ratio 1:1 --resolution 1K --num-images 1 --idempotency-key comparison-demo-gpt-image-2.6 --wait --json --dry-run
orc image generate --model seedream-5.5 --prompt 'A cobalt ceramic mug on pale linen, side view with the entire handle visible' --aspect-ratio 1:1 --resolution 1K --num-images 1 --idempotency-key comparison-demo-seedream-5.5 --wait --json --dry-run
orc image generate --model nano-banana-2.1 --prompt 'A cobalt ceramic mug on pale linen, side view with the entire handle visible' --aspect-ratio 1:1 --resolution 1K --num-images 1 --idempotency-key comparison-demo-nano-banana-2.1 --wait --json --dry-run
```

For a reference-based still test, pass the same URL with `--image-urls` on each job. For an opening-frame clip test, use the form below for every video candidate, changing only the model ID and its tracking key after confirming shared support.

```bash
orc video generate --model seedance-2.5 --image-url https://media.example.com/mug.png --prompt 'Slow camera push toward the mug. Keep the mug stationary and retain the handle shape.' --duration-seconds 5 --aspect-ratio 16:9 --resolution 720p --generate-audio false --idempotency-key comparison-demo-seedance-2.5 --wait --json --dry-run
```

If the request returns a job ID before the result, use `orc jobs status JOB_ID --json` and `orc jobs result JOB_ID --json` in that workspace. Honor the status response's polling hint. Open each artifact URL and keep its job ID, verified charges if available, and elapsed time. Use the same timing basis throughout, such as job creation to completion from job timestamps. If only client submit-to-result time is available for all jobs, label it and include polling and queue delay. If the timing cannot be measured consistently, report which entries are unavailable.

## Assemble the result

Apply the prewritten rubric to all viewable samples. When practical, inspect anonymized samples before revealing the models and costs. Name the strongest passing candidate for the user's priority and cite its result. For close results or subjective preferences, state the trade-off and the limits of one sample per model. Preserve original samples if retesting is approved.
