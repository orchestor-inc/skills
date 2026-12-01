English | [日本語](COOKBOOK.ja.md)

# Orchestor cookbook

These examples show the CLI route. An agent can use equivalent MCP tools when connected. Replace the example URLs with real inputs and pass each checked output URL to the next step. Choose the workspace, check model constraints, and get approval after quoting the credits for paid steps. Keep each job ID and reuse its idempotency key for an identical retry where supported. For a command without `--wait`, check `orc jobs status JOB_ID` and fetch `orc jobs result JOB_ID` when it is ready.

## Product launch pack

### What it makes

Two product stills and a narrated launch clip from one reference photo.

### Why this order

Check the logo and label in the stills before animating one. Use the narration duration to set the cut length.

### You say

> Use this product photo to make a white-background packshot, a kitchen lifestyle shot, and a five-second narrated launch clip. Keep the packaging and label unchanged.

### What runs

Use `orchestor-product-photoshoot` for the stills and `orchestor-generate` for the clip. Record a short line using `orchestor-text-to-speech`, then use `orchestor-video-timeline` to plan and render. Select a voice ID returned by the voice list.

```bash
orc image generate --model gpt-image-2.6 --image-urls https://example.com/product.png --prompt "White background packshot. Preserve the exact shape, label, colors, and logo." --wait --json
orc image generate --model gpt-image-2.6 --image-urls https://example.com/product.png --prompt "Same product on a kitchen counter in window light. Preserve the exact label, colors, and logo." --wait --json
orc video generate --model seedance-2.5 --image-url https://example.com/lifestyle.png --prompt "Slow push in on the product on the kitchen counter." --duration-seconds 5 --generate-audio false --wait --json
orc tts voices list --family qwen --json
orc tts generate --model qwen-audio-3.0-tts --transcript "Meet our new bottle." --voice '{"id":"VOICE_ID"}' --language en --wait --json
```

Measure the usable narration and clip durations. This example uses five seconds of each. Check the plan and its estimated credits before rendering.

```bash
AUDIO='{"url":"https://example.com/narration.mp3","duration_seconds":5}'
VIDEO='[{"source_url":"https://example.com/product-clip.mp4","start":0,"duration":5}]'
orc timeline plan --audio "$AUDIO" --video "$VIDEO" --json
orc timeline render --audio "$AUDIO" --video "$VIDEO" --mode async --json
```

### Tips

Review both stills at full size. Use only an approved still as the first frame. If the narration runs long, trim the script or plan a longer cut.

## UGC-style ad from a product photo

### What it makes

A vertical product clip with a handheld look and a short spoken line.

### Why this order

A product reference anchors the label and shape. Recording narration separately lets you check the spoken copy before assembly.

### You say

> Make a vertical UGC-style ad for this bottle. Start close on the label, then show it on a desk. Use only the product facts in my brief.

### What runs

Prepare a vertical still with `orchestor-product-photoshoot`. Animate it with `orchestor-generate` and synthesize the approved line with `orchestor-text-to-speech`. Use the launch pack's timeline commands with the new clip and narration URLs.

```bash
orc image generate --model gpt-image-2.6 --image-urls https://example.com/bottle.png --aspect-ratio 9:16 --prompt "Phone-camera photo of the exact bottle on a desk. Keep the label, shape, and colors unchanged." --wait --json
orc video generate --model seedance-2.5 --image-url https://example.com/vertical-still.png --aspect-ratio 9:16 --duration-seconds 5 --generate-audio false --prompt "Handheld close-up of the label, then pull back to show the bottle on the desk." --wait --json
orc tts generate --model qwen-audio-3.0-tts --transcript "Here is the bottle on my desk." --voice '{"id":"VOICE_ID"}' --language en --wait --json
```

### Tips

Keep the product visible throughout the shot. Avoid adding endorsements or benefits that the brief does not support.

## Dance or motion remix from a URL

### What it makes

A clip in which a subject from your still image follows the movement from a reference video.

### Why this order

Importing the reference gives you a direct media URL and lets you check the source before transferring the motion.

### You say

> Use this public dance clip to animate the character in my reference image. Keep the timing and camera framing.

### What runs

Use `orchestor-video-remix` to import the social URL, check the import, and use the resulting video URL in motion transfer. Use a public URL for a supported social site in place of `SOCIAL_URL`.

```bash
orc media-imports create --url SOCIAL_URL --json
orc media-imports get IMPORT_ID --json
orc remix motion-transfer --video-url https://example.com/imported-dance.mp4 --image-urls https://example.com/character.png --resolution 720p --json
```

