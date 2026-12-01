# Image models

The default is `gpt-image-2.6` for stills and reference edits. Use `seedream-5-flash` for a lower-cost single image when its resolution and output limits fit. The catalog listed 1.25 and 0.75 credits per image respectively. Check current pricing for the exact request before quoting.

Use the live catalog in your workspace. Check `capabilities` for edit support, accepted ratios, and image limits. Read `constraints` before building the request and `pricing` before quoting.

```bash
orc image models list --json
orc image models get gpt-image-2.6 --json
orc image models get seedream-5-flash --json
```

## Catalog snapshot

The snapshot is from December 1, 2026. Use cases describe the inputs and outputs the catalog advertises. Prices are credits per image unless a count tier is shown. An unlisted rate needs a successful estimate or another verified price before submission.

| Model ID | Use | Key capabilities and limits | Pricing |
| --- | --- | --- | --- |
| `higgsfield-soul` | Unavailable | No provider candidate listed | Rate unlisted |
| `gpt-image-2.5` | Still generation and reference edits with up to four outputs | Up to 4 images. `1K`, `2K`, `4K` | 0.75. Edit 0.75–1.25 (4K: 1.25) |
| `gpt-image-2.5-sunburst` | Still batches and reference edits on the Sunburst variant | Up to 4 images. `1K`, `2K`, `4K` | 0.75. Edit 0.75–1.25 (4K: 1.25) |
| `gpt-image-2.6` | Default for stills and reference edits | Up to 4 images. `1K`, `2K`, `4K`. `png`. Quality `auto`, `low`, `medium`, `high`, `xhigh`, `max` | 1.25 |
| `gpt-image-2.6-sunburst` | PNG stills and reference edits on the Sunburst variant | Up to 4 images. `1K`, `2K`, `4K`. `png`. Quality `auto`, `low`, `medium`, `high`, `xhigh`, `max` | 1.25 |
| `gpt-image-2` | 1K–4K stills and reference edits | Up to 4 images. `1K`, `2K`, `4K` | 1.25 |
| `nano-banana-2.1` | Still batches and edits up to 4K | Up to 4 images. `1K`, `2K`, `4K` | 1.25. Edit 1.25–1.5 (4K: 1.5) |
| `nano-banana-2-lite` | Single 1K still or edit with a tall or wide crop | 1 image. `1K` | 1.25 |
| `nano-banana-2` | Single still or reference edit for unusual ratios such as 1:8 or 8:1 | 1 image. `512`, `1K`, `2K`, `4K` | Edit 1.25–1.5 (4K: 1.5) |
| `ideogram-vector` | SVG artwork and edits with multiple references | Up to 8 images. Up to 5 references. `svg`. Quality `low`, `medium`, `high` | 5.5. Edit 3.5 |
| `ideogram-4-5-precise-edit` | Single reference edit | 1 image | Rate unlisted |
| `seedream-5.5` | Single still or reference edit up to 2K | 1 image. `1K`, `2K` | 0.75. Edit 1–1.25 (2K: 1.25) |
| `minimax-h3-image` | Single still from text | 1 image | Rate unlisted |
| `flux-3-image` | Single still from text | 1 image | 1.75 |
| `gpt-image-1.5` | Single still from text | 1 image | Rate unlisted |
| `nano-banana-pro` | 1K–4K still batches or reference edits | Up to 4 images. `1K`, `2K`, `4K` | 1.5. Edit 1.5–2.75 (4K: 2.75) |
| `seedream-5-lite` | Single still from text | 1 image | 1.25 |
| `seedream-4-5-edit` | Single still from text on the listed route | 1 image | 1.5 |
| `grok-image` | Lower-cost single still from text | 1 image | 0.75 |
| `seedream-v4` | Single still or edit at common landscape and portrait ratios | 1 image | 1 |
| `flux-2-pro` | Single still from text | 1 image | 1.25 |
| `flux-2-flex` | Single still from text | 1 image | Rate unlisted |
| `ideogram-v3` | Batches of up to eight stills or edits using one reference | Up to 8 images. Up to 1 references. five listed ratios | 2.25 |
| `recraft-v4` | Single still from text | 1 image | 1.5 |
| `qwen-image-layered` | Layer separation from one source image | Up to 8 images. Up to 1 references. `png` | Count tiers. 1 for 1, 3.5 for 4, 7 for 8 |
| `qwen-image-angles` | Change viewpoint using source images | 1 image. Up to 3 references. `png`, `jpeg`, `webp` | 1 |
| `ideogram-v4.5` | Single still or reference edit | 1 image | Rate unlisted |
| `nano-banana` | Single still or edit at common landscape and portrait ratios | 1 image | 1.25 |
| `flux-kontext-max` | Single still from text on the listed route | 1 image | 2.75 |
| `wan-2.2` | Single still or reference edit | 1 image | Rate unlisted |
| `recraft-v4.1` | Single still from text | 1 image | 1.25 |
| `seedream-5-flash` | Lower-cost choice for one still or reference edit | 1 image. `1K`, `1.5K`, `2K`. `png`, `jpeg` | 0.75 |
| `z-image` | Single still or reference edit | 1 image | Rate unlisted |
| `flux-2-max` | Single still from text | 1 image | 4 |
| `kling-image-o1` | Single reference edit | 1 image | Rate unlisted |
| `kling-image-3-omni` | Batch generation or multi-reference edits up to 4K | Up to 9 images. Up to 10 references. `1K`, `2K`, `4K`. `jpeg`, `png` | Rate unlisted |
| `seedream-5-pro` | Single still or reference edit up to 2K | 1 image. `1K`, `2K` | 1.5 |
| `higgsfield-soul-standard` | Unavailable | No provider candidate listed | Rate unlisted |
| `higgsfield-soul-cinema` | Unavailable | No provider candidate listed | Rate unlisted |
| `grok-imagine-2` | Lower-cost still batches and edits up to 2K | Up to 4 images. `1K`, `2K` | 0.75 |
| `recraft-v4.1-utility` | Single still from text | 1 image | 1.25 |
| `kling-image-3` | Still batches or edits with one reference | Up to 9 images. Up to 1 references. `1K`, `2K`. `jpeg`, `png` | 1 |
| `higgsfield-ai-influencer` | Unavailable | No provider candidate listed | Rate unlisted |
| `higgsfield-ads-studio` | Unavailable | No provider candidate listed | Rate unlisted |
