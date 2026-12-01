# Trend remix workflow

## Clear, import, and measure

Record the intended placement and permission for the footage, motion or choreography, any identifiable performer, and the character reference. Confirm scope, including commercial use when relevant, and clear the track independently. A cleared visual clip can be used with an authorized silent version when the original track is uncleared. If the license covers only viewing, ask for a separately cleared performance.

For a public TikTok or Instagram video, preview the import below and remove the preview switch for the free import. Use `orc media-imports get IMPORT_ID --json` with the returned `media_import_id` until `resource_status` is ready and the saved `url` is present. Inspect warnings. Use a direct authorized HTTPS video if the post host is unsupported and the user can share one. The import accepts up to 300 s and 50 MiB. Motion limits are separate.

```bash
orc media-imports create --url https://www.tiktok.com/@example/video/7420000000000000000 --json --dry-run
ffprobe -v error -show_entries stream=codec_type,width,height:format=duration,size -of json source.mp4
```

View the entire selected take. Prefer one subject whose required joints stay visible and a mascot reference with a compatible pose. Write time in/out, first pose, peak action, landing pose, target crop, music status, and caption text. For an 8 s clip, test the subject at 0–2 s, peak action at 2–6 s, and last pose at 6–8 s. Adjust beat boundaries after observing the source. When adding speech, allow about two English words per second as a draft and time a natural read in the chosen language. Time one or two short caption lines per cue after the cut locks.

Cut and mute locally when available. The example selects 8 s starting at second 2, using a source-specific selection. View and measure the new file and upload it through the [media input flow](core-media-inputs.md) when a paid operation needs its URL. Check final crop in a placement preview, including controls over the right and bottom. Confirm all planned operations and local editing capabilities before spending.

```bash
ffmpeg -ss 2 -i source.mp4 -t 8 -map 0:v:0 -an -c:v libx264 -pix_fmt yuv420p -movflags +faststart motion-source.mp4
```

## Select and quote one route

