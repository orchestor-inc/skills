# Video models

Use `seedance-2.5` by default for new clips, photo animation, and first/last-frame work. It lists 4–30 seconds, 480p–1080p, and support for image, video, and audio references. The catalog listed 7 credits per second for text-to-video and 7.25 for image-to-video.

For lower-cost text-to-video, use `veo-3.1-lite` when 4, 6, or 8 seconds at 720p or 1080p fits. It listed 1.75 credits per second and supports generated audio. For an opening image, ending image, or reference media, choose a model whose capability flags enable those inputs.

Check the live model details. Use `operation_settings` where present. Duration, ratio, resolution, audio, and reference inputs can vary by operation. Use the matching live price before you quote.

```bash
orc video models list --json
orc video models get seedance-2.5 --json
orc video models get veo-3.1-lite --json
```

## Catalog snapshot

The snapshot is from December 1, 2026. Use cases are based on the listed operations. Reference counts in parentheses are catalog limits. Rates are credits per second for the stated operation. An unlisted rate requires a successful estimate or another verified price before submission.

### Generation

| Model ID | Use | Key capabilities and limits | Pricing |
| --- | --- | --- | --- |
| `seedance-2.5` | Default for new clips, photo animation, or two keyframes | text, first frame, end frame, refs image (30)/video (10)/audio (50), 50 refs total. generated audio. `480p`, `720p`, `1080p`. 4–30 s | 7 text. 7.25 first frame |
| `magi-2` | 1080p clips with reference media or a start/end frame pair | text, first frame, end frame, refs image (10)/video (5)/audio (5). generated audio. `1080p`. 4–30 s | 2.5 |
| `seedance-2-mini` | Lower-cost generation with frames or reference media | text, first frame, end frame, refs image (9)/video (3)/audio. generated audio. `480p`, `720p`. 4–15 s | 1.75 |
| `seedance-2` | Generation with frames or reference media, including a 4K option | text, first frame, end frame, refs image (9)/video (3)/audio. generated audio. up to `4k`. 4–15 s | 5.15 |
| `seedance-2-fast` | 480p or 720p generation with frames or references | text, first frame, end frame, refs image (9)/video (3)/audio. generated audio. `480p`, `720p`. 4–15 s | 3.8 |
| `kling-3` | Text prompts at up to 4K | text. generated audio. `720p`, `1080p`, `4k`. 3–15 s | 4.5 |
| `wan-3.0` | Longer clips from text, frames, or references | text, first frame, end frame, refs image (10)/video (5)/audio. generated audio. `480p`, `720p`, `1080p`. 2–30 s | 2.4 |
| `grok-imagine-video-1.5` | Short clips with image and audio guidance | text, first frame, refs image (7)/audio. generated audio. `480p`, `720p`, `1080p`. 1–15 s | 2.4 |
| `minimax-h3` | Text, keyframe, or reference clips with a 2K option | text, first frame, end frame, refs image (9)/video (3)/audio. generated audio. `2k`, `768p`. 4–15 s | 2.75 |
| `minimax-h3-max` | Short clips from text or an opening and closing frame | text, first frame, end frame. generated audio. `480p`, `768p`. 5–15 s | 1.75 |
| `minimax-h3-lite` | Silent 480p or 768p clips from text, images, or references | text, first frame, end frame, refs image (9)/video (3)/audio (3). silent. `768p`, `480p`. 4–15 s | Rate unlisted |
| `minimax-h3-highspeed` | Silent 480p or 768p clips from text, images, or references | text, first frame, end frame, refs image (9)/video (3)/audio (3). silent. `768p`, `480p`. 4–15 s | Rate unlisted |
| `wan-2.5-fast` | Clips from a still with operation-specific settings | text, first frame, lip sync. silent. 3–10 s for first-frame clips | 2.35 first frame |
| `gemini-omni-flash-1.1` | Short wide or vertical clips with frame guidance | text, first frame, end frame. generated audio. up to `4K`. `16:9`, `9:16`. 3–10 s | Rate unlisted |
| `gemini-omni-flash-1.2` | Wide or vertical clips with frame guidance up to 15 seconds | text, first frame, end frame. generated audio. up to `4K`. `16:9`, `9:16`. 3–15 s | Rate unlisted |
| `vidu-q4` | Photo animation with up to 4K output | first frame. generated audio. up to `4k`. 3–16 s | Rate unlisted |
| `vidu-q4-reference` | Clips from image and audio references with up to 4K output | refs image (15)/audio (3). generated audio. up to `4k`. 3–16 s | Rate unlisted |
| `veo-3.1` | Wide or vertical clips with frames or image/video references | text, first frame, end frame, refs image (3)/video (1). generated audio. `720p`, `1080p`, `4k`. `16:9`, `9:16`. 4, 6, 8 s | 13.75 |
| `veo-3.1-fast` | Lower-priced Veo route with first/last frames and references | text, first frame, end frame, refs image (3)/video (1). generated audio. `720p`, `1080p`, `4k`. `16:9`, `9:16`. 4, 6, 8 s | 5.1875 |
| `veo-3.1-lite` | Lower-cost text-to-video default, with audio available | text. generated audio. `720p`, `1080p`. `9:16`, `16:9`. 4, 6, 8 s | 1.75 |
| `kling-4` | Longer silent clips from text or still frames | text, first frame, end frame. silent. `720p`, `1080p`. 3–30 s | 4.65 |
| `kling-4-omni` | Silent clips from image, video, or audio references | refs image (10)/video (5)/audio (3). silent. `720p`, `1080p`. 3–30 s | Rate unlisted |
| `minimax-02-fast` | Photo animation | first frame. Duration unlisted | Rate unlisted |
| `minimax-02` | Generate a scene from text or an opening image | text, first frame. Duration unlisted | Rate unlisted |
| `wan-2.2` | Clips from text or an opening image | text, first frame. Duration unlisted | Rate unlisted |
| `wan-2.2-fast` | Clips from text or an opening image on the fast variant | text, first frame. Duration unlisted | Rate unlisted |
| `kling-4-0-flash` | Silent wide, square, or vertical clips | text, first frame. silent. 3–20 s | Rate unlisted |
| `flux-3-video` | HD or FHD clips from text or frame inputs | text, first frame, end frame. generated audio. `hd`, `fhd`. 5–20 s | Rate unlisted |
| `kling-2.5-turbo` | Five- or ten-second clips with optional ending frame | text, first frame, end frame. generated audio. `720p`, `1080p`. 5, 10 s | 2.45 |
| `wan-2.7` | Clips from text with optional audio | text. generated audio. `720p`, `1080p`. 2–15 s | 3.1 |
| `wan-2.6` | Clips from text or one opening image with optional audio | text, first frame. generated audio. `720p`, `1080p`. 2–15 s | 2.4 |
| `wan-2.5` | Five- or ten-second clips from text with optional audio | text. generated audio. `480p`, `720p`, `1080p`. 5, 10 s | 2.75 |
| `seedance-pro` | Short clips with text or a first/last frame pair | text, first frame, end frame. `480p`, `720p`, `1080p`. 2–12 s | 1.8 |
| `seedance-pro-fast` | Lower-priced text or first-frame clips | text, first frame. `480p`, `720p`, `1080p`. 2–12 s | 0.75 |
| `grok-imagine-video` | Short clips with image or video references | text, first frame, refs image (5)/video (1). generated audio. `480p`, `720p`. 1–15 s | 2.45 |
| `grok-imagine-video-1.5-lite` | Lower-priced text or opening-frame clips | text, first frame. generated audio. `480p`, `720p`, `1080p`. 1–15 s | 1.05 |
| `vidu-q3-pro` | Short clips with optional first and last frames | text, first frame, end frame. generated audio. `540p`, `720p`, `1080p`. 1–16 s | Rate unlisted |
| `vidu-q3-turbo` | Short clips including a lower-resolution text or photo mode | text, first frame, end frame. generated audio. up to `1080p`. 1–16 s | Rate unlisted |
| `vidu-q3` | Frame-driven clips or image-reference clips | text, first frame, end frame, refs image (7). generated audio. `540p`, `720p`, `1080p`. 1–16 s | Rate unlisted |
| `vidu-q3-mix` | Mix up to four image references in a clip | refs image (4). generated audio. up to `1080p`. 1–16 s | Rate unlisted |
| `pixverse-c1` | Short clips with first/last frames in several ratios | text, first frame, end frame. generated audio. up to `1080p`. 1–15 s | Rate unlisted |
| `pixverse-v6` | Short clips with first/last frames and audio support | text, first frame, end frame. generated audio. up to `1080p`. 1–15 s | Rate unlisted |
| `heygen-video-1` | Text, photo, or reference-driven clips up to 2K | text, first frame, refs image (9)/video (3)/audio. generated audio. up to `2k`. 5–15 s | Rate unlisted |
| `kling-2.6` | Five- or ten-second clips from text or frames | text, first frame, end frame. generated audio. `720p`, `1080p`. 5, 10 s | 4.85 |
| `kling-3-turbo` | Text or first-frame clips on the Turbo variant | text, first frame. Duration unlisted | Rate unlisted |
| `kling-3-omni` | Text or first-frame clips on the Omni variant | text, first frame. Duration unlisted | Rate unlisted |
| `hailuo-2.3` | Six- or ten-second wide clips from text or a photo | text, first frame. `1080p`. `16:9`. 6, 10 s | Rate unlisted |
| `hailuo-2.3-fast` | Photo animation on the fast variant | first frame. Duration unlisted | Rate unlisted |
| `happy-horse-1.0` | Text or photo clips in wide and vertical formats | text, first frame. `720p`, `1080p`. 3–15 s | Rate unlisted |
| `happy-horse-1.1` | Wide or vertical clips with image references | text, first frame, refs image. `720p`, `1080p`. 3–15 s | Rate unlisted |
| `wan-3.0-prime` | Longer clips with frames, reference media, and audio | text, first frame, end frame, refs image (10)/video (5)/audio. generated audio. `480p`, `720p`, `1080p`. 2–30 s | 4.5 |

