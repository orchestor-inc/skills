# Resize an approved ad

## Plan the placement matrix

Use one source revision for the whole pack. Record protected bounding areas for stills and through each video shot, including camera moves, product interaction, and the end card. Record exact pixels, safe area, runtime, encoding, and copy treatment per placement. Share a file only when every mapped row accepts the same dimensions, timing, copy, encoding, and layout. Reuse the master when it already passes.

Generate one new composition for each distinct layout that needs added surroundings. For unsupported ratios, keep an entire compatible master on the exact target canvas using proportional scaling and padding on an approved background. If full bleed is required and protected content cannot be preserved, mark that row blocked.

## Quote the pack

Start with `data.model.pricing` and the [cost guide](core-cost.md). For image expansion, choose the rate for the actual resolution and quality and multiply by unique image master count. For a video reframe, multiply the rate for the chosen resolution by the billable source seconds of each select. An 8 s source sent to two ratios is two jobs × 8 seconds. If the catalog exposes the pricing basis alone, confirm the matching workspace rate from [Orchestor pricing](https://platform.orchestor.io/pricing) or verified operation pricing. Pause on any unpriced required stage.

Local splits, composition, remux, and encoding add zero Orchestor credits. Add paid trim or audio detach per job from the dedicated operation rates when used. If a timeline render is needed, include each distinct render using `orc timeline plan`, which prices by started minute. Quote every selected stage together before any paid work.

## Expand images

Reference the approved clean image. Prompt with the source subject, expansion direction, locked product and packaging, background treatment, and blank copy-safe area. For a nominal 1.91:1 target, create a compatible landscape master, then use proportional scale and padding to finish at 1200 × 628. Pick a resolution that preserves the required detail. Composite intact product pixels from supplied layers when required, then place exact logos and wording in an editor. Request a clean plate when essential copy or artwork cannot be safely separated from a flattened source.

```bash
orc image models get gpt-image-2.6 --json
orc image generate --model gpt-image-2.6 --image-urls https://example.com/approved-clean.png --prompt 'Extend the background above the bottle. Preserve the entire bottle and its packaging. Leave the top third clear for the headline. Keep the original lighting.' --aspect-ratio 4:5 --resolution 2K --num-images 1 --idempotency-key pack-feed-45-01 --wait --json --dry-run
```

## Reframe video

For a long master, split at source cut boundaries and keep each reframe input at most 10 s. Trim locally or use exact trim with a same-workspace source URL. Reframe each select from the original. The catalog lists 3:4, 4:3, 1:1, 9:16, 16:9, and 21:9 at 540p, 720p, or 1080p. Omit explicit duration to follow the input length. For 4:5 and 1.91:1, use an approved contained or padded edit. Keep a timing ledger. Reassemble accepted shots and restore the synchronized original audio and deterministic overlay layers. Reframe supplies no audio. Use contained original shots if the model alters motion or timing and containment is permitted.

```bash
orc video trim --video-url https://example.com/approved.mp4 --start 12 --end 20 --precision exact --audio keep --json --dry-run
orc video models get luma-ray-3.2-reframe --json
orc video generate --model luma-ray-3.2-reframe --video-url https://example.com/select.mp4 --prompt 'Extend the surroundings to square. Preserve the demonstrator, entire product, both hands, and work surface throughout.' --aspect-ratio 1:1 --resolution 1080p --idempotency-key pack-square-shot-02 --wait --json --dry-run
```

Replace sample URLs and keys. Remove the preview flag only after approval. Follow [jobs](core-jobs.md) to retain or recover the original ID. Check the first changed composition before submitting the rest and inspect each select before assembly.

## Encode exact files and write the manifest

Use a local editor to create the exact canvas and place brand and copy layers. This example fits an already composited image to a nominal 1.91:1 canvas. Pick the pad color from the brief. The video example contains the approved source in a 4:5 canvas and keeps its audio if present. Start from a square-pixel master. Use the destination's codecs, frame rate, and size limits. To restore original audio after reframing, use the original as a separate input and map its synchronized audio with the accepted visual track.

```bash
ffmpeg -n -i composed.png -vf 'scale=1200:628:force_original_aspect_ratio=decrease,pad=1200:628:(ow-iw)/2:(oh-ih)/2:color=white,setsar=1' -frames:v 1 export-1200x628.png
ffmpeg -n -i approved.mp4 -map 0:v:0 -map '0:a:0?' -vf 'scale=1080:1350:force_original_aspect_ratio=decrease:force_divisible_by=2,pad=1080:1350:(ow-iw)/2:(oh-ih)/2:color=white,setsar=1' -c:v libx264 -pix_fmt yuv420p -c:a aac -movflags +faststart export-1080x1350.mp4
ffprobe -v error -show_entries stream=width,height,sample_aspect_ratio,codec_name -show_entries format=duration,size -of json export-1200x628.png
```

Open each exported file and apply the [rubric](qa-rubric.md). In `size-manifest.csv` record placement, source revision, modality, ratio, requested and measured pixels, file format and bytes, runtime for video, safe-area source, copy treatment, output URL or path, master and job IDs, cost, status, and gap. Link a folder or ZIP when supported. If exact export is unavailable, label generated masters as previews and mark their placement rows blocked.
