# Landing hero production recipe

## Frame the concept

Open the brand or product files and inspect the page above the fold. Record the visible geometry, finish, colors, allowed use of brand marks and any viewport crops. Draw a copy box on the page mockup or state its side and bounds as percentages of the frame. For example, reserve the left third on a 16:9 desktop frame, place the product on the right, and check that the mobile crop keeps the product outside the mobile copy box. If one crop cannot serve both, plan a separate crop or a mobile poster before quoting.

Write one shot with the opening pose, midpoint and return. For 5 s, start at rest, glide a small distance toward the midpoint at roughly 2.5 s, then ease back to the opening framing by 5 s. Use stable exposure and lighting. Use an approved clean product source or retain the original mark in page HTML or an exact overlay if a rendered mark would have to match exactly.

- Still prompt template. "Use [reference] for [subject]. Preserve [shape, material and finish]. Place it in [position and crop] with [lighting]. Keep [copy box] quiet across [viewports]. Add no new marks or text."
- Motion prompt template. "Begin and end on the supplied framing. Slowly [one camera move] and ease back. Hold [subject geometry, lighting and copy box] stable. No cuts, text, or added objects."

## Quote and produce

Query the image and video catalog. Confirm `image_edit` for references, `image_to_video` and `end_frame` for the clip, and compatible aspect ratio, duration and resolution. From `data.model.pricing` use the applicable reference-image and image-to-video rates and any settings-dependent charges. The initial total is one still plus one clip at the selected duration. Count any second generated clip in the same quote. Check again if the accepted media changes the selected settings or the approved amount.

Use these commands with the current workspace selected. Preview the writes before approval. Substitute the real source and then the accepted still's URL. When using MCP, pass the corresponding schema fields to `generate_image` and `generate_video`.

```bash
orc image models get gpt-image-2.6 --json
orc video models get seedance-2.5 --json
orc image generate --model gpt-image-2.6 --image-urls https://example.com/lamp.jpg --prompt 'Preserve the lamp finish and shade profile. Set it on the right in soft light, leave the left third quiet, and add no lettering.' --aspect-ratio 16:9 --num-images 1 --wait --idempotency-key hero-lamp-still --json --dry-run
orc video generate --model seedance-2.5 --image-url https://example.com/lamp-still.png --end-image-url https://example.com/lamp-still.png --prompt 'Move gently toward the lamp and ease back to the exact first pose. Keep lighting and the left third stable. No cuts or text.' --duration-seconds 5 --aspect-ratio 16:9 --resolution 720p --generate-audio false --wait --idempotency-key hero-lamp-loop --json --dry-run
```

Record the quote and submit the still once. Open the result and check the still rows in the [rubric](qa-rubric.md). With the accepted still as both endpoints, submit the motion job once. A timeout is a lookup by the existing ID. Keep frame inputs separate from video reference inputs.

## Encode and inspect

Use a muted web MP4 if accepted by the destination. Start with the 720p candidate. Compare 1080p only when the displayed subject visibly needs the extra detail. Measure duration, pixel dimensions and bytes on the final export. Reducing bitrate or resolution can save bytes. As a planning approximation, video payload bytes are average video bitrate in bits per second × duration in seconds ÷ 8, plus container overhead. For example, 1.5 Mbit/s for 5 s is about 0.94 MB before overhead. Use the delivered file's measured size for the handoff.

If FFmpeg is available, these local commands encode a 720p H.264 MP4, measure it, and extract frame zero for a JPEG poster. Use the clip's approved local copy as `hero-source.mp4`. Use different output names when comparing candidates.

```bash
ffmpeg -i hero-source.mp4 -an -vf scale=-2:720 -c:v libx264 -pix_fmt yuv420p -crf 23 -movflags +faststart hero-web.mp4
ffprobe -v error -show_entries stream=codec_type,width,height:format=duration,size -of json hero-web.mp4
ffmpeg -i hero-web.mp4 -frames:v 1 -q:v 3 -update 1 hero-poster.jpg
```

Run the exported clip in repeat for at least two cycles and inspect the last few and first few decoded frames for motion direction, framing, exposure and any repeated hold. Compare the poster with the opening frame at the same crop and color. Use the accepted still when it matches. If the opening changed, extract frame zero from the final video and compare again. Use an efficient site-supported format for the poster.

Check the actual desktop and mobile copy boxes, with the real headline and CTA overlay where available. Deliver the muted video and poster. If page integration is part of the brief, include the tested crop or focal position and use the poster for reduced motion.
