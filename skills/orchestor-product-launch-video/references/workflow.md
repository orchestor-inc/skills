# Produce a product launch film and cutdowns

## Write the story and source map

Start with one approved launch promise, supporting facts, and an action the viewer can take. A 30 s master and 15 s vertical cut are the default. At 45–60 s, add time for an approved demonstration or a supported feature. Read English narration aloud at roughly 120–150 words per minute before allowing for pauses. As a starting point, reserve 45–60 words for 30 s and 20–28 for 15 s. For Japanese and other scripts without space-delimited words, measure a natural read.

| Beat | Master at 30 s | Vertical at 15 s | Shot and evidence |
| --- | --- | --- | --- |
| Problem | 0–5 s | 0–2 s | Show the real context. Start the line from the viewer's need. |
| Reveal | 5–10 s | 2–5 s | Give the product a clean silhouette. Start the motion shot from an inspected product still. |
| Features | 10–15 s | 5–8 s | Show the supported feature in a stable detail image. Keep the most important one in the cutdown. |
| Proof | 15–25 s | 8–12 s | Use the matching action from an approved real demo or an approved factual graphic. Mark the required source interval. |
| CTA | 25–30 s | 12–15 s | Hold the exact approved CTA on a readable, format-specific graphic. |

In the shot table, write each visual, supporting source, line, and overlay verbatim when approved. Specify both framings. Reserve a clear area for exact text. Use a real screen recording for software behavior and a supplied photo or footage for critical product labels. Create CTA and proof cards from approved files or in a local editor. Bake those cards before the timeline and keep them legible in both formats.

## Quote every stage

Check each model's catalog `pricing` and input constraints. Count image edit outputs across ratios, including separate vertical assets requested by the shot table. For motion, multiply all requested image-to-video seconds by the rate for the selected settings, including seconds that will be cut. For TTS apply pricing, rounding, and any minimum for each request independently. Price a single compatible instrumental track per planned take and reuse it where it fits both cuts. Count existing assets at zero Orchestor credits and include any additional paid stages. If the reveal needs distinct wide and vertical generation and other visuals are supplied or prepared locally, quote two stills, 5 + 4 billable motion seconds, two voice takes, one music take, and two renders. Price and report each render separately.

Before production, run a separate read-only `orc timeline plan --stdin --json` for each edit with planned slot lengths and representative same-workspace media URLs. Require `valid: true` for each plan before including its estimate in the full quote. This preflight validates timing and pricing. Separately check file access, content, and source duration. A request preview with `--dry-run` supplies no price.

## Produce media

1. Generate a product keyframe using the source as an image reference. Write the prompt as a single shot with framing, motion headroom, fixed product details, and an area for approved copy. Inspect before animating. Use quiet camera motion so the first frame remains recognizable. If a wide shot won't fit a vertical crop, build a separately approved vertical version.
2. Generate and measure separate voice takes for different scripts. Select a compatible voice ID and language for the model. For the Qwen example, run `orc tts voices list --family qwen --json` and confirm the chosen voice supports the script language. Use the selected voice for every cut. Fit measured speech with normal pacing and deliberate pauses. Prepare an audio file that covers the full intended cut, adding timed silence locally when needed. Preserve source words and use the actual duration in the program.
3. Generate or reuse one approved instrumental cue. Measure the usable section and listen for an unobtrusive loop or end. Keep narration distinct and use music below it. Use original demo audio only if it is approved and prepared in the main audio mix.

All write examples are previews. Replace sample URLs, prompts, voice, and idempotency keys. Remove `--dry-run` only for the approved request.

```bash
orc image generate --model gpt-image-2.6 --prompt 'Product launch hero still, straight-on view of the supplied bottle on a matte plinth. Preserve the cap, silhouette, and color. Leave room above the bottle for the final layout.' --image-urls https://storage.googleapis.com/example-creative-media/pj-files/bottle.png --aspect-ratio 16:9 --num-images 1 --idempotency-key launch-hero-wide-01 --wait --json --dry-run
orc video generate --model seedance-2.5 --prompt 'Slow push in, holding the bottle design and cap geometry fixed. No overlays or generated sound.' --image-url https://storage.googleapis.com/example-creative-media/pj-files/launch-reveal-vertical.png --aspect-ratio 9:16 --duration-seconds 4 --generate-audio false --idempotency-key launch-reveal-vertical-01 --wait --json --dry-run
orc tts generate --model qwen-audio-3.0-tts --transcript '持ち歩くボトルをお探しですか。このボトルは、キャップを回して閉められます。閉め方をご覧ください。詳しくは製品ページへ。' --voice '{"id":"Ono_Anna"}' --language ja --idempotency-key launch-voice-wide-01 --wait --json --dry-run
orc music generate --model lyria-3-pro --prompt 'About 30 seconds of restrained instrumental music for a narrated product reveal. Sparse keys and light percussion. Leave space for speech and end cleanly. No vocals.' --idempotency-key launch-music-01 --json --dry-run
```

