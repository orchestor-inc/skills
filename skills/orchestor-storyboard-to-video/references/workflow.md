# Storyboard to video workflow

## Write the shot list

Read the whole board and assign stable shot IDs. With image panels, identify the intended frame inside each panel and inspect full-resolution references. If the user supplies a product photo, use that photo as a reference for relevant shots. For text panels, identify one visible action per shot and first resolve any characters, props, or framing that must stay consistent.

For a 10 s cut with a half-second dissolve, the first shot occupies 5.5 s and the second starts at 5 s. Generate at least 6 s and 5 s of source, respectively, on a model that accepts those lengths. Specify the opening pose, exit pose, and screen direction for each shot.

| Shot | Timeline start and duration | Frames | Action and camera | Join and audio |
| --- | --- | --- | --- | --- |
| 01 | 0 s, 5.5 s | Wide opening still and checked landing pose | Courier rides left to right and brakes beside the lamp. Locked wide view. | Opening. Narration starts. |
| 02 | 5 s, 5 s | Matching landing pose in a closer crop | Courier looks toward the doorway, bicycle at rest. Slow push. | Incoming 0.5 s dissolve. Bed stays below narration. |

For an exact match cut or continuous action, use a hard cut where the planned frames meet. Reuse the same approved frame when both shot boundaries must match exactly. For a cut to a different crop, match pose, hand and prop state, subject direction, and color. If trimming a generated clip would remove a required end frame, adjust the source offset, slot duration, or generation length before locking the plan.

Write a reference list with the character, wardrobe, key props, location, and style image URLs. Set the canvas before generating stills. Use 1920 × 1080 for a 16:9 cut or 1080 × 1920 for 9:16. Apply the same prompt suffix verbatim throughout. If the video model and chosen operation explicitly support `--seed`, keep the same value for comparable shots. For stills, retain a seed only through confirmed model-specific settings. The examples rely on reference frames and the suffix because seed support varies by route.

## Quote the whole job

Use `orc image models get gpt-image-2.6 --json` for the example text-only reference, `orc image models get nano-banana-2 --json` for reference-based stills, and `orc video models get seedance-2.5 --json` for the motion example. Verify the reference input, aspect ratio, first and last frame support, allowed durations, and current pricing for the specific operation and resolution. Price text-only stills against their own supported catalog rows when needed.

| Quote line | Quantity and current price source |
| --- | --- |
| Still generation | Each new style, character, opening, or closing still multiplied by the applicable image rate. Reused approved frames add zero. |
| Motion | Each clip's billable generation seconds at its image-to-video rate and settings. For the shot list above, quote 11 generation seconds even though the cut is 10 s. |
| Audio | Zero for reused cleared audio. For requested generation or editing, include each job at the applicable rate. |
| Timeline | Read the reserve from `orc timeline plan --stdin --json`. Use `estimated_credits` or `estimated_usd` in the workspace billing unit and include the started minutes. |

Use valid representative asset URLs with planned durations to get the initial timeline reserve. The plan checks structure and cost without fetching media. A dry run previews the payload. Get approval for the total and then start with the inexpensive still stage. Recheck measured inputs against the cap before each dependent job.

## Make and approve the shot frames

If an approved panel already works as the actual first frame, use it directly. Otherwise, generate or edit one representative frame at modest resolution. Compare it against the board. Use the approved character and style sources for each remaining frame. Label reference roles in the prompt, then describe the shot, staging, lens or framing, and fixed suffix.

Prompt slots: `[reference roles]. [subject and pose] at [location]. [framing and screen direction]. [fixed style suffix].`

```bash
orc image generate --model nano-banana-2 --prompt 'Reference 1 is the courier and bicycle. Reference 2 fixes the palette and light. Wide shot of the courier approaching a lamp from the left. Cobalt raincoat, black bicycle, warm paper texture, muted blue dusk, no lettering.' --image-urls https://example.com/courier.png,https://example.com/dusk-style.png --aspect-ratio 16:9 --resolution 1K --num-images 1 --idempotency-key courier-still-01 --wait --json --dry-run
```

