# Caption workflow

## Set the delivery target and quote

Identify the master cut by filename or version. Measure its duration, dimensions, audio start, and aspect ratio. Log the caption language, a spelling glossary, output type, and platform. Use the same edit for extraction, cue review, and burn-in. For local media, follow the [media inputs guide](core-media-inputs.md).

| Quote line | Quantity and current price source |
| --- | --- |
| Audio extraction | Zero for a reused synchronous track or local extraction. If using Orchestor, quote Audio Detach (`orchestor/audio-detach-1.0`) per job. |
| STT | STT 1.0 (`orchestor/stt-1.0`) per started minute of measured audio. Skip when a checked SRT already matches this cut. |
| SRT editing and validation | Zero Orchestor credits. |
| Burn-in | Read `orc video models get veed-subtitles --json`. Use the verified basic rate per source second, minimum 60 billable seconds. Dynamic presets cost twice the basic rate. |

Use current [Orchestor operation pricing](https://platform.orchestor.io/pricing) for dedicated operations and when the catalog omits a unit rate. Use a rate in the workspace billing unit and pause if the applicable rate cannot be verified. For a 20 s video requiring all paid stages, show one extraction, one started minute of STT, and 60 billable seconds of burn-in. For an SRT-only delivery, omit the burn-in charge. Reconcile measured duration before dependent paid work. Follow the job's cost gate before submitting anything paid.

## Transcribe

Reuse matching audio when supplied. Otherwise use the approved extraction route. For audio-only SRT work, confirm audio zero matches the cut. Run STT with the language hint if known, or omit it to auto-detect. The example uses English and a 20 s source.

```bash
orc video audio-detach --video-url https://example.com/locked-cut.mp4 --export-format wav --json --dry-run
orc stt transcribe --audio-url https://example.com/locked-cut.wav --language-code en --segmentation '{"mode":"sentence"}' --idempotency-key caption-source-01 --json --dry-run
```

Replace sample URLs with accessible sources and remove `--dry-run` only after approval. Pass the actual extraction result URL to STT. Both operations return job IDs. Poll `orc jobs status JOB_ID --json` and retrieve `orc jobs result JOB_ID --json` in the same workspace. Open the result JSON artifact to read the transcript and word timings. Use sentence segments as review boundaries and check the word timestamps against playback.

## Edit and export SRT

- Listen through once for meaning and again at uncertain passages. Correct proper names, spelling, numerals, units, punctuation, and speaker turns. Keep verbatim words when requested. Include meaningful sound cues or speaker labels when the accessibility brief calls for them.
- Start with no more than two lines per cue. As working limits, use 42 visible characters per line and 17 characters per second for English and similar alphabetic scripts. For Japanese use 16 full-width characters per line and about 4 full-width characters per second. Confirm the delivery specification if supplied and use actual rendered width for mixed scripts. Count visible spaces and punctuation in alphabetic cues, and divide cue characters by elapsed seconds.
- For phone-first cuts, start with short phrases of about 3–5 English words where the speech allows. Break at a clause or phrase boundary. Keep names, modifiers, and values with units together. Use the first and last word times to anchor cues, and allow extra reading time only when it fits the speech and edit. Split dense cues and adjust surrounding boundaries without overlapping cues. Flag passages that remain too dense for accurate, readable captions.
- Number cues sequentially from 1. Use `HH:MM:SS,mmm --> HH:MM:SS,mmm`, followed by text and a blank line. Keep times increasing, with positive duration and within the cut. Save UTF-8 and reopen the file with the source.

```srt
1
00:00:00,600 --> 00:00:03,200
Set the dial to zero
before you start.

2
00:00:03,400 --> 00:00:05,700
Then press the blue button.
```

## Burn in reviewed cues

`veed-subtitles` accepts a 2–600 s video and produces 1080p output. Pass the measured video duration rounded up in `--duration-seconds`. Put the actual SRT text, up to 100,000 characters, in `captions.srt`. Use `simple` or `plain` as readable starting presets. `glass` and `fusion` are supported dynamic examples. Choose `top`, `center`, or `bottom` and optionally `shadow` of `none`, `min`, `mid`, or `max`. The API takes preset positions.

These are conservative working preview areas for a 1080 × 1920 cut. Fit the entire text box inside the area and confirm against the actual interface or supplied safe-area guide, including its expanded description and buttons.

| Surface | Initial preview area or placement |
| --- | --- |
| TikTok | x 60–960, y 150–1480. Keep the text clear of the right rail and description. |
| Instagram Reels | x 44–996, y 210–1610. Check profile and right-side controls. |
| YouTube Shorts | x 60–984, y 170–1530. Check the right rail and bottom metadata. |
| Landscape player | Start near the lower center and check player controls and any lower thirds. |

Use center or top if bottom collides, then test for face and title overlap. If preset positions fail, use the SRT in an editor with precise placement or agree on a sidecar delivery. If the user requests multiple languages, route the target-language work through `orchestor-video-dubbing`. Confirm subtitle-only versus dubbed speech. For subtitle-only localization, review the translated text and reflow it against the original timings. For a dubbed cut, time the reviewed cues against its actual audio. Quote any dubbing and each requested target caption pass as part of the whole job before submission.

```bash
orc video generate --model veed-subtitles --video-url https://example.com/locked-cut.mp4 --duration-seconds 20 --captions '{"style":"simple","position":"center","shadow":"mid","srt":"1\n00:00:00,600 --> 00:00:03,200\nSet the dial to zero\nbefore you start.\n\n2\n00:00:03,400 --> 00:00:05,700\nThen press the blue button.\n"}' --idempotency-key caption-burn-01 --wait --json --dry-run
```

Keep the approval and job ID, use the full reviewed SRT in production, and inspect the resulting MP4. Check the start, middle, end, and every corrected passage for drift or clipping. Use the [QA rubric](qa-rubric.md) to record pass or fail before delivery.
