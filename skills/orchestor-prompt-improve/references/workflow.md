# Diagnose and revise prompts

## Identify the source of the mismatch

Copy the exact prompt and record the intended output in one sentence. If a result is supplied, identify specific evidence such as a cropped handle, flat glass reflections, or a camera move that begins before the action. Check available job settings and input references for contradictions with the text. State when camera behavior, provider defaults, or another unobserved factor could explain the difference.

| Prompt slot | What to specify |
| --- | --- |
| Subject | Name the main subject, appearance, and identifying detail. |
| Action | Describe what the subject does or how it is posed. |
| Composition | Set shot size, viewpoint, subject placement, and usable space. |
| Lighting | Specify source direction, softness, and shadow intent. |
| Lens | Describe the focal length or field of view and focus when it affects the shot. |
| Style | Use observable materials, palette, or finish. |
| Constraints | Preserve required details, reference identity, framing, approved copy, and exclusions. |
| Video motion | State what moves, in which direction, and at what pace. Name what stays fixed. |
| Video camera move | Give one clear move or a locked camera, with a start and end framing. |
| Video duration | Give a feasible total runtime and time the beats within it. Match the request setting in a test. |

Fill slots that matter to the user's goal. Keep constraints concrete. For exact text and logos, preserve the supplied asset or leave space for an editing overlay. Use the supplied product photo when identity matters.

## Write variants

Start from a shared description. Give each variant a single main priority, such as holding a wide frame or adding side light. Avoid changing several attributes between variants if the user wants to see the effect of one edit. Put the complete prompt in each variant so it can be pasted without merging fragments.

Example input. `A green glass vase by a window.`

- A addresses low separation. `Photograph a green glass vase on a neutral windowsill. Show the entire vase in a centered, eye-level medium shot with a 50 mm field of view. Rake soft window light across its left side so the rim and body separate from the wall. Use a muted editorial still-life finish. Keep the vase green and the background uncluttered.`
- B addresses harsh reflections. `Photograph a green glass vase on a neutral windowsill. Show the entire vase in a centered, eye-level medium shot with a 50 mm field of view. Diffuse the window light through a translucent curtain so the glass has a broad reflection with no blown highlights. Use a muted editorial still-life finish. Keep the vase green and the background uncluttered.`

For a five-second clip, a motion clause could read `0–2 s: hold on the vase. 2–5 s: push in slowly, keeping the full rim in view. The vase and room stay still throughout.` Resolve any other instruction that calls for a locked camera.

## Preview optional tests

For requested tests, use `orc image models get MODEL --json` or `orc video models get MODEL --json` to verify settings and price. For example, two one-image variants at 1.25 credits each quote 2.50 credits. Read the current rate and quote all planned tests before any submit. Use the same model and settings within a run. Examples below show separate still and clip routes.

```bash
orc image generate --model gpt-image-2.6 --prompt 'Green glass vase on a neutral windowsill, eye-level full vase, soft light across the left rim, editorial photography, uncluttered background' --aspect-ratio 1:1 --resolution 1K --num-images 1 --idempotency-key prompt-demo-image-a --wait --json --dry-run
orc video generate --model seedance-2.5 --prompt 'Green glass vase on a windowsill. Hold the first 2 seconds, then push in slowly for 3 seconds with the entire rim in view. The vase and room stay still.' --duration-seconds 5 --aspect-ratio 16:9 --resolution 720p --generate-audio false --idempotency-key prompt-demo-video-a --wait --json --dry-run
```

Replace the sample key with a unique run and variant key before an approved live submit. If there is a supplied reference, pass the same URL and role for each variant using the model's supported input. Remove `--dry-run` only for the approved test. Record each result or recover it with `orc jobs status JOB_ID --json` and `orc jobs result JOB_ID --json`. Inspect all returned samples and report whether the changed instruction appeared.
