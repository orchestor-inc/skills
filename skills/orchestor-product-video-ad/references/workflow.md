# Produce product-led cuts from photos

## Set the storyboard

Choose one audience, one objective, one proposition, and one CTA. Map every action and claim to a supplied photo or approved product fact. Use the destination ratio as a composition constraint from the first still.

| Shot | 15 s cut | Source and motion | Exact copy |
| --- | --- | --- | --- |
| Hero | 0–4 s | Front or three-quarter reference, one slow push | Optional approved product name |
| Detail | 4–7 s | Macro reference of a real feature, small lateral slide | One verified feature if requested |
| In-use | 7–12 s | Reference that shows the grip or operating state, one visible action | Verifiable narration or benefit |
| End card | 12–15 s | Product-only framing with clean copy space, slight drift or locked background | Supplied logo, approved CTA and any required legal line |

For 6 s, use approximately 1.5 s per shot and simplify narration or give the end card more time. For 30 s, extend the demonstration in discrete actions. As an English starting point, aim for 8–12 words in 6 s, 25–35 in 15 s, or 55–65 in 30 s. Favor short phrases and enough room to see the product. Time translated or other-language narration with actual playback.

| Placement | Example output | Crop check |
| --- | --- | --- |
| Widescreen | 1920 × 1080, 16:9 | Hold space for approved copy without cutting off the product. |
| Full-screen vertical | 1080 × 1920, 9:16 | Keep the product action and copy inside the placement preview's usable area. |
| Square feed | 1080 × 1080, 1:1 | Check edges of the product and leave room for a readable CTA. |

Draw the crop for each shot. Reuse one source where all framing checks pass. Plan a ratio-specific still and animation only where preserving the shot requires it. Build the end-card artwork for each ratio, reserving room for a long CTA or legal line before generation.

## Price and produce stills, motion, and audio

Quote stills by image count, motion by full generated seconds, optional narration by the model's unit, audio score by job, any paid end-card compositing, and timeline plan estimates for each ratio. Count any ratio-specific generations separately. Check the [cost guide](core-cost.md), catalog, and dedicated operation rates. If a required price is missing, pause before buying stills.

Example commands preview individual stages. Replace demo URLs, text and keys and repeat per approved shot. Use the [media input guide](core-media-inputs.md) for local sources.

1. Make source-grounded stills with the generate or product-photoshoot approach. A prompt pattern is “[shot and composition]. Use [photo and view] as the product reference. Preserve [shape, material, visible markings]. Leave [safe area] empty for approved copy.” Use one or more relevant photos with `--image-urls`. Inspect label, contours and color before animation.

   ```bash
   orc image generate --model gpt-image-2.6 --prompt 'Three-quarter hero shot of the supplied kettle on a matte countertop. Preserve its spout, finish, handles and product markings. Leave empty space at right for approved copy.' --image-urls https://storage.googleapis.com/example-creative-media/pj-files/kettle-front.png,https://storage.googleapis.com/example-creative-media/pj-files/kettle-side.png --aspect-ratio 16:9 --num-images 1 --idempotency-key kettle-hero-still-01 --wait --json --dry-run
   ```

2. Convert each approved shot keyframe to video. Give each shot one controlled movement. Preserve geometry and turn off generated audio. Check the first, middle, and last usable frames before approving the shot. Use timeline offsets to cut usable intervals at the planned lengths. Make the end-card background the same way and add the exact artwork separately.

   ```bash
   orc video generate --model seedance-2.5 --prompt 'Slow camera push toward the original kettle. Hold spout, handle, finish and markings fixed. Clean empty space at right. No added text.' --image-url https://storage.googleapis.com/example-creative-media/pj-files/kettle-hero.png --aspect-ratio 16:9 --resolution 720p --duration-seconds 5 --generate-audio false --idempotency-key kettle-hero-motion-01 --wait --json --dry-run
   ```

3. When required, render approved logo and copy into a ratio-sized transparent PNG in a deterministic editor. Save the artwork as a workspace media asset. Overlay it on the animated background with the editor or a paid Timeline Compose job. In this full-frame example width ratio 1 and zero margin fill the intended canvas. Check the output against the supplied artwork and time the card for legibility.

   ```bash
   printf '%s\n' '{"operation":"overlay","image":{"url":"https://storage.googleapis.com/example-creative-media/pj-files/approved-endcard-wide.png"},"video":{"url":"https://storage.googleapis.com/example-creative-media/pj-files/end-background.mp4","source_in":0,"duration":3},"layout":{"position":"center","width_ratio":1,"margin_ratio":0,"video_fit":"cover"},"output":{"width":1920,"height":1080,"fps":30}}' | orc timeline compose --stdin --json --dry-run
   ```

4. For narration, choose a permitted voice and verify the model and language. For music, use a licensed source or generate one instrumental cue with duration, tempo, and quiet space for voice. Measure both files and reuse them across cuts where timing matches. Skip both operations for a silent brief.

   ```bash
   orc tts generate --model qwen-audio-3.0-tts --transcript '注ぎ口の形を横からご覧ください。' --voice '{"id":"Ono_Anna"}' --language ja --idempotency-key kettle-narration-01 --wait --json --dry-run
   orc music generate --model lyria-3-pro --prompt 'About 15 seconds of soft instrumental percussion at 90 BPM, with a gentle finish. No vocals. Leave room for narration.' --idempotency-key kettle-score-01 --json --dry-run
   ```

## Assemble one program per cut

Set the audio duration to the cut length. For narration, use its saved `audio.url` and ensure the source covers the duration, including any intended bed or silence. For music only, set a silent audio axis and use `soundtrack.url`. With both, use narration as the audio axis. Set the soundtrack gain below speech, use ducking if needed, and check it by listening. Use a silent axis with no soundtrack for a silent cut.

After inspecting all sources, plan each exact program. Require `valid: true`. Inspect warnings and reconcile the cost, then render the same program. For vertical and square change `output.width`, `output.height`, and any shot or end-card URLs that need different framing. Keep the shot order, claims, and CTA the same across matching versions.

```bash
orc timeline plan --stdin --json --dry-run <<'JSON'
{"audio":{"mode":"silence","duration_seconds":15},"video":[{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/hero.mp4","start":0,"duration":4},{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/detail.mp4","start":4,"duration":3},{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/in-use.mp4","start":7,"duration":5},{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/end-card-wide.mp4","start":12,"duration":3}],"output":{"width":1920,"height":1080,"fps":30,"format":"mp4"}}
JSON
orc timeline render --stdin --json --dry-run <<'JSON'
{"audio":{"mode":"silence","duration_seconds":15},"video":[{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/hero.mp4","start":0,"duration":4},{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/detail.mp4","start":4,"duration":3},{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/in-use.mp4","start":7,"duration":5},{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/end-card-wide.mp4","start":12,"duration":3}],"output":{"width":1920,"height":1080,"fps":30,"format":"mp4"}}
JSON
```

Record the ID from each render and recover the original submission on timeout. Open every cut. Inspect the end card at its first readable frame and just before it leaves the screen. Verify text and logo against approved originals, and verify the source and export timing.