The voice example illustrates request syntax. Use the complete timed script for each real cut. Music returns a job ID. Poll with `orc jobs status JOB_ID --json` and retrieve the completed result with `orc jobs result JOB_ID --json`. Use the same recovery flow for any interrupted wait.

## Render both editions

Save the following bodies as `launch-wide.json` and `launch-vertical.json`. They are 30 s and 15 s examples with distinct slot timings. Replace the illustrative URLs with accessible media. Measure all video inputs, validate each `source_in` and `duration`, and verify the source fills its planned slot. A still can hold a slot directly. Audio controls the total cut length. Clip sound is not the main audio track. Use the measured narration file as the main track and a checked cue in `soundtrack`. Start the music low and adjust after listening. Set `loop: true` only for a seam you've checked, and use a brief outgoing fade. Inspect each crop on frames from the beginning, middle, and end of the slot.

```json
{
  "audio": {"url": "https://storage.googleapis.com/example-creative-media/pj-files/voice-wide.wav", "duration_seconds": 30},
  "video": [
    {"source_url": "https://storage.googleapis.com/example-creative-media/pj-files/problem-wide.png", "start": 0, "duration": 5, "fit": "cover"},
    {"source_url": "https://storage.googleapis.com/example-creative-media/pj-files/reveal-wide.mp4", "start": 5, "duration": 5, "fit": "cover"},
    {"source_url": "https://storage.googleapis.com/example-creative-media/pj-files/feature-wide.png", "start": 10, "duration": 5, "fit": "contain"},
    {"source_url": "https://storage.googleapis.com/example-creative-media/pj-files/demo.mp4", "start": 15, "duration": 10, "fit": "contain"},
    {"source_url": "https://storage.googleapis.com/example-creative-media/pj-files/cta-wide.png", "start": 25, "duration": 5, "fit": "contain"}
  ],
  "soundtrack": {"url": "https://storage.googleapis.com/example-creative-media/pj-files/music.wav", "gain_db": -16, "fade_out_seconds": 1},
  "output": {"width": 1920, "height": 1080, "fps": 30, "format": "mp4"}
}
```

```json
{
  "audio": {"url": "https://storage.googleapis.com/example-creative-media/pj-files/voice-vertical.wav", "duration_seconds": 15},
  "video": [
    {"source_url": "https://storage.googleapis.com/example-creative-media/pj-files/problem-vertical.png", "start": 0, "duration": 2, "fit": "cover"},
    {"source_url": "https://storage.googleapis.com/example-creative-media/pj-files/reveal-vertical.mp4", "start": 2, "duration": 3, "fit": "cover"},
    {"source_url": "https://storage.googleapis.com/example-creative-media/pj-files/feature-vertical.png", "start": 5, "duration": 3, "fit": "contain"},
    {"source_url": "https://storage.googleapis.com/example-creative-media/pj-files/demo.mp4", "start": 8, "duration": 4, "source_in": 3, "fit": "contain"},
    {"source_url": "https://storage.googleapis.com/example-creative-media/pj-files/cta-vertical.png", "start": 12, "duration": 3, "fit": "contain"}
  ],
  "soundtrack": {"url": "https://storage.googleapis.com/example-creative-media/pj-files/music.wav", "gain_db": -16, "fade_out_seconds": 1},
  "output": {"width": 1080, "height": 1920, "fps": 30, "format": "mp4"}
}
```

```bash
orc timeline plan --stdin --json --dry-run < launch-wide.json
orc timeline render --stdin --json --dry-run < launch-wide.json
orc timeline plan --stdin --json --dry-run < launch-vertical.json
orc timeline render --stdin --json --dry-run < launch-vertical.json
```

After preview, run plan without `--dry-run` for the actual quote and checks. Require `valid: true`, investigate any warnings, and reconcile each render with the remaining approved amount. Submit the same saved body once per approved render and keep its ID. Render has no CLI idempotency key. If submission is uncertain, recover the original job before any new submission. Play both finished cuts, listen to the completed mixes, and verify the actual runtime and dimensions.
