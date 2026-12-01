# Ad creative review workflow

## Acquire the exact version

Record the file name or source URL, media type, actual duration or dimensions, placement, offer, and expected action. Open an authorized direct image or MP4 or use the attached file locally. For a supported TikTok post, request the provider transcript with the media. For Instagram videos and Reels, omit the transcript switch. Other page URLs need user-authorized playback or a direct media file.

```bash
orc media-imports create --url https://www.tiktok.com/@example/video/7420000000000000000 --get-transcript true --json --dry-run
```

For the free import, remove the preview switch. Keep `media_import_id`. Poll `orc media-imports get IMPORT_ID --json` in the same workspace until `resource_status` is ready and `url` is present. Read any warnings, and open the returned media URL. The transcript may be empty even when the video is ready.

## Inspect before scoring

Play the entire video with audio, then replay it muted at target display size. Look at the first 3 s, offer and product reveal, any on-screen text change, and CTA/end card. For a still, inspect first glance, reading order, and the placement preview. Use supplied placement dimensions and overlays to test ratio and occlusion. Treat a generic mobile preview as an assumption.

If playback tooling is limited, use the following on the actual file. The first command measures duration, size in pixels, and audio stream presence. The next two sample every 0.5 s in the opening and every second throughout the cut. Preview the first displayed frame and the actual final card, including cards shorter than the sampling interval. Seek at cuts and text changes to confirm timestamps, or report that a timestamp is approximate. Open the extracted images in a viewer.

```bash
ffprobe -v error -show_entries stream=codec_type,width,height:format=duration -of json ad.mp4
ffmpeg -i ad.mp4 -t 3 -vf fps=2 -start_number 0 opening-%03d.png
ffmpeg -i ad.mp4 -vf fps=1 -start_number 0 beat-%03d.png
```

Use transcript cues to locate spoken offer and CTA, then compare to the visible frames. Check framing and legibility at target size. If there is no transcript, listen or use a user-supplied transcript with time ranges. Mark missing visuals, sound, or placement facts in the affected rows. Frame samples give limited timing evidence. Report a check as unverified when the sampled evidence cannot establish it.

## Score, rank, and hand off

Use `Check | PASS/FAIL | Evidence | Retest`. Add one concrete observed detail per verdict. For example, `Hook | FAIL | 0.0–3.0 s shows only a logo fade. The product enters at 4.1 s. | Place the product-in-use shot at 0.2 s and replay the first 3 s muted.` For a square image, cite regions such as the lower-right CTA.

Fix a wrong offer, wrong CTA, or product ambiguity first when it blocks the user's objective. Next address the biggest remaining comprehension or access issue, then polish. Group related rows when one edit solves them. If the user asks for new video openings, give the openings skill the removal window and first retained frame. For still variants, give the variations skill the control image, placement, and one variable per variant. Preserve approved offer, CTA, and product reference. Include every selected paid stage in the remake quote and obtain coverage before submission. Open and score each remake with the original rubric if the user requests production.
