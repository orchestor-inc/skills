# Thumbnail production recipe

## Intake and concept plan

Read the title or topic, synopsis, actual payoff, available frames and supplied photos before asking. Group up to four unresolved questions.

| Missing decision | Options |
| --- | --- |
| What does the video show? | **Recommended:** title plus a one-sentence payoff. A timestamped clip or short scene summary also works. |
| What should lead the image? | **Recommended:** use the key object or frame. Use a supplied and consented face, or combine a face and object with one dominant subject. |
| How should the text appear? | **Recommended:** clean master with exact copy in a separate overlay or layout spec. Offer no copy or generated text if the user accepts it. |
| What should be rendered? | **Recommended:** one wide concept. Render multiple concepts if requested, or add the requested vertical cover. |

Write three to five concepts before spending. Give each an ID, framework, truthful payoff, focal point, references and overlay of around three to five words if used. Recommend one and explain how it reads in a glance. Choose frameworks supported by the material.

| Framework | Layout and content |
| --- | --- |
| Face + emotion | Use a consented face with an expression supported by the video. Leave quiet space for the words. |
| Before/after | Use two substantiated states and give the important one more emphasis. Keep the comparison readable at mobile size. |
| Big object | Fill the frame with a recognizable object and simplify its surroundings. |
| Contrast | Use light and dark or color separation to draw attention to one subject. |
| Curiosity gap | Show a real clue or revealing detail that the video resolves. |

For a leaking tap tutorial, try a large tap with one drop, an observed before/after split and a close-up of the loose washer. Recommend the large tap if the washer is hard to recognize at mobile size. “Fix That Drip” is an example overlay. A concept-only request ends after the written plan.

## Quote and render

Use a wide 16:9 master capable of the requested 1280 × 720 equivalent or better. Export exact dimensions when requested. Check current guidance, formats and device limits before calling a file ready to upload. Use 9:16 for a requested vertical cover and verify the intended account and surface. [YouTube thumbnail specifications](https://support.google.com/youtube/answer/72431?hl=en)

Use `orc image models get <model> --json` to check reference support, ratio, resolution and price. Quote the first render and any selected alternates. For a requested vertical, budget a paid recompose as a contingency if local reframing may work. Add a capped repair allowance if authorized. Count each charge once and render the wide image first.

Use this prompt template. “Reference 1 is [identity or frame]. Reference 2 is [role, if provided]. Show [verified scene or subject with one dominant focus] at [framing]. Preserve [physical details]. Use [light and background contrast]. Leave [location] quiet for a short overlay. Add no new lettering or logos.” Omit `--image-urls` for a generic subject without a supplied reference. When the user accepts generated text, specify the exact phrase and check spelling and line breaks. Use a supplied logo or a local overlay for required brand text.

For multiple references, use one comma-separated argument with no spaces. Preview with distinct keys. Replace the example inputs and keys before production. Use `orc jobs status <id>` and `orc jobs result <id>` to recover a timed-out wait.

```bash
orc estimate gpt-image-2.6 --input '{"model":"gpt-image-2.6","image_urls":["https://example.com/tap.png"],"prompt":"Same tap on the left, one water drop, clean dark space at right, no added lettering","aspect_ratio":"16:9","resolution":"2K","num_images":1}' --json --dry-run
orc image generate --model gpt-image-2.6 --image-urls https://example.com/tap.png --prompt 'Same tap on the left, one water drop, clean dark space at right, no added lettering' --aspect-ratio 16:9 --resolution 2K --num-images 1 --idempotency-key thumbnail-tap-concept01 --wait --json --dry-run
orc image generate --model gpt-image-2.6 --image-urls https://example.com/tap.png,https://example.com/selected-wide.png --prompt 'Use image 1 for the tap and image 2 for the selected composition. Reframe the same tap and one water drop centrally, leave the upper middle quiet, no added lettering' --aspect-ratio 9:16 --resolution 2K --num-images 1 --idempotency-key thumbnail-tap-vertical --wait --json --dry-run
```

## Review and assemble

Open the render against the brief and reference. View a 120 px wide preview briefly at normal zoom. Can you name the subject and read the proposed words in about a second? Check contrast, focal point, crop, text area and relevant platform overlays. Check each ratio independently.

For exact text, use a local overlay and proofread the exported file. When delivering a clean master, test with a temporary overlay if possible and send exact copy, line breaks, placement, color and alignment separately. Name the precise defect, try a local correction and change one element per repair. For a generative repair, use the best prior still and specify what to preserve. Stop after three rounds or when the next paid fix would exceed the remaining budget.

Export without stretching, then inspect the file. Name files by topic, concept and ratio, for example `tap-repair_c01_16x9.jpg` and `tap-repair_c01_9x16.jpg`. Report measured dimensions and text status. For a derivative without a new job, retain its source job ID.
