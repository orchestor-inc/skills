# Timeline request schema

Send the program as JSON on standard input with `--stdin`. The body shown here works for both plan and render. Use media URLs saved in the selected workspace. Sample storage URLs illustrate the shape only. Replace each URL with the one returned when the file was saved.

## Plan and render fields

| Field | Shape and limits |
| --- | --- |
| `audio` | Required. `duration_seconds` is 1–1800 and sets output length. The output mix comes from this audio and the optional soundtrack. Choose one `url`, ordered `parts`, or `mode: "silence"`. |
| `audio.url` | A saved audio URL. Optional `source_in` is a nonnegative source offset in seconds. |
| `audio.parts` | 1–20 sequential parts. Each has `url`, optional nonnegative `source_in`, and optional positive `duration`. If all part lengths are declared, they must cover the timeline. Set offsets on individual parts. |
| `audio.gain_db` | Optional −60 to 12 dB. Silence mode accepts only `mode` and `duration_seconds`. |
| `video` | Required array of 1–200 slots. Each has `source_url`, `start` on the timeline, and `duration` of at least 0.2 s. It can also have a nonnegative `source_in` and `fit` of `cover`, `contain`, `stretch`, or `blur`. A slot source can be a saved video or still image. |
| `video[].transition` | Optional incoming `{ "type": "...", "duration": 0.5 }`. Types are `fade`, `wipeleft`, `wiperight`, `slideup`, `slidedown`, and `dissolve`. Use at least one frame when FPS is specified, at most 1 s, and at most half the shorter adjacent slot. Limit a chain to eight consecutive transitions. |
| `soundtrack` | Optional mix under the main audio. Requires `url`. Can set `gain_db` (−60 to 12), `loop` (boolean), `fade_out_seconds` (0–10), and `duck_db` (0–20). Ducking requires a non-silent audio axis. |
| `output` | Optional. `width` and `height` are even numbers from 256 to 2160. `fps` is 24, 25, 30, or 60. `format` is `mp4`. `fade_in_seconds` and `fade_out_seconds` are 0–5 each. Keep fades within the cut. |
| `render` | Optional. `strategy` is `auto`, `single` (at most 12 slots), or `chunked`. `chunk_max_segments` is 4–32. `pad_mode` is `auto`, `loop`, or `freeze` for a short visual source. |
| `project_id`, `metadata` | Optional. Use a same-workspace project ID and a JSON object for metadata. |

Start the first slot at zero without a transition. Put slots in increasing start order. At a hard cut, the next slot starts at the previous slot's end. With a transition, any overlap must fit in the incoming transition duration. Keep every slot within the audio length and cover the timeline to within 0.5 s of the end. Aim for exact coverage. The deprecated slot `motion` field has no effect. Check the returned warnings and render output against the intended cut.

`timeline plan` checks program fields, coverage, and the reserve estimate. It returns `valid`, `duration_seconds`, `segment_count`, `coverage_seconds`, `billable_minutes`, `estimated_credits`, and `warnings`. Render bills by started minute. Plan does not fetch media, so it cannot detect inaccessible or short files.

## Minimal example

Save this body as `timeline-minimal.json`. It uses one 4-second clip and a silent audio axis.

```json
{
  "audio": { "mode": "silence", "duration_seconds": 4 },
  "video": [
    { "source_url": "https://storage.googleapis.com/example-creative-media/pj-files/clip-a.mp4", "start": 0, "duration": 4 }
  ]
}
```

```bash
orc timeline plan --stdin --json --dry-run < timeline-minimal.json
orc timeline render --stdin --json --dry-run < timeline-minimal.json
```

## Full example

Save this body as `timeline-full.json`. The cut lasts 12 seconds. The second visual slot starts at second 6 and overlaps the first by 0.5 seconds for a fade. The soundtrack runs under the joined narration.

