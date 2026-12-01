# Produce a faceless explainer

## Script and timing

Record the topic, audience, approved claims with sources, language, delivery ratio, narrator, and music choice. Open with the question or surprising fact, show how it works, and give one takeaway. Give each scene one visual action that explains its line.

| Scene | Slot | Spoken line | Count | Visual |
| --- | --- | --- | --- | --- |
| 01 | 0–10 s | A cloud begins when moist air rises and cools. As the air cools, it can hold less water vapor, so some of that vapor condenses into tiny droplets. | 28 | Show warm air rising and cooling. |
| 02 | 10–20 s | Tiny droplets form around specks of dust or salt. When enough droplets gather, they scatter light and become the white shape we see from the ground. | 26 | Zoom into droplets collecting around particles. |

Count whitespace-separated spoken words in English after expanding numerals and abbreviations as spoken. Record the count for every line before TTS. Use the 2.6–3.0 words per second planning band for a shorter final slot, rounding to whole words. For Japanese, read aloud at a natural pace instead of counting space-separated tokens. Preserve the user's total runtime. When a very short remainder cannot carry a complete thought, distribute its time across adjacent scenes and scale their word bounds. Aim for a short breath at each cut.

## Quote the full cut

Use the [cost guide](core-cost.md). Run `orc tts models get` and `orc image models get` for the proposed models. Count billable characters for each separate TTS call. Quote animation at the image-to-video rate for the chosen settings and duration. For `orc music generate-default` use the Music 1.0 (`orchestor/music-1.0`) flat per-job rate in the workspace billing unit. Use [Orchestor pricing](https://platform.orchestor.io/pricing) for supported USD rates. Reused cleared music adds no generation job.

For the initial timeline estimate, use the planned slot durations and sample media URLs in the program below. The read-only plan checks program structure and reports the reserve. Recheck it with actual URLs and measurements before rendering. Include `veed-subtitles` at the basic rate for at least 60 billable seconds (2–600 s of source). If the planned caption source falls outside that range or the rate is unavailable, check whether local burn-in with a subtitle-capable editor can deliver the same approved captions. Include that route at zero Orchestor credits when feasible, or pause for a verified quote.

All write examples use `--dry-run`. Replace the sample media, text, settings, and keys with the approved values. Remove `--dry-run` for the corresponding approved submission only. Use the [jobs guide](core-jobs.md) for commands that return an ID without waiting.

## Narration and music

Read `voice_family` from `orc tts models get`. Query `orc tts voices list` by family and language, then verify language and model support. Offer a brief choice using real voice IDs if the user has no preference. Keep that voice, model, and delivery throughout. The example uses a catalog voice for Japanese.

```bash
printf '%s\n' '{"model":"qwen-audio-3.0-tts","transcript":"空気が上昇すると冷え、水蒸気の一部が小さな水滴になります。","voice":{"id":"Ono_Anna"},"language":"ja"}' | orc tts generate --stdin --wait --idempotency-key cloud-voice-01 --json --dry-run
orc music generate-default --prompt 'About 20 seconds of quiet instrumental piano, no vocals, a steady unobtrusive bed for spoken narration.' --idempotency-key cloud-bed-01 --json --dry-run
```

Listen to each take and measure its file and speech boundaries with a player or `ffprobe` plus an audible check. Record when speech begins and ends. Shorten or simplify a rushed line and repeat the word-count check where applicable. If needed, revise the cut within the approved total or use a measured rewrite for the affected line and log the exception. Preserve natural speech speed. Pad an accepted short take with silence to its slot length in an audio editor. With a user recording, measure the approved lines and align the scene starts to that recording.

## Style and motion

Build each image prompt from `[subject and visible action], [framing], [unchanged style suffix]`. In this example the suffix is “Flat vector diagram, navy outlines and pale blue accents on off-white, no text.” Use the user's style reference for each still if available. Otherwise check the first still and reuse that accepted image as the style reference. Keep the appearance fixed and change the scene action. If a product photo exists, pass it as the product reference alongside the style reference when supported. Overlay exact text and logos later.

Animate a checked still when motion explains a process. The accepted still carries the style into the video as its opening frame. Specify subject motion and camera motion independently and repeat the locked suffix. Use the supported duration closest to the slot at or above its length, then trim in the timeline. Leave a still in the slot when it already explains the line.

```bash
orc image generate --model gpt-image-2.6 --prompt 'Wide view of warm air rising above a lake. Flat vector diagram, navy outlines and pale blue accents on off-white, no text.' --aspect-ratio 16:9 --num-images 1 --idempotency-key cloud-still-01 --wait --json --dry-run
orc image generate --model gpt-image-2.6 --prompt 'Close view of droplets forming around particles. Flat vector diagram, navy outlines and pale blue accents on off-white, no text.' --image-urls https://example.com/cloud-style-key.png --aspect-ratio 16:9 --num-images 1 --idempotency-key cloud-still-02 --wait --json --dry-run
orc video generate --model seedance-2.5 --image-url https://example.com/cloud-still-02.png --prompt 'Tiny blue droplets form around fixed particles. Locked camera. Flat vector diagram, navy outlines and pale blue accents on off-white, no text.' --duration-seconds 10 --aspect-ratio 16:9 --generate-audio false --idempotency-key cloud-motion-02 --wait --json --dry-run
```

## Render and caption

Save the program as `timeline.json`. Use workspace media URLs, consecutive visual slots, and measured audio. This example assumes each voice part is padded to exactly 10 s. The `audio.parts` limit is 20. Join larger sets locally to one saved audio file and use `audio.url` for that file. The output length comes from `audio.duration_seconds`. Start the music bed at a low level and listen for speech clarity. Use 1080 × 1920 for a vertical cut.

```json
{
  "audio":{"duration_seconds":20,"parts":[
    {"url":"https://storage.googleapis.com/example-creative-media/pj-files/voice-01.wav","duration":10},
    {"url":"https://storage.googleapis.com/example-creative-media/pj-files/voice-02.wav","duration":10}
  ]},
  "video":[
    {"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/scene-01.png","start":0,"duration":10,"fit":"contain"},
    {"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/scene-02.mp4","start":10,"duration":10,"fit":"contain"}
  ],
  "soundtrack":{"url":"https://storage.googleapis.com/example-creative-media/pj-files/bed.wav","gain_db":-18,"loop":true,"fade_out_seconds":1,"duck_db":6},
  "output":{"width":1920,"height":1080,"fps":30,"format":"mp4"}
}
```

```bash
orc timeline plan --stdin --json --dry-run < timeline.json
orc timeline render --stdin --json --dry-run < timeline.json
```

Run the plan without the preview flag for the actual preflight. Require `valid: true`, resolve warnings, and render the same body. Render has no CLI wait or idempotency flag. Save the returned ID and track that render.

Write SRT cues with measured start and end times from the locked cut and the exact accepted words. Correct spellings and names. Check readable line breaks and avoid covering an essential diagram. The example shows one cue for a 20-second cut. Supply the full reviewed SRT string as JSON, with newlines escaped. Keep the SRT if the user needs editable captions.

```bash
orc video generate --model veed-subtitles --video-url https://example.com/cloud-cut.mp4 --duration-seconds 20 --captions '{"style":"simple","position":"bottom","srt":"1\n00:00:00,200 --> 00:00:02,600\nA cloud begins when moist air rises.\n"}' --idempotency-key cloud-captions-01 --wait --json --dry-run
```
