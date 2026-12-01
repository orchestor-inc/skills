# Produce a music video

## Measure the track and mark the edit

Confirm the user can synchronize the recording and composition for this release. Use the cleared mix from the user or a commissioned original. Keep the license or source confirmation with the run ledger. Read [media inputs](core-media-inputs.md) before uploading media.

```bash
ffprobe -v error -show_entries format=duration:stream=codec_type,duration -of json song.wav
```

Check the measured audio stream and listen to the head and tail. Play with a waveform or timeline marker view. Mark the first audible beat, section entries, downbeats, and strong accents against the actual recording. Estimate tempo locally if useful and verify it by ear. A pickup, silence, tempo change or syncopation makes a constant BPM grid unreliable. Mark instrumental sections by what you hear. Keep source timestamps and subtract the selected in-point for edit times. Quantize visual boundaries to the nearest output frame. Keep the song at its original speed.

This example uses a measured 15 s excerpt starting at zero. Replace the times with the song's verified boundaries.

| Shot | Section and edit range | Accent and visual | Billable motion |
| --- | --- | --- | --- |
| 01 | Intro, 0–4.0 s | First downbeat. Wide skyline with a folded red kite. | 4 s |
| 02 | Verse, 4.0–9.5 s | Vocal entry. Follow the same kite unfolding in a side view. | 6 s |
| 03 | Chorus, 9.5–15.0 s | Percussion entry. Open to a wide climb. | 6 s |

Choose one visual concept and a reference key for the grade, texture, subject traits, and framing. Keep a fixed suffix, such as “Red paper kite, deep blue dusk, fine paper texture, warm window lights, no lettering.” Reuse the key for every shot. Mark any planned evolution, such as wider framing at the chorus. Split long sections on accents if a single source would exceed the model's duration limit.

## Quote the full edit before ordering anything

| Stage | Quantity and source |
| --- | --- |
| Original music when requested | Planned takes × the per-audio rate in `orc music models get lyria-3-pro --json`. A supplied cleared track adds zero generation jobs. |
| Style key and shot stills | Check `orc image models get gpt-image-2.6 --json`. Count one key plus each new shot still at the rate for its operation and settings. |
| Motion | Check `orc video models get seedance-2.5 --json`. Apply the image-to-video rate at the chosen settings to every generated second. The example quotes 16 seconds even though the cut runs 15. |
| Render | Use `orc timeline plan --stdin --json` and its `estimated_credits` or `estimated_usd` and `billable_minutes`. Use representative workspace URLs and bounded slot lengths for the initial plan. |

For a new song, make an original cue brief with requested runtime, tempo, structure, instrumentation and vocal policy. Quote the visual plan at a stated maximum using a cap on output length, shot count and generation seconds. Request approval once for all stages. The music prompt's length is a request. Measure the returned take. If it exceeds the approved bounds, use a musical excerpt only when authorized, or revise the quote before ordering visuals. If a required rate is unavailable, pause before any paid stage.

## Produce the song and animate checked stills

Use the same original music brief as the background-music workflow. Preview each submission with `--dry-run`. Replace sample sources, settings and keys. Remove the preview flag only for approved submissions. After an accepted song job, wait by its saved ID, fetch the audio, then replace provisional section markers and check the remaining cap.

```bash
orc music generate --model lyria-3-pro --prompt 'Original instrumental cue, about 15 seconds at 96 BPM. Sparse four-second intro, a verse with a steady pulse, then a brighter chorus and clean ending. No vocals.' --idempotency-key kite-song-01 --json --dry-run
orc image generate --model gpt-image-2.6 --prompt 'Reference still showing a folded red kite on a rooftop, landscape framing. Red paper kite, deep blue dusk, fine paper texture, warm window lights, no lettering.' --aspect-ratio 16:9 --num-images 1 --idempotency-key kite-style-01 --wait --json --dry-run
orc image generate --model gpt-image-2.6 --image-urls https://example.com/kite-style.png --prompt 'Reuse the kite and lighting from the reference. Side view as the kite begins to unfold. Red paper kite, deep blue dusk, fine paper texture, warm window lights, no lettering.' --aspect-ratio 16:9 --num-images 1 --idempotency-key kite-still-02 --wait --json --dry-run
orc video generate --model seedance-2.5 --image-url https://example.com/kite-still-02.png --prompt 'The kite unfolds in one smooth movement. Track it from the side at a constant distance. Red paper kite, deep blue dusk, fine paper texture, warm window lights, no lettering.' --duration-seconds 6 --aspect-ratio adaptive --resolution 720p --generate-audio false --idempotency-key kite-motion-02 --wait --json --dry-run
```

For each shot, prompt for the subject, pose, visible motion, camera movement and fixed suffix. Frame the still to the output ratio and inspect it before animating. For Seedance 2.5, verify image-to-video settings and choose a supported source duration at least as long as the intended slot and source offset combined. Inspect motion endpoints and measure the usable part. Record every saved URL and job ID by shot.

## Render against the cleared mix

Save the program as `music-video.json`. Use returned workspace URLs. The song is the main audio axis, with `source_in` set to the agreed excerpt start if needed. This example uses hard cuts and has no secondary soundtrack. Check that source lengths cover all slots without loops or held frames. For vertical delivery adjust both the shot framing and output dimensions.

```json
{
  "audio": {"url":"https://storage.googleapis.com/example-creative-media/pj-files/song.wav","duration_seconds":15,"source_in":0},
  "video": [
    {"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/shot-01.mp4","start":0,"duration":4,"fit":"cover"},
    {"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/shot-02.mp4","start":4,"duration":5.5,"fit":"cover"},
    {"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/shot-03.mp4","start":9.5,"duration":5.5,"fit":"cover"}
  ],
  "output":{"width":1920,"height":1080,"fps":30,"format":"mp4"}
}
```

```bash
orc timeline plan --stdin --json --dry-run < music-video.json
orc timeline render --stdin --json --dry-run < music-video.json
```

Remove `--dry-run` from plan for an actual read-only estimate. Require `valid: true` and resolve warnings. The plan checks timing and structure. Verify media availability and lengths separately. Submit the same actual program once after checking budget. Render has no CLI idempotency key or wait flag. Save the ID, poll status and fetch the result using the [jobs guide](core-jobs.md). Watch the whole MP4 and review the cuts against the marker times. Record [rubric results](qa-rubric.md).
