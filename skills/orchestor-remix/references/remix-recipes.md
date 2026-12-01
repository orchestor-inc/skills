# Remix recipes

## Import a reference

Use `media-imports create` for public TikTok video posts and Instagram videos or Reels. The import does not accept YouTube or arbitrary hosts. Start with the post URL. The service accepts video up to 300 seconds and 50 MiB. Supply `--source-media-url` only when you have a media URL on the matching platform CDN. The service falls back to the post if it cannot retrieve that URL. Set `--get-transcript` only if you need a TikTok transcript. Instagram ignores it.

Save `media_import_id` from create and pass it to `media-imports get`. Wait for `resource_status: ready` and a nonempty `url`. Keep the source URL, saved URL, and warnings. Inspect the acquired file before reusing it. If the user already supplies a direct HTTPS video file, use it directly for motion when it meets the route requirements.

## List restyle presets

Read `remix restyle-presets` and show the returned IDs, names, and preview URLs. It lists the preset catalog and submits no edit. A preset ID belongs to the restyle operation. Motion-transfer requests use the reference image and optional prompt.

## Transfer motion onto a character

Choose a licensed source of 4–15 seconds and at most 200 MiB. Measure duration from the source file with `ffprobe` when available. Otherwise obtain the duration from the user for the quote. Trim the file itself before transfer if you only need a segment. If you include `--duration`, round the measured duration up to a whole second. The service measures the file when the flag is omitted.

Pass the character image through `--image-urls`. The flag takes a comma-separated list of up to eight HTTPS images. Start with one clear reference that shows the character features expected in the video. Use an optional prompt of up to 10,000 characters to identify the character and what to preserve. Standard Remix defaults to 720p and also supports 480p. Lite is 480p only. Both preserve the source aspect ratio and sound. Use a source with cleared sound or an approved silent version if the original audio cannot be reused.

Use the operation model `orchestor-remix` or `orchestor-remix-lite` for a route-specific quote. The unit is a source second at the selected resolution. Provider frame rounding can raise the billable quantity beyond the rounded file duration. Prefer a returned quote. Lite can reduce cost when 480p meets a request that would otherwise use standard Remix at 720p. Compare current quotes at the same resolution before claiming savings.

## Use Kling motion control

Supply `--image-url`, `--motion-video-url`, and `--duration-seconds` matching the measured duration rounded up. The source starts at 1 second and can run up to 30 seconds with `--character-orientation video`, which follows the reference composition. With `--character-orientation image`, cap the clip at 10 seconds and use the image composition. Use a public HTTPS source at most 100 MB. The optional prompt can be up to 2,000 characters.

Sound from the motion reference is kept by default. Set `--keep-original-sound false` to mute it. Quote the `kling-3-motion-control` operation on the rounded-up measured source seconds. Use the dedicated command's quote if the general video catalog rate is missing or cannot be matched to this route.
