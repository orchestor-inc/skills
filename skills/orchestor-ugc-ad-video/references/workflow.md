# Produce a captioned creator ad

## Script and storyboard

Write time, approved speech, first frame, action, audio source, and caption per beat. This 15 s example assumes a twist-cap bottle and an approved Shop now CTA. Use about 25–30 English words for 15 s or 50–60 for 30 s as a starting point. For other languages, audition the line and time the recording.

| Time | Beat | Example line | On screen |
| --- | --- | --- | --- |
| 0–3 s | Hook | “Watch this cap twist shut.” | Tight first frame on the cap or creator holding it. |
| 3–5 s | Context | “Here it is open.” | Creator or real photo with open cap if supplied. |
| 5–8 s | Product reveal | “This is the travel bottle.” | Full product in frame. |
| 8–11 s | Demo | “Turn the cap to close it.” | Twist detail from a product reference that shows the mechanism. |
| 11–13 s | Payoff | “And that's closed.” | Show the verified closed position. |
| 13–15 s | Close | “Shop now.” | Product and the approved CTA. |

Design at 1080 × 1920 for vertical placements. Use x=60–960 and y=210–1480 as a conservative starting area for key text. Confirm with the intended placement preview. Where exact marks need to be readable, keep the original artwork or photo in frame or use a deterministic overlay. Supply an original screen recording for an interface demo.

## Quote and prepare

Add quantity × applicable rate for stills, TTS characters or takes, entire generated video seconds, avatar billable seconds, timeline render, captions, and any other chargeable operation. Use [cost](core-cost.md) and the active workspace billing unit. For Kling, price rounded-up measured audio seconds. For `orc veed fabric`, use the dedicated Fabric rate for the resolution and the same time basis. Use the basic or dynamic caption rate as selected, with a minimum of 60 billable seconds. Where a model response gives only a billing basis, use a verified operation quote or rate for that workspace. If a paid subtitle rate is unavailable, quote a deterministic caption edit instead when that capability is available and acceptable. Stop before buying any upstream assets if a required rate is still unavailable.

Use `orc timeline plan` on the planned timing program with representative source URLs when actual media is pending. It validates timing and gives a reserve estimate without checking the media. Reconcile the exact program and remaining spend after actual audio and clips are measured.

## Produce accepted sources

All CLI write examples are previews. Replace sample URLs, text, voice IDs, and keys. Use the [media input guide](core-media-inputs.md) for uploads. Run the actual inputs after approval and move through this order.

1. Make a creator still or reuse an authorized portrait. For product stills use the real photo with `--image-urls`. A prompt slot pattern is “[one framing or background change]. Preserve [shape, material, color, geometry and visible label]. Leave [area] clear for approved text.” Check stills before motion.

   ```bash
   orc image generate --model gpt-image-2.6 --prompt 'Eye-level phone photo of a fictional creator in window light, relaxed posture. Leave room for captions.' --aspect-ratio 9:16 --num-images 1 --idempotency-key ugc-creator-01 --wait --json --dry-run
   orc image generate --model gpt-image-2.6 --prompt 'Frame the upright bottle near a kitchen window. Keep its cap, color, geometry and markings from the photo. Leave space for captions.' --image-urls https://storage.googleapis.com/example-creative-media/pj-files/bottle.png --aspect-ratio 9:16 --num-images 1 --idempotency-key ugc-product-01 --wait --json --dry-run
   ```

2. Select a voice compatible with the language and model. Measure and audition the returned audio. The stills lane uses the audio as voiceover. In the avatar lane feed the same source audio to the avatar and to the timeline. Align the local source time and timeline time for both. Kling measures its input and takes no explicit duration here. Fabric expects the measured length rounded up and a supported resolution.

   ```bash
   orc tts generate --model qwen-audio-3.0-tts --transcript 'キャップを回すと閉まります。' --voice '{"id":"Ono_Anna"}' --language ja --idempotency-key ugc-speech-01 --wait --json --dry-run
   orc video generate --model kling-avatar-2.0 --image-url https://storage.googleapis.com/example-creative-media/pj-files/creator.png --audio-url https://storage.googleapis.com/example-creative-media/pj-files/voice.wav --idempotency-key ugc-kling-01 --wait --json --dry-run
   orc veed fabric --image-url https://storage.googleapis.com/example-creative-media/pj-files/creator.png --audio-url https://storage.googleapis.com/example-creative-media/pj-files/voice.wav --duration-seconds 15 --resolution 720p --idempotency-key ugc-fabric-01 --json --dry-run
   ```

3. Make each product insert from an inspected still with `--image-url`. Specify one move and the product constraint. Ask for no generated overlay text. Select a supported duration, then cut to the usable interval. Preserve factual actions. Use a real demo clip or a static detail if the photographed evidence cannot support the action.

   ```bash
   orc video generate --model seedance-2.5 --prompt 'Slow push toward the bottle cap. Keep the cap shape and bottle design fixed. No overlays or captions.' --image-url https://storage.googleapis.com/example-creative-media/pj-files/bottle-still.png --aspect-ratio 9:16 --resolution 720p --duration-seconds 5 --generate-audio false --idempotency-key ugc-detail-01 --wait --json --dry-run
   ```

## Assemble and caption

Build continuous slots with timeline `start`, `duration`, and source offset `source_in`. For avatar cutaways, resume the presenter at the corresponding source time so speech and mouth motion stay aligned. Timeline uses the declared audio duration and its separate audio track. Use an inspected voice track covering the full duration, with natural head and tail room. Put the product insert over its matching line. A still can occupy a timeline slot directly.

The following 15 s program illustrates the avatar lane with a five-second insert. Use one identical saved body for plan and render. Run plan without the preview switch to get `valid`, `warnings`, and the quote. Require a valid program and verify matching coverage and approved costs before render.

```bash
orc timeline plan --stdin --json --dry-run <<'JSON'
{"audio":{"url":"https://storage.googleapis.com/example-creative-media/pj-files/voice.wav","duration_seconds":15},"video":[{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/avatar.mp4","start":0,"duration":5},{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/bottle-insert.mp4","start":5,"duration":5},{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/avatar.mp4","start":10,"source_in":10,"duration":5}],"output":{"width":1080,"height":1920,"fps":30,"format":"mp4"}}
JSON
orc timeline render --stdin --json --dry-run <<'JSON'
{"audio":{"url":"https://storage.googleapis.com/example-creative-media/pj-files/voice.wav","duration_seconds":15},"video":[{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/avatar.mp4","start":0,"duration":5},{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/bottle-insert.mp4","start":5,"duration":5},{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/avatar.mp4","start":10,"source_in":10,"duration":5}],"output":{"width":1080,"height":1920,"fps":30,"format":"mp4"}}
JSON
```

Keep the timeline job ID and fetch the result. Align SRT cues to the actual spoken words of the locked export. Use short cues with meaningful line breaks. The example is a single cue. Supply the full timed SRT for the real cut. Inspect placement against the target UI. If a preset cannot place text safely, use a deterministic caption edit with the approved cues and verify that export.

```bash
orc video generate --model veed-subtitles --video-url https://storage.googleapis.com/example-creative-media/pj-files/ugc-render.mp4 --duration-seconds 15 --captions '{"style":"simple","position":"center","srt":"1\n00:00:00,150 --> 00:00:02,700\nWatch this cap twist shut."}' --idempotency-key ugc-captions-01 --wait --json --dry-run
```

Keep a ledger with each accepted asset URL, selected operation or model ID, job ID, charge, and passing rows. Use the caption output as the final URL. Check playback with sound on and off.
