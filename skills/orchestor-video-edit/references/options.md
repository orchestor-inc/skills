# Edit options

## Upscale

Use the dedicated upscale command for `1080p`, `2K`, or `4K`. This request body uses `fast`, the default tier. Its other tier values are `standard` and `pro`. The service uses the measured source FPS, clamped to 24–120 fps, for the pricing band (up to 30, over 30 through 60, or over 60).

```json
{"video_url":"https://example.com/clip.mp4","duration_seconds":8,"resolution":"4K","enhancement_tier":"fast"}
```

Use `topaz-video` only when the requested controls call for the precision model. Pass this object as `--upscale`. `factor` is 1–4 and `fps` is 16–60. `Proteus` is the default preset. A factor of 1 with an FPS change keeps the size.

```json
{"factor":2,"fps":30,"model":"Proteus"}
```

## Background removal

Pass this object as `--background` with `sam-3.1-video`. Identify the subject in `--prompt`, especially if several subjects appear. `cutout` applies the mask to the video and `mask` returns the mask video itself.

```json
{"output":"cutout"}
```

## Captions

Pass this object as `--captions` with `veed-subtitles`. `style` is required. Basic examples include `simple` and `plain`. `glass` and `fusion` are dynamic examples. Use `top`, `center`, or `bottom` for position and `none`, `min`, `mid`, or `max` for shadow. Supply approved text in `srt` (up to 100,000 characters) or omit it to transcribe the source. Captions use 1080p.

```json
{"style":"simple","position":"bottom","shadow":"min"}
```

## Reframe

Use top-level fields with `luma-ray-3.2-reframe`. Aspect ratios are 3:4, 4:3, 1:1, 9:16, 16:9, and 21:9. Resolutions are 540p, 720p, and 1080p. The prompt is required and can be up to 6,000 characters. Check subject placement through the clip.

```json
{
  "model":"luma-ray-3.2-reframe",
  "video_url":"https://example.com/clip.mp4",
  "aspect_ratio":"9:16",
  "resolution":"720p",
  "prompt":"Keep the actor centered and preserve the scene."
}
```

## Filter

Send the same video URL and operation list to the check and create steps. Apply up to eight `ops` in order. Use `dim.amount` greater than 0 and at most 1. Use normalized `x`, `y`, `width`, and `height` for `crop`. Keep the rectangle inside the frame. If using `filtergraph`, limit it to supported pixel filters and resolve any diagnostics before encoding.
