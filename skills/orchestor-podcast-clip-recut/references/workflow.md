# Recut a podcast or interview

## Measure and quote the episode

Measure the original video or audio. Confirm which audio track to use and its offset from picture zero. If there is no matching audio file, extract the original dialogue locally. Use `orc video audio-detach` only if its paid operation fits the source and the quote. Media edit requires a stored workspace video under the operation's 100 MB limit and at most 1,800 s long. An audio-detach range can be at most 900 s. Local preprocessing can handle larger sources. Read [media inputs](core-media-inputs.md) for saved workspace inputs.

Write down the planned clip count, maximum length, framing and caption route. Use the measured source to bound all transcription chunks and derive the full quote before submitting any paid job.

| Quote line | Quantity and source |
| --- | --- |
| Audio extraction | Zero Orchestor credits for a supplied matching track or local extraction. For service extraction, use the Audio Detach (`orchestor/audio-detach-1.0`) flat per-job rate. |
| STT | Use the STT 1.0 (`orchestor/stt-1.0`) operation rate per started source minute. Sum the rounded minutes for each chunk, including overlap. A verified source transcript can be reused. |
| Video trims | Use the Video Trim (`orchestor/video-trim-1.0`) flat per-job rate for each of the 3–5 selects. |
| Audio-only composes | Use the Timeline Compose (`orchestor/timeline-1.0/compose`) flat per-job rate for each select. Include any paid cover art at its image catalog rate. |
| Reframe and captions | Local framing, waveform and caption burn-in add zero Orchestor credits. If using `veed-subtitles`, read `orc video models get veed-subtitles --json` and use the selected preset rate with a 60-second minimum per clip. |

