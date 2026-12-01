# Edit models

Check the current catalog for the workspace with `orc video models list` and use `orc video models get` for the selected model. Some entries show only a pricing basis and use a zero duration range when the catalog has no numeric range. Use the operation rules below and stop at the cost gate if you cannot obtain a credit quote or matching unit rate.

| Model or operation | Required media and settings | Duration rules | Pricing basis |
| --- | --- | --- | --- |
| Dedicated video upscale | Video URL, target resolution and tier if changing defaults | The optional declared duration field accepts 1–30 s. The server measures the source, with a 600 s and 100 MB input limit. Omit the field if the measured duration exceeds its range. | Rounded-up source seconds × rate for measured FPS band, resolution, and tier. Pro costs 10× the equivalent normal tier. |
| `topaz-video` via `video generate` | Video URL and `upscale` object | Measured source rounded to billable seconds, 2–60 s. | Per source second. Use a quote for the selected settings. |
| `sam-3.1-video` | Video URL and `background` object. Use a prompt to identify the subject. | Measured source rounded to billable seconds, 2–60 s. | Per measured source second. |
| `veed-subtitles` | Video URL, integer `duration_seconds`, and `captions.style` | 2–600 s. Supply the measured duration rounded up. | Per measured source second, minimum 60 s. Dynamic styles cost 2× the basic rate. |
| `luma-ray-3.2-reframe` | Video URL, prompt and aspect ratio. Choose a supported resolution when needed. | Use a source of up to 10 s. The router accepts only 5 or 10 for an explicit `duration_seconds`. The source provides the edit length, so the example omits the flag. | Per source second. Quote for the chosen resolution. |
| `sync-lipsync-2` | Video URL and audio URL | Each input must measure 2–60 s after rounding up. Omit `duration_seconds`. | Round up the shorter measured input to a whole second and apply the per-second rate. |
| `kling-avatar-2.0` | Image URL and audio URL | Audio must measure 2–60 s after rounding up. Omit `duration_seconds`. | Rounded-up measured audio seconds. |
| Dedicated VEED Fabric | Image URL, audio URL, and measured `duration_seconds`. Choose 480p or 720p. | 1–300 s of audio, up to 10 MB. Match the declared duration to the rounded-up measured audio. | Rounded-up measured audio seconds × rate for the selected resolution. |
| Dedicated image background removal | Image URL for a PNG, JPEG, or WebP | No duration field. | Per image. |
| Trim, audio detach, and filter | Same-workspace video URL and operation settings | Trim accepts a `duration` of 0.2–900 s or an end time. Detach accepts an optional range. | Flat per job for `orchestor/video-trim-1.0`, `orchestor/audio-detach-1.0`, or `orchestor/video-filter-1.0`. Use `estimate.credits` from the filter check for filter creation. |

The dedicated upscale, background removal, and Fabric operations have their own rates. Use a quote for the exact operation. A similarly named catalog model can have a different rate.