### Editing, enhancement, and motion transfer

Use `orchestor-video-edit` for existing video edits, enhancement, and talking avatars. Use `orchestor-remix` for motion transfer.

| Model ID | Use | Key capabilities and limits | Pricing |
| --- | --- | --- | --- |
| `gemini-omni-flash-1-2-extend` | Extend a source clip | source video. up to `4k`. 3–10 s | Rate unlisted |
| `flux-3-video-edit` | Edit a source clip | source video. Duration unlisted | Rate unlisted |
| `kling-3-omni-edit` | Edit a source clip | source video. Duration unlisted | Rate unlisted |
| `kling-o1-video-edit` | Edit a source clip | source video. Duration unlisted | Rate unlisted |
| `grok-video-edit` | Edit a source clip | source video. Duration unlisted | Rate unlisted |
| `kling-motion-control` | Transfer motion | motion control. `720p`. Duration unlisted | Rate unlisted |
| `kling-3-motion-control` | Transfer motion | motion control. `720p`. Duration unlisted | Rate unlisted |
| `heygen-avatar-6` | Talking avatar | lip sync. `1080p`, `2k`. Up to 60 s | Rate unlisted |
| `heygen-avatar-6-turbo` | Talking avatar | lip sync. `1080p`, `2k`. Up to 60 s | Rate unlisted |
| `hedra-character-3` | Talking avatar | lip sync. `540p`, `720p`, `1080p`. 0.5–600 s | Rate unlisted |
| `veed-fabric-1.0` | Talking avatar | lip sync. `480p`, `720p`. 2–60 s | Rate unlisted |
| `kling-avatar-2.0-pro` | Talking avatar | lip sync. 2–60 s | Rate unlisted |
| `kling-avatar-2.0` | Talking avatar | lip sync. 2–60 s | Rate unlisted |
| `omnihuman-1.5` | Talking avatar | lip sync. `720p`. 2–60 s | Rate unlisted |
| `omnihuman-2` | Talking avatar | lip sync. 4–60 s | Rate unlisted |
| `infinitalk` | Talking avatar or lip sync | lip sync. `480p`, `720p`. 2–28 s | Rate unlisted |
| `sync-lipsync-3` | Lip sync | lip sync. 2–60 s | Rate unlisted |
| `sync-lipsync-2-pro` | Lip sync | lip sync. 2–60 s | Rate unlisted |
| `sync-lipsync-2` | Lip sync | lip sync. 2–60 s | Rate unlisted |
| `kling-lipsync` | Lip sync | lip sync. 2–10 s | Rate unlisted |
| `latentsync` | Lip sync | lip sync. 2–60 s | Rate unlisted |
| `veed-lipsync` | Lip sync | lip sync. 2–60 s | Rate unlisted |
| `pixverse-lipsync` | Lip sync | lip sync. 2–30 s | Rate unlisted |
| `infinitalk-video` | Lip sync | lip sync. `480p`, `720p`. 2–9 s | Rate unlisted |
| `veed-subtitles` | Caption a source clip | source video, captions. `1080p`. 2–600 s. 1-minute billing minimum | Rate unlisted |
| `topaz-video` | Upscale a source clip | upscale. 2–60 s | Rate unlisted |
| `flux-video-upscale` | Upscale a source clip | upscale. 1–20 s | Rate unlisted |
| `topaz-starlight` | Upscale a source clip | upscale. 1–60 s | Rate unlisted |
| `bytedance-video-upscale` | Upscale a source clip | upscale. 1–60 s | Rate unlisted |
| `sam-3.1-video` | Segment a source clip | source video. Duration unlisted | Rate unlisted |
| `luma-ray-3.2-reframe` | Reframe a source clip | source video. `540p`, `720p`, `1080p`. Duration unlisted | Rate unlisted |
| `depth-anything-video` | Estimate depth in a source clip | source video. Duration unlisted | Rate unlisted |
| `topaz-interpolate` | Interpolate frames | source video. Duration unlisted | Rate unlisted |
| `topaz-sdr-to-hdr` | Convert SDR to HDR | source video. 1–60 s | Rate unlisted |
| `ltx-2.5-hdr` | Convert to HDR | source video. 1–60 s | Rate unlisted |