### Tips

Use a 4–15 second reference under 200 MiB. Check the imported shot for visible limbs and keep the reference audio only if you have permission to use it. Motion transfer carries over the source audio and aspect ratio.

## Localize a video

### What it makes

A dubbed clip with captions in the target language and a source transcript for checking.

### Why this order

The transcript helps you check names and wording. Caption the dubbed track so the subtitle timing matches the resulting speech.

### You say

> Make an English version of this 20-second Japanese clip. Keep the speaker on screen, align the speech to the lips, and add English captions.

### What runs

Use `orchestor-video-dubbing` to quote the complete job, transcribe the original audio, dub the source video, and caption the verified dub. Reuse a matching audio track if available. These commands preview a Japanese-to-English job.

```bash
orc video audio-detach --video-url https://example.com/interview-ja.mp4 --export-format mp3 --json --dry-run
orc stt transcribe --audio-url https://example.com/original-audio.mp3 --language-code ja --segmentation '{"mode":"sentence"}' --idempotency-key interview-ja-transcript --json --dry-run
orc dubbing create --video-url https://example.com/interview-ja.mp4 --source-lang ja --target-lang en --lip-sync true --idempotency-key interview-en-dub --json --dry-run
orc video generate --model veed-subtitles --video-url https://example.com/dubbed-en.mp4 --duration-seconds 20 --captions '{"style":"simple","position":"bottom"}' --idempotency-key interview-en-captions --wait --json --dry-run
```

### Tips

The dubbing operation needs lip sync enabled and a video measured at 8–600 seconds. Check names, numbers, and subtitle timing against the original. Localize a real person's voice only with their permission.

## Talking avatar from a photo and script

### What it makes

A portrait video synchronized to generated narration.

### Why this order

Checking the narration first keeps a pronunciation mistake from carrying into the video.

### You say

> Make this portrait read my welcome message in a calm English voice.

### What runs

Choose a voice with `orchestor-text-to-speech`, synthesize the script, then use `orchestor-video-edit` to make the portrait speak. Set the duration from the approved audio.

```bash
orc tts voices list --family qwen --json
orc tts generate --model qwen-audio-3.0-tts --transcript "Welcome. We are glad to have you here." --voice '{"id":"VOICE_ID"}' --language en --wait --json
orc veed fabric --image-url https://example.com/portrait.png --audio-url https://example.com/welcome.mp3 --duration-seconds 8 --mode async --json
```

### Tips

Use a clear portrait of someone who agreed to appear. Listen for clipped words and inspect the mouth, face, and frame edges.

## Social reformat

### What it makes

A 9:16 version of an existing video with captions at 1080p.

### Why this order

Set the framing first so you can see where the captions fit. Upscale the chosen final cut once.

### You say

> Make this horizontal clip vertical for social, with captions at the bottom. Keep the speaker in view and deliver at 1080p.

### What runs

Use `orchestor-video-edit` to reframe, caption, and upscale. The example uses a 10-second source. Inspect the reframe before sending it to captions.

```bash
orc video generate --model luma-ray-3.2-reframe --video-url https://example.com/landscape.mp4 --aspect-ratio 9:16 --duration-seconds 10 --resolution 720p --wait --json
orc video generate --model veed-subtitles --video-url https://example.com/vertical.mp4 --duration-seconds 10 --captions '{"style":"simple","position":"bottom"}' --wait --json
orc video upscale --video-url https://example.com/captioned.mp4 --resolution 1080p --json
```

### Tips

Check that captions remain readable and clear of the speaker's face. Check the captioned file's dimensions before paying for upscale. The subtitle model can already output at 1080p.

## Which skill

| Goal | Skill |
| --- | --- |
| Generate a new image or clip | `orchestor-generate` |
| Keep a product consistent across stills | `orchestor-product-photoshoot` |
| Edit one clip, remove a background, or make a portrait speak | `orchestor-video-edit` |
| Synthesize speech, change a voice, or transcribe | `orchestor-text-to-speech` |
| Generate a music bed or fit new music to a video | `orchestor-background-music` |
| Dub a video with captions in the target language | `orchestor-video-dubbing` |
| Import and reuse a clip's motion | `orchestor-video-remix` |
| Assemble clips and tracks into a finished cut | `orchestor-video-timeline` |
| Install the skills, sign in, choose a workspace, or connect MCP | `orchestor-setup` |