| Stage | Billable basis and source |
| --- | --- |
| Media import and local prep | 0 Orchestor credits. If using a paid prep operation, verify its rate and include it. |
| Standard Remix or Lite | Check the matching resolution row for `orchestor-remix` or `orchestor-remix-lite` on [Orchestor Platform pricing](https://platform.orchestor.io/pricing) in USD workspaces. For measured source seconds `s`, reserve `max(ceil(s), max(81, 4 × ceil(s × 16 / 4) + 1) / 16)` seconds to account for frame rounding. Standard supports 480p and 720p. Lite is 480p only. |
| Kling | Verify `kling-3-motion-control` and the Kling 3 Motion Control operation rate. Multiply the rate by measured source seconds rounded up. Choose video orientation for the full framing or an input longer than 10 s, up to 30 s. |
| Optional restyle | List IDs with `orc remix restyle-presets --json`. The current CLI and hosted MCP expose listing. If a verified apply operation is available in the selected connection, include its rate and constraints and use the approved motion result as input. Omit optional application when unavailable and disclose the omission. A required preset with unavailable application blocks the quote until the user chooses a finish. |
| Music | Count supplied cleared audio at zero. If requesting new instrumental music, read `orc music models get lyria-3-pro --json` and quote the per-audio rate for one job. |
| Vertical mix and render | Local edit at 0 Orchestor credits, or use `orc timeline plan` on the proposed program and take its reserve for the cloud render. Use planned bounds and representative media URLs when the paid motion result is pending. |
| Captions | Local edit at 0 Orchestor credits, or use `orc video models get veed-subtitles --json` and the applicable current style rate. The service accepts 2–600 s, with at least 60 billable seconds. |

Compare like-for-like rate and quality limits. For example, a source that measures exactly 8.0 s may reserve 8.0625 s on standard or Lite. A 22.0 s Kling source reserves 22 s. Use the workspace's actual rate and units. When the available pricing only describes a basis, use the documented workspace operation rate or mark that line unpriced and pause all paid work. The checked quote covers every selected stage.

## Produce and inspect motion

Use exactly one of the motion previews in the skill. Replace the example values with the validated sources and approved length. Set `--duration` on Remix or Lite to the measured source seconds rounded up, or omit it for the service to measure. For Kling, use `--duration-seconds` with the measured seconds rounded up. Prefer video orientation for a vertical reference and explicitly set `--keep-original-sound false` for replacement audio. Provide a clean image and, if necessary, a prompt such as `Preserve [mascot colors, markings and proportions]. Keep [key movement] centered, with [approved background].`

Use the same idempotency key for a retry of the exact request. Save the job ID and wait via `orc jobs status JOB_ID --json`. Fetch via `orc jobs result JOB_ID --json`. Play the entire result and check pose timing, character identity, hands or limbs, and unwanted carryover. If a supported restyle is approved, apply it to the passing clip and check the same rows again.

## Assemble the vertical cut

Use the measured clip and retime any caption and music cues. When no rights-cleared speech is present, use original short on-screen text for the key beat unless the user requests a text-free cut. Subtitle actual speech accurately when retained. Keep exact logo and copy in editing. Preserve the full movement with a contained frame on a 9:16 canvas when cropping would lose the action. Use a 720 × 1280 canvas as a delivery size when suitable and report native motion resolution separately.

### Local finish

For an available FFmpeg installation with subtitle rendering, use the reviewed `captions.srt` and cleared `music.wav` with the accepted `motion.mp4`. The example contains the video, maps only the new bed, applies a conservative caption margin and re-encodes to MP4. Adjust the margin after inspecting the target placement. If retaining cleared speech, mix it with the new bed below speech level in the editor. If delivering silence, omit the music input and audio mapping and use `-an`.

```bash
ffmpeg -i motion.mp4 -stream_loop -1 -i music.wav -map 0:v:0 -map 1:a:0 -vf "scale=720:1280:force_original_aspect_ratio=decrease:force_divisible_by=2,pad=720:1280:(ow-iw)/2:(oh-ih)/2,setsar=1,subtitles=captions.srt:force_style='Alignment=2,MarginV=85'" -af volume=0.55 -shortest -c:v libx264 -pix_fmt yuv420p -c:a aac -movflags +faststart trend-remix.mp4
```

### Cloud finish

Reuse a cleared music URL or preview the new music request when included in the approved plan. Retrieve the music job result before assembling.

```bash
orc music generate --model lyria-3-pro --prompt "Eight seconds of instrumental light percussion at 108 BPM, no vocals, with a clear landing accent" --idempotency-key trend-music-01 --json --dry-run
```

Use a vertical timeline program with same-workspace media URLs. This 8 s example uses silence as the main audio axis and the cleared bed as the soundtrack. For fully silent output, omit `soundtrack`. For a cleared speech track use its saved URL on the audio axis and lower the soundtrack gain. Replan with the actual checked input URLs before rendering. The plan must be valid, cover the measured cut, and fit the approved amount. Preview both requests with the same JSON. Submit the verified plan separately to retrieve the reserve and render once after approval.

```bash
orc timeline plan --stdin --json --dry-run <<'JSON'
{"audio":{"mode":"silence","duration_seconds":8},"video":[{"source_url":"https://example.com/motion-output.mp4","start":0,"duration":8,"fit":"contain"}],"soundtrack":{"url":"https://example.com/cleared-bed.mp3","gain_db":-8,"loop":true,"fade_out_seconds":0.5},"output":{"width":720,"height":1280,"fps":30,"format":"mp4"}}
JSON
orc timeline render --stdin --json --dry-run <<'JSON'
{"audio":{"mode":"silence","duration_seconds":8},"video":[{"source_url":"https://example.com/motion-output.mp4","start":0,"duration":8,"fit":"contain"}],"soundtrack":{"url":"https://example.com/cleared-bed.mp3","gain_db":-8,"loop":true,"fade_out_seconds":0.5},"output":{"width":720,"height":1280,"fps":30,"format":"mp4"}}
JSON
```

Poll the render ID. If cloud captions are in the approved plan, send the rounded-up measured cut duration and full, reviewed SRT contents. The example shows an original text cue on an 8 s cut.

```bash
orc video generate --model veed-subtitles --video-url https://example.com/vertical-cut.mp4 --duration-seconds 8 --captions '{"style":"simple","position":"center","srt":"1\n00:00:00,200 --> 00:00:02,200\nHere comes the spin.\n"}' --idempotency-key trend-captions-01 --wait --json --dry-run
```

Open the final MP4 and compare the result with the selected time window. Measure ratio, duration, and audio again. Check cue timing, branding, and placement. When a local file needs a link, use an authorized output upload or attach the actual file.
