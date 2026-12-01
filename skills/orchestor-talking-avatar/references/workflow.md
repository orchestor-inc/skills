# Produce a talking avatar

## Lock speech and framing

Record the audience, intended use, consent, exact script or approved recording, language, output ratio, and caption treatment. For a draft, use a short opening, one point per sentence, and a clear takeaway. A script template is `[reason to listen]. [one point and its approved supporting detail]. [next action]`. Separate exact on-screen names and URLs from pronunciation notes. Time a natural read and measure the generated or supplied file before buying video seconds.

Use a sharp portrait of one person with eyes and mouth unobstructed and space around the face. Preview the requested crop first. Keep the same source portrait and voice across takes. A supplied recording takes precedence over TTS. For TTS, confirm the language and look up a voice by the model's `voice_family`. Offer compatible stock voices and lock the selected ID. Listen for names, numbers, and unwanted silence.

```bash
printf '%s\n' '{"model":"qwen-audio-3.0-tts","transcript":"ワークショップへようこそ。本日は、作品を確認してから提出する手順をご案内します。","voice":{"id":"Ono_Anna"},"language":"ja"}' | orc tts generate --stdin --wait --idempotency-key presenter-voice-01 --json --dry-run
```

## Compare routes and quote

Look up the relevant models with `orc video models get` and check their current capabilities. Compare the same portrait, audio length, and intended frame. Verify the dedicated command with `orc agent-help veed`. Neither portrait route exposes an aspect-ratio override. Plan the crop against the same portrait for both, compare Kling’s unlisted output dimensions with Fabric’s explicit resolution options, and confirm actual headroom and dimensions on the selected take.

| Route | Inputs and limits | Price and quality check |
| --- | --- | --- |
| `kling-avatar-2.0` | Portrait and speech, rounded up to 2–60 s. Omit `--duration-seconds` on submission. | Rounded-up audio seconds × current model rate. Use when its portrait framing and audio limit fit. Inspect identity, mouth shapes, and movement on an approved take. |
| `orc veed fabric` | Portrait and measured speech, 1–300 s, audio up to 10 MB, 480p or 720p. Pass rounded-up duration. | Quote dedicated `orchestor/veed-fabric-1.0` for the chosen resolution using the [Orchestor price sheet](https://platform.orchestor.io/pricing) or a confirmed workspace rate. Choose 720p when detail matters and 480p for a smaller preview if acceptable. Check identity and sync with the same criteria. |
| `sync-lipsync-2` | Existing video and replacement speech, each 2–60 s after rounding up. Keep the face and mouth visible throughout. Omit `--duration-seconds`. | Round up the shorter measured input and multiply by the current per-second rate. Match durations and verify that the full line survives. |

Estimate catalog operations using the real input and the [cost guide](core-cost.md). A catalog entry showing only `per_second` leaves the unit rate unresolved. Report it as unquoted unless a rate for the exact operation and workspace billing unit is available. Include TTS character minimums if applicable, any segmentation or edit jobs, timeline render by started minute if takes are joined, and one caption job at the basic rate with a 60-second billing minimum. Include transcription only if planned and quote it by started minute. When evaluating a second model with a sample is required, quote that second take explicitly for the user's approval. You can recommend a route on verified capabilities and price before a render. Mark comparative visual quality unverified until you view comparable approved takes.

```bash
orc estimate kling-avatar-2.0 --input '{"model":"kling-avatar-2.0","image_url":"https://example.com/portrait.png","audio_url":"https://example.com/speech.wav"}' --json --dry-run
```

## Animate or sync

The following commands preview the three routes. Replace sample URLs and job keys after reading [media inputs](core-media-inputs.md). Use one selected route per take. If a requested job is above a limit, cut at sentence boundaries and plan one take per part. For lip sync, use aligned footage and audio. Check the source and each output for the full approved line. Use a separate lip-sync pass on existing footage only when the job calls for it.

```bash
orc video generate --model kling-avatar-2.0 --image-url https://example.com/portrait.png --audio-url https://example.com/speech.wav --idempotency-key presenter-kling-01 --wait --json --dry-run
orc veed fabric --image-url https://example.com/portrait.png --audio-url https://example.com/speech.wav --duration-seconds 8 --resolution 720p --idempotency-key presenter-fabric-01 --json --dry-run
orc video generate --model sync-lipsync-2 --video-url https://example.com/presenter-source.mp4 --audio-url https://example.com/speech.wav --idempotency-key presenter-sync-01 --wait --json --dry-run
```

Fabric returns an ID for polling. Follow the [jobs guide](core-jobs.md) and keep each source, duration, job ID and result together. If the result includes multiple artifacts, identify the playable MP4 before passing a URL to the next stage.

## Join and caption

For one take, use its checked video and audio directly. To join multiple takes, save a timeline with continuous video slots and the matching speech on the main audio axis. Inspect the rendered takes before reusing the approved audio: provider timing may add a short lead or tail. Set exact matching offsets and durations after measuring them. Use up to 20 audio parts per render, or combine the aligned audio locally into a saved WAV. Replace sample URLs with same-workspace saved media. This 16-second example has two 8-second takes.

```bash
printf '%s\n' '{"audio":{"duration_seconds":16,"parts":[{"url":"https://storage.googleapis.com/example-creative-media/pj-files/speech-1.wav","duration":8},{"url":"https://storage.googleapis.com/example-creative-media/pj-files/speech-2.wav","duration":8}]},"video":[{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/take-1.mp4","start":0,"duration":8,"fit":"contain"},{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/take-2.mp4","start":8,"duration":8,"fit":"contain"}],"output":{"width":1920,"height":1080,"fps":30,"format":"mp4"}}' | orc timeline plan --stdin --json --dry-run
```

Save the same body as `timeline.json`, run the read-only plan with actual inputs and without the preview flag, and require a valid plan. Render after confirming the approved quote. Track the returned render job ID.

```bash
orc timeline render --stdin --json --dry-run < timeline.json
```

Time the approved wording to the final audio. Use local alignment or, with a quote, transcribe saved speech using `orc stt transcribe` and correct the result. Keep cues clear of the face. Use the rounded-up measured cut duration. The caption model accepts 2–600 s. If outside its range, plan local burn-in using the reviewed SRT before production. The example shows one cue in an 8-second cut. Pass the complete SRT in `captions.srt`.

```bash
orc stt transcribe --audio-url https://example.com/speech.wav --language-code en --segmentation '{"mode":"sentence"}' --idempotency-key presenter-transcript-01 --json --dry-run
orc video generate --model veed-subtitles --video-url https://example.com/presenter.mp4 --duration-seconds 8 --captions '{"style":"simple","position":"bottom","srt":"1\n00:00:00,100 --> 00:00:02,000\nWelcome to the workshop.\n"}' --idempotency-key presenter-captions-01 --wait --json --dry-run
```

Play the captioned result through the end and record actual duration, dimensions, model, credits, job ID, and any required synthetic-media disclosure.