Use the matching operation names in [Orchestor pricing](https://platform.orchestor.io/pricing) for documented USD rates, and confirm the rates for the workspace billing unit. If the subtitle catalog has no rate, use the verified operation rate for the chosen preset or confirm the local editor can burn in captions. Pause if a required price or capability is unavailable. Price additional paid operations before starting and check the total against the budget or approval.

## Transcribe and choose the clips

Prepare audio-only files locally for long recordings. Split into chunks of up to 600 s. A 5 s overlap at a quiet or phrase boundary helps preserve complete sentences. Keep each chunk's exact source offset, measure the duration and record which channel and track were used. The sample below extracts one 595 s chunk for STT from a video and assumes matching audio and picture zero. Choose the actual track and correct for any measured offset. For an audio-only source, supply the source audio file to the same extraction command. Upload the chunks through the [media guide](core-media-inputs.md). Preview each write with `--dry-run` and remove it only for the approved request.

```bash
ffprobe -v error -show_entries format=duration:stream=codec_type,start_time,duration,width,height -of json episode.mp4
ffmpeg -v error -n -ss 0 -i episode.mp4 -t 595 -map 0:a:0 -vn -ac 1 -ar 16000 -c:a pcm_s16le transcript-01.wav
orc stt transcribe --audio-url https://storage.googleapis.com/example-creative-media/pj-files/transcript-01.wav --language-code en --segmentation '{"mode":"sentence"}' --idempotency-key episode-stt-01 --json --dry-run
```

Leave out the language hint if unknown. Repeat for each bounded chunk with a distinct key. Read the returned transcript artifact by job ID. Add the chunk source offset to each word time and deduplicate overlapping words by listening across chunk boundaries. Record full-episode source timestamps and listen to the original around every selected quote. Verify speaker names, quoted numbers and disputed words.

List potential excerpts, then select 3–5 distinct points. Give priority to a meaningful question or claim in the first 1–3 s, one idea that stands alone, and an ending that resolves it. Check the unedited surrounding exchange for a missing qualifier, joke, rebuttal, or referent. Keep the shortest contiguous span that makes sense and fits 20–60 s. If there are fewer than three, report the usable count without padding the set.

| ID | Source in and out | Hook and standalone point | Working title |
| --- | --- | --- | --- |
| 01 | 01:24.200–01:54.200 (30 s) | “Write the decision down.” The guest explains how a decision log prevents repeat debates. | A decision log stops repeat debates |
| 02 | 12:08.000–12:36.000 (28 s) | “Give the task an owner.” The guest explains why shared ownership can hide a missed handoff. | Who owns the next handoff? |
| 03 | 25:41.200–26:19.200 (38 s) | “Start with the error report.” The host explains how to find the first failed step. | Start debugging with the first error |

## Trim and reframe video

Use the stored episode URL if the original meets the Video Trim limits. Otherwise export and upload a bounded local window around each select, preserving speech and recording the window's original source start. Subtract that start from both trim endpoints for the CLI request. Keep the original absolute times in the delivery. Check the trim's actual audio and picture boundaries. The sample uses the unshifted episode source.

```bash
orc video trim --video-url https://storage.googleapis.com/example-creative-media/pj-files/episode.mp4 --start 84.2 --end 114.2 --precision exact --audio keep --json --dry-run
```

Inspect start, end and speaker turns in the returned trim. Keep a portrait source that already frames the speakers. For landscape, place the crop around the active speaker and use changes at natural speaker turns. Keep enough headroom and room for gestures and captions. The example uses a fixed crop for one speaker at the right of a 1920 × 1080 frame. Set the actual crop coordinates and sizes from representative frames. Use a contained portrait layout or a two-speaker split for cross-talk that would lose context if cropped. Maintain the cut clock and original speech through any framing edit.

```bash
ffmpeg -v error -n -i trim-01.mp4 -map 0:v:0 -map 0:a:0 -vf 'crop=594:1056:1020:12,scale=1080:1920,setsar=1' -c:v libx264 -pix_fmt yuv420p -c:a copy -movflags +faststart portrait-01.mp4
```

If FFmpeg or an equivalent editor is unavailable for the planned crop, waveform or precise overlay, resolve the editing route before any paid work. A reframe model with a shorter input limit needs an explicit shot split, a verified reassembly and an updated quote. Preserve the original audio.

## Compose an audiogram for audio-only selects

Extract the exact speech range into a waveform MP4. Generate the waveform from that same audio and preserve the original program track as the export audio. The sample uses clip 01's source times. Prepare a cleared episode cover or typeset the approved show name on a simple still when no cover is supplied. Save the waveform MP4 and the still in the workspace.

```bash
ffmpeg -v error -n -ss 84.2 -i episode.wav -filter_complex '[0:a:0]showwaves=s=1080x960:mode=line:rate=30:colors=white[v]' -map '[v]' -map 0:a:0 -t 30 -c:v libx264 -pix_fmt yuv420p -c:a aac -movflags +faststart waveform-01.mp4
```

Timeline Compose takes one still and one timed video. The audio must be present in the video. The sample stacks the still above the waveform and keeps the MP4's audio. Replace the sample with the saved URLs and actual measured duration.

```bash
orc timeline compose --stdin --json --dry-run <<'JSON'
{
  "operation":"stack",
  "image":{"url":"https://storage.googleapis.com/example-creative-media/pj-files/episode-cover.png"},
  "video":{"url":"https://storage.googleapis.com/example-creative-media/pj-files/waveform-01.mp4","duration":30},
  "layout":{"split":"horizontal","image_region":"top","ratio":0.5,"image_fit":"contain","video_fit":"contain"},
  "output":{"width":1080,"height":1920,"fps":30}
}
JSON
```

Verify the composed MP4 has both tracks and matches the final excerpt boundary. Quote Compose at its own flat rate. Trim and Compose have no CLI wait or idempotency-key flag, so resolve an uncertain submit before retrying. Save all job IDs and use the [jobs guide](core-jobs.md) for status and result.

## Rebase, review and burn in captions

Subtract the final clip's source in-point from each word time. Verify the actual clip's audio origin and adjust any offset or clamped end. Rewrite line breaks for speech phrases while preserving the words and meaning. Listen to names, numbers, accents and overlapping voices. Keep cues as one or two short lines in the output's safe area and away from faces, artwork and platform controls. Aim for 3–5 English words per cue at a natural phrase break and check reading speed in the requested language. Export a UTF-8 SRT for each locked cut.

For local delivery, burn in the SRT in a subtitle-capable editor. This FFmpeg example requires the `subtitles` filter and puts captions near the lower middle of the portrait canvas. Adjust the placement after inspecting faces, artwork and the destination's controls. Use the composed MP4 for the audio-only route.

```bash
ffmpeg -v error -n -i portrait-01.mp4 -vf "subtitles=clip-01.srt:force_style='Alignment=2,MarginV=100,Outline=2'" -c:v libx264 -pix_fmt yuv420p -c:a copy -movflags +faststart clip-01.mp4
```

For service burn-in, quote each clip and pass the actual SRT contents with the measured duration rounded up to a whole second.

```bash
orc video generate --model veed-subtitles --video-url https://storage.googleapis.com/example-creative-media/pj-files/portrait-01.mp4 --duration-seconds 30 --captions '{"style":"simple","position":"center","srt":"1\n00:00:00,200 --> 00:00:02,000\nWrite the decision down.\n"}' --idempotency-key episode-captions-01 --wait --json --dry-run
```

Review every clip with sound and muted at phone size. Compare the start, key words, speaker changes and end against the source. Check the title against the full quote. Record [rubric results](qa-rubric.md) and package the MP4, SRT, title and original source timestamps per clip.
