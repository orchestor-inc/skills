# Video dubbing workflow

## Prepare and quote

Measure the source video and verify speech is present. Use accessible HTTPS media. The lip-sync route takes 8–600 seconds of video and accepts one target language per job. Choose a source language code when known. Omit it only for auto-detection. Use the same verified source transcript for all requested translations.

Write the brief before spending:

```text
Source and measured length: <video> / <seconds>
Source and target languages: <codes>
Profile and consent: <profile, speakers, permission>
Review: <transcript only or transcript and draft translation>
Terminology: <proper names, numbers, units, claims, words to retain>
Caption delivery: <languages, approved SRT or automatic, placement>
```

Ask up to four unresolved questions. Offer a direct URL or upload for missing media, recommend known source language over auto-detection when possible, and ask for the actual target language if missing. Offer automatic captions or reviewed SRT, recommending SRT when exact names or wording matter. The unattended review default is to check internally and continue within the authorized scope. A user-requested review remains a gate.

Before any paid step, quote the applicable lines below. For USD-billed dedicated operations, check the matching rows on [Orchestor Platform pricing](https://platform.orchestor.io/pricing). Use the workspace billing unit.

| Stage | Quantity |
| --- | --- |
| Audio extraction | Audio Detach (`orchestor/audio-detach-1.0`) per job, only when a matching source audio track is unavailable and extraction is required. |
| Source transcription | STT 1.0 (`orchestor/stt-1.0`) per started minute of measured audio. Transcribe once per source. |
| Lip-sync dubbing | Dubbing 1.0 (`orchestor/dubbing-1.0`) with lip sync, per measured source video second per target. The duration flag is a hint. |
| Burned-in captions | `veed-subtitles`, per measured caption-source second with a 60-second minimum. Dynamic styles cost 2× the basic rate. Budget one job per target. |
| Optional QA jobs | Add any needed paid extract and target-audio transcription per target, using the same dedicated rates. Reuse existing evidence where possible. |

Check `orc video models get veed-subtitles --json`. For the initial caption quote, use the source video's measured duration and planned style as the provisional inputs. Try `orc estimate` and fall back to the verified rate for that style and duration if needed. This command illustrates the pricing request. Run it without `--dry-run` to request a quote.

```bash
orc estimate veed-subtitles --input '{"model":"veed-subtitles","video_url":"https://example.com/demo-en.mp4","duration_seconds":25,"captions":{"style":"simple","position":"bottom"}}' --json --dry-run
```

Quote the sum with any assumptions. Before caption submission, check the actual duration and cost against the approved total.

## Transcribe and review

The examples below preview requests. Replace sample URLs and keys. Remove `--dry-run` only after the whole-job gate passes. For an already prepared matching audio track, skip extraction. For the detach operation, use the source video saved in the selected workspace.

```bash
orc video audio-detach --video-url https://example.com/demo-en.mp4 --export-format mp3 --json --dry-run
orc stt transcribe --audio-url https://example.com/demo-en.mp3 --language-code en --segmentation '{"mode":"sentence"}' --idempotency-key demo-source-transcript --json --dry-run
```

Submit each stage once and keep the job ID. Wait for audio extraction before passing its result URL to transcription. Compare the transcript to the source. Where review was requested, show a timestamped draft with the source text, proposed translation, and flagged ambiguities. Keep sentences short enough to fit the spoken cues. Wait for the requested review before dubbing. Preserve approved terms for QA and SRT. The provider receives the original video and language codes.

## Dub and verify

```bash
orc dubbing create --video-url https://example.com/demo-en.mp4 --source-lang en --target-lang ja --lip-sync true --idempotency-key demo-ja-dub --json --dry-run
```

Use a distinct key per target or changed input. Omit `--num-speakers` with lip sync. Audio-only and non-lip-sync dubbing are paused. Keep the original video framing and full clip unless the user approves a different cut. Poll with `orc jobs status <id>`, then retrieve with `orc jobs result <id>`. Play each dub before captioning. Check meaning and mouth timing in the start, middle, end, and at every flagged turn or close-up.

## Caption the verified dub

Use the dubbed file URL. Pass its measured duration rounded up to an integer. The caption route accepts 2–600 seconds and renders at 1080p. If supplying SRT, align the target-language text to the actual dubbed speech. Keep each cue to one or two short lines and shorten lines further for dense layouts. Check that timestamps are ordered and fit the cut. The `srt` field accepts up to 100,000 characters. Use `top` instead of `bottom` if lower thirds obscure captions.

```bash
orc video generate --model veed-subtitles --video-url https://example.com/demo-ja-dub.mp4 --duration-seconds 25 --captions '{"style":"simple","position":"bottom","srt":"1\n00:00:01,000 --> 00:00:03,000\n製品をご紹介します。\n"}' --idempotency-key demo-ja-captions --wait --json --dry-run
```

Omit `srt` to transcribe the dubbed clip automatically. The caption options have no target-language flag. Inspect the burned-in text against the heard target speech and approved spellings. Save the caption job ID even when using `--wait` and recover that job on timeout.