For a text-only board that needs a new master reference, start with one model-priced reference still. The example establishes the appearance before generating the individual shot frames. Reuse its checked URL for later shots.

```bash
orc image generate --model gpt-image-2.6 --prompt 'Full view of a courier standing beside a black bicycle, face and outfit visible, simple backdrop. Cobalt raincoat, black bicycle, warm paper texture, muted blue dusk, no lettering.' --aspect-ratio 16:9 --num-images 1 --idempotency-key courier-reference-01 --wait --json --dry-run
```

Review identity, wardrobe, prop state, lighting, and framing in the full set before animation. Record the approved URLs by shot. If a frame fails, fix it in isolation and inspect the whole sequence again.

## Animate accepted frames

Choose a supported generation duration at or above the slot length. For Seedance 2.5 with a frame input, use `adaptive` and supply stills already framed to the target ratio. Use `--image-url` for the opening frame and `--end-image-url` when the shot requires a specific finish. Prompt for movement between those states. Keep the style suffix unchanged and disable generated audio when using a separate mix. Inspect the actual frame count, duration, and both endpoints.

```bash
orc video generate --model seedance-2.5 --prompt 'The courier rides left to right and brakes beside the lamp. Locked wide camera. Cobalt raincoat, black bicycle, warm paper texture, muted blue dusk, no lettering.' --image-url https://example.com/courier-opening.png --end-image-url https://example.com/courier-landing.png --duration-seconds 6 --aspect-ratio adaptive --resolution 720p --generate-audio false --idempotency-key courier-motion-01 --wait --json --dry-run
```

Use a new key for each intended shot or changed request. A timeout means you continue with the existing job ID. Before using a clip in the timeline, measure it and confirm any trim preserves the necessary action and visible endpoints.

## Assemble and play the cut

Use the measured clips' saved workspace URLs. Set `audio.duration_seconds` to the output length. Use a narration URL or sequential `parts` for main audio, and optionally use `soundtrack` for music with lowered gain and ducking. For music alone, use a silence axis and the soundtrack without ducking. The mix comes from the audio and soundtrack fields, so import any needed original clip sound as approved audio. For silent delivery use `{"mode":"silence","duration_seconds":10}`.

Use an incoming transition only on shot 02 or later. The overlap must fit within its duration. Use no more than 1 s, no more than half the shorter adjacent slot, and at least one frame for the chosen FPS. Keep the first slot at zero and the final end at the output length. The program below uses a dissolve and trimmed source for the first shot. Choose the actual source-in point based on where the planned exit pose occurs.

```json
{
  "audio": { "url": "https://example.com/courier-voice.wav", "duration_seconds": 10 },
  "soundtrack": { "url": "https://example.com/courier-music.wav", "gain_db": -16, "duck_db": 6, "loop": true },
  "video": [
    { "source_url": "https://example.com/courier-01.mp4", "start": 0, "source_in": 0.5, "duration": 5.5, "fit": "contain" },
    { "source_url": "https://example.com/courier-02.mp4", "start": 5, "duration": 5, "fit": "contain", "transition": { "type": "dissolve", "duration": 0.5 } }
  ],
  "output": { "width": 1920, "height": 1080, "fps": 30, "format": "mp4" }
}
```

Save the program as `storyboard-timeline.json`.

```bash
orc timeline plan --stdin --json --dry-run < storyboard-timeline.json
orc timeline render --stdin --json --dry-run < storyboard-timeline.json
```

Run plan without the preview switch and require `valid: true`, the intended duration, and acceptable warnings. Replace planned URLs with actual URLs, recheck the same body, and render it once within the approved total. The render returns a job ID. Poll `orc jobs status JOB_ID --json`, then fetch `orc jobs result JOB_ID --json`. Play the cut through once and inspect every join frame by frame against the [QA rubric](qa-rubric.md).