### Unavailable routes

| Model ID | Use | Key capabilities and limits | Pricing |
| --- | --- | --- | --- |
| `higgsfield-genjutsu` | Unavailable | No provider candidate listed | Rate unlisted |
| `higgsfield-genjutsu-object-swap` | Unavailable | No provider candidate listed | Rate unlisted |
| `higgsfield-genjutsu-light` | Unavailable | No provider candidate listed | Rate unlisted |
| `higgsfield-genjutsu-light-object-swap` | Unavailable | No provider candidate listed | Rate unlisted |
| `kling-o1-video` | Unavailable | Absent from provider discovery | Rate unlisted |
| `gemini-omni-flash-1-2-edit` | Unavailable | Edit route disabled | Rate unlisted |
| `seedance-2.5-edit` | Unavailable | Source-video editing route unconfirmed | Rate unlisted |
| `wand-vega-1.0-lite` | Unavailable | No provider candidate listed | Rate unlisted |
| `wand-vega-1.0-pro` | Unavailable | No provider candidate listed | Rate unlisted |
| `wand-vega-1.5-pro` | Unavailable | No provider candidate listed | Rate unlisted |
| `mingmou-1` | Unavailable | No provider candidate listed | Rate unlisted |
| `hailuo-h3-regen` | Unavailable | No provider candidate listed | Rate unlisted |
| `higgsfield-cinema-studio-4` | Unavailable | Provider configuration missing | Rate unlisted |
| `wan-2.2-speech-to-video` | Unavailable | No provider candidate listed | Rate unlisted |
| `veed-dubbing` | Unavailable | No provider candidate listed | Rate unlisted |
| `orchestor/wand` | Unavailable | No provider candidate listed | Rate unlisted |
