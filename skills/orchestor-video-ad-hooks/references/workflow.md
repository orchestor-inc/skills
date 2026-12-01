# Produce a controlled set of video ad openings

## Measure and lock the baseline

Open the source and record measured duration, dimensions, frame rate, first retained frame at 3 s, speech, burned-in copy, product markings, score and disclosures. Check both sides of the join. If 3 s cuts through a required beat, get a clean master or one approved boundary for every variant. If the source is only a brief, storyboard the same body from the first product beat through the CTA. Assign each body shot a reference, duration, and one action. Build the stills and clips with the referenced-image and motion commands below. Record or synthesize the approved body narration once. Add supplied exact end-card artwork in editing. Save those clips and the common mix as fixed inputs, or flatten the body once if the source needs preassembly. Quote any preassembly and reuse its result across all variants.

Record a baseline such as `H00` for comparison and stable IDs `H01`–`HNN` for the requested deliverables. For a new brief, use one planned opening as the control if there is no separate existing ad.

| ID | Hook type | Change | Opening | Locked source and settings |
| --- | --- | --- | --- | --- |
| H01 | Demonstration | Visual only, cap close-up | 0–3 s, original words and mix | Original body from 3 s, original CTA and disclosures, same ratio and FPS for the set |
| H02 | Demonstration | Visual only, overhead cap view | 0–3 s, same words and mix | Same body and export settings as H01 |
| H03 | Demonstration | Visual only, side cap view | 0–3 s, same words and mix | Same body and export settings as H01 |

One axis per test. For a visual test, carry the identical opening copy, timing, and audio even when replacing the picture. For a line test, keep the visual and audio bed fixed and swap only the approved line and any caption of that line. For a hook-type test, choose one implementation channel and vary the premise within it. For example, change a spoken demonstration line to a question with the shot and sound bed fixed. If a concept requires simultaneous visual and copy changes, propose a separate exploration.

Hook types that work within one channel include a question about a visible use, a directly shown demonstration, an approved claim with its qualifier, or a point of view framed around a real use case. Use a number or authority cue only with evidence. For a visual channel, an unexpected angle or an immediate close-up can change the opening without changing the line.

For spoken hooks, aim for 4–7 English words in about 1.3–2 s within the 3 s opening. Start speech close to the first action and use the remainder for the visible handoff. Time other languages with the actual recording. Use the source ratio by default. When creating a baseline, use 1080 × 1920 for vertical, 1920 × 1080 for wide, or 1080 × 1080 for square as the placement calls for. Keep all variants at the same compatible frame rate. Confirm any conversion up front if the source rate falls outside 24, 25, 30, and 60 fps.

## Quote and produce the openings

Quote the one-time body preparation, audio extraction, N complete renders, and only the stills, motion, TTS, and text operations each axis requires. Use [cost](core-cost.md) for catalog rates and the current dedicated Audio Detach rate if using it. Price full generation seconds, even when only 3 s will be used. Check the expected or actual timeline program for each cut and use its estimate. Hold paid work if a required stage cannot be quoted.

Use authorized existing opening footage when it meets the test. Use a product still directly or animate it when motion is needed. A visual prompt can follow “[single visual change] in the first moment. Preserve [product details], [framing constraints] and [end posture]. No generated overlays.” Recreate approved opening copy with the same styling and timing on a clean source. Apply exact text with a deterministic editor and follow [media inputs](core-media-inputs.md) to save its output.

The commands below preview the most common production branches. Run only the branches approved in the plan. Replace the sample media and keys with actual inputs.

```bash
orc image generate --model gpt-image-2.6 --prompt 'Overhead close-up of the original bottle cap. Preserve the geometry, color and markings from the source. No new overlay text.' --image-urls https://storage.googleapis.com/example-creative-media/pj-files/cap.png --aspect-ratio 9:16 --num-images 1 --idempotency-key hook-h02-still --wait --json --dry-run
orc video generate --model seedance-2.5 --prompt 'Start tightly on the original cap. Locked camera and visible closing action. Preserve bottle details. No overlays or captions.' --image-url https://storage.googleapis.com/example-creative-media/pj-files/h02-still.png --aspect-ratio 9:16 --resolution 720p --duration-seconds 4 --generate-audio false --idempotency-key hook-h02-motion --wait --json --dry-run
orc tts generate --model qwen-audio-3.0-tts --transcript 'このキャップ、見て。' --voice '{"id":"Ono_Anna"}' --language ja --idempotency-key hook-h03-speech --wait --json --dry-run
orc video audio-detach --video-url https://storage.googleapis.com/example-creative-media/pj-files/original-ad.mp4 --export-format wav --json --dry-run
```

Trim with timeline `source_in` and `duration`. Choose a clean 3 s picture interval with complete action and usable handoff. For a visual-only test, extract any original audio once and reuse it whole. For a line test, prepare a 3 s opening mix from the authorized dialogue and unchanged music or effects stems. If background audio cannot be isolated, request stems or use a visual test with approval. Align the opener mix and original body at the agreed source boundary and verify continuity by listening. If local editing is available, here is a 100 ms speech-in example. Use an exactly 3 s excerpt of the unchanged bed and a line that ends before the join. Set stem levels once across the line test and check peaks before saving the resulting WAV to the workspace.

```bash
ffmpeg -i opening-bed.wav -i h01-line.wav -filter_complex '[0:a]atrim=duration=3,asetpts=PTS-STARTPTS[bed];[1:a]asetpts=PTS-STARTPTS,adelay=100:all=1[voice];[bed][voice]amix=inputs=2:duration=first:normalize=0[mix]' -map '[mix]' -c:a pcm_s16le h01-opening-mix.wav
```

## Plan and render each full export

For an 18 s master, the opening slot occupies 0–3 s and the original video resumes at source time 3 with a 15 s slot. The example uses the full saved audio for a picture-only test. For a line test replace the `audio` object with ordered parts, first the 3 s opening mix, then the retained mix with `source_in: 3` and `duration: 15`. Use saved audio URLs there. For an intentionally silent master, set `audio` to `{"mode":"silence","duration_seconds":18}`. For a newly built body clip beginning at its own 0 s, keep timeline `start: 3` and use `source_in: 0` on the body.

Use the same body for the preview and final run of each variant. Remove the preview switch from plan to get the validator result and quote. Require a valid plan and a covering budget or approval before removing it from render.

```bash
orc timeline plan --stdin --json --dry-run <<'JSON'
{"audio":{"url":"https://storage.googleapis.com/example-creative-media/pj-files/original-mix.wav","duration_seconds":18},"video":[{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/h01-open.mp4","start":0,"duration":3},{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/original-ad.mp4","start":3,"source_in":3,"duration":15}],"output":{"width":1080,"height":1920,"fps":30,"format":"mp4"}}
JSON
orc timeline render --stdin --json --dry-run <<'JSON'
{"audio":{"url":"https://storage.googleapis.com/example-creative-media/pj-files/original-mix.wav","duration_seconds":18},"video":[{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/h01-open.mp4","start":0,"duration":3},{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/original-ad.mp4","start":3,"source_in":3,"duration":15}],"output":{"width":1080,"height":1920,"fps":30,"format":"mp4"}}
JSON
```

Replace only the axis-dependent input values for each variant. Record its render job ID and retrieve the original result after a timeout. Inspect each full MP4 and fill in the final ID, hook type, change, and URL matrix. Check shared content around the join and at the last frame. Keep the control, opening retention metric, and comparable campaign conditions in the handoff.