```json
{
  "output": { "width": 1920, "height": 1080, "fps": 30, "format": "mp4", "fade_in_seconds": 0.25, "fade_out_seconds": 0.5 },
  "audio": {
    "duration_seconds": 12,
    "gain_db": -1,
    "parts": [
      { "url": "https://storage.googleapis.com/example-creative-media/pj-files/voice-a.wav", "source_in": 0.5, "duration": 6 },
      { "url": "https://storage.googleapis.com/example-creative-media/pj-files/voice-b.wav", "duration": 6 }
    ]
  },
  "soundtrack": {
    "url": "https://storage.googleapis.com/example-creative-media/pj-files/music.wav",
    "gain_db": -15,
    "loop": true,
    "fade_out_seconds": 1,
    "duck_db": 6
  },
  "video": [
    { "source_url": "https://storage.googleapis.com/example-creative-media/pj-files/clip-a.mp4", "start": 0, "duration": 6.5, "source_in": 1, "fit": "cover" },
    {
      "source_url": "https://storage.googleapis.com/example-creative-media/pj-files/clip-b.mp4",
      "start": 6,
      "duration": 6,
      "fit": "contain",
      "transition": { "type": "fade", "duration": 0.5 }
    }
  ],
  "render": { "strategy": "chunked", "chunk_max_segments": 8, "pad_mode": "freeze" }
}
```

```bash
orc timeline plan --stdin --json --dry-run < timeline-full.json
orc timeline render --stdin --json --dry-run < timeline-full.json
```

Preview either request as shown. Run plan with `--dry-run` removed against the actual inputs. If the plan passes and spend is approved, submit the same body to render with `--dry-run` removed.

## Audio join and cut

Use `operation: "concat"` with 1–20 `parts` for one joined audio file. Each part has a saved audio `url` and can have `source_in` and `duration` in seconds. Use `operation: "split"` with one saved audio `url` and 1–20 ordered `ranges` for separate files. Each range requires `start` at or after zero and can have `end` after it. Omit end to cut through the source end. Use `output.format` of `wav` or `mp3`. Choose WAV for files that will be joined again.

```bash
orc timeline audio --stdin --json --dry-run <<'JSON'
{
  "operation": "concat",
  "parts": [
    { "url": "https://storage.googleapis.com/example-creative-media/pj-files/voice-a.wav", "source_in": 0.5, "duration": 6 },
    { "url": "https://storage.googleapis.com/example-creative-media/pj-files/voice-b.wav", "duration": 6 }
  ],
  "output": { "format": "wav" }
}
JSON
orc timeline audio --stdin --json --dry-run <<'JSON'
{
  "operation": "split",
  "url": "https://storage.googleapis.com/example-creative-media/pj-files/voice-a.wav",
  "ranges": [{ "start": 2, "end": 5 }, { "start": 8, "end": 10 }],
  "output": { "format": "wav" }
}
JSON
```

## Still image and video composition

Both operations require `image.url` and `video.url`. The video can have an optional `source_in` and `duration` (0.2–300 s). The output dimensions and FPS use the same ranges as the timeline.

- `overlay` places one still over the video, centered horizontally. Set `position` to `top`, `center`, or `bottom`. Use `width_ratio` 0.05–1 and `margin_ratio` 0–0.45.
- `stack` divides the output. Use `split: "horizontal"` with `image_region` `top` or `bottom`, or `split: "vertical"` with `left` or `right`. `ratio` 0.1–0.9 sets the image share. Use `image_fit` and `video_fit` of `cover`, `contain`, or `stretch` where needed. `video_fit` also applies to overlay.

```bash
orc timeline compose --stdin --json --dry-run <<'JSON'
{
  "operation": "overlay",
  "image": { "url": "https://storage.googleapis.com/example-creative-media/pj-files/logo.png" },
  "video": { "url": "https://storage.googleapis.com/example-creative-media/pj-files/clip-a.mp4", "source_in": 1, "duration": 6 },
  "layout": { "position": "top", "width_ratio": 0.25, "margin_ratio": 0.05 },
  "output": { "width": 1920, "height": 1080, "fps": 30 }
}
JSON
orc timeline compose --stdin --json --dry-run <<'JSON'
{
  "operation": "stack",
  "image": { "url": "https://storage.googleapis.com/example-creative-media/pj-files/photo.png" },
  "video": { "url": "https://storage.googleapis.com/example-creative-media/pj-files/clip-a.mp4", "duration": 6 },
  "layout": { "split": "vertical", "image_region": "left", "ratio": 0.35, "image_fit": "contain", "video_fit": "cover" }
}
JSON
```
