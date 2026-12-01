# Localize the approved ad

## Map source and target

Name locales using language and region, such as `fr-FR`, `ja-JP`, or `es-MX`. Preserve source meaning, numeric amounts, currency, product and packaging, legal qualifiers, and CTA destination. Apply local substitutions only with approved evidence. Use market-appropriate register, reading order, and fonts. If language review was requested, show source and target side by side and wait before producing affected media.

Separate visible words, speech, and caption cues and record their source timings. As a starting example for a 15 s cut, allow 0–3 s for the hook, 3–12 s for demo, and 12–15 s for CTA when these follow the approved master. At 140 words/min a 9 s window fits about 21 words before pauses. For Japanese, start at 250–350 Japanese characters/min. Use a timed native-language read to confirm fit.

Write `overlay.tsv` with layer or cue ID, in/out, source and exact target text, placement and approval status. Write `script.txt` with timed spoken copy, pronunciation notes, and a clean transcript for synthesis.

## Quote all selected stages

Use catalog `data.model.pricing` for still, TTS, and caption jobs. For narration, price the greater of the bounded character count and the minimum per take using the per-1,000-character rate when applicable. For lip sync, price Dubbing 1.0 (`orchestor/dubbing-1.0`) per measured source video second per target. The duration flag is a hint. For missing transcripts, quote STT 1.0 (`orchestor/stt-1.0`) per started minute of source audio and Audio Detach (`orchestor/audio-detach-1.0`) per job if local extraction is unavailable. For paid burn-in, quote the verified style rate with a 60-second billing minimum per video. Use [Orchestor pricing](https://platform.orchestor.io/pricing) for dedicated operations and catalog gaps. Use the workspace billing unit and pause on unknown required rates.

Local transcription editing, text layers, mixing, and SRT authoring add zero Orchestor credits. For timeline renders, include the estimate from `orc timeline plan` at planned duration using representative saved URLs. Recheck with actual assets before rendering. Total all markets and bounded billable quantities before seeking approval. Recheck actual duration and character counts against the quote before dependent jobs.

## Transcribe and localize

Reuse the approved source script after comparing it to playback. Otherwise obtain synchronized audio and transcribe once. Review names, numbers, and timestamps against the original before writing target copy. Start with copy-only delivery for a static ad unless the brief also requests audio or optional assets.

```bash
orc video audio-detach --video-url https://example.com/ad-en.mp4 --export-format wav --json --dry-run
orc stt transcribe --audio-url https://example.com/ad-en.wav --language-code en --segmentation '{"mode":"sentence"}' --idempotency-key loc-source-stt-01 --json --dry-run
```

## Make optional visual variants

Reference the approved ad or clean still. Lock product, composition, palette, and safe space for copy. Change only the approved casting or setting. Use authorized references and concrete scene details in the prompt. Leave copy regions blank and place exact logos and wording in an editor.

```bash
orc image models get gpt-image-2.6 --json
orc image generate --model gpt-image-2.6 --image-urls https://example.com/ad-clean.png --prompt 'Keep the bottle, packaging and composition. Change the background to the approved market-stall setting. Leave the upper left clear for an exact headline overlay.' --aspect-ratio 4:5 --resolution 2K --num-images 1 --idempotency-key loc-fr-setting-01 --wait --json --dry-run
```

## Record target audio

Use a supported lip-sync dub for an 8–600 s source when a visible speaker has consented. Omit `--num-speakers` with lip sync. Audio-only and non-lip-sync dubbing are paused. The dubbing operation takes the original video and language codes and creates its own translation. Compare the full output to the approved script before using it. For exact speech or off-screen narration, use the approved transcript with a compatible catalog voice or authorized recording. Check regional pronunciation from available samples and the accepted take.

```bash
orc dubbing create --video-url https://example.com/ad-en.mp4 --source-lang en --target-lang fr --lip-sync true --idempotency-key loc-fr-dub-01 --json --dry-run
orc tts models get qwen-audio-3.0-tts --json
orc tts generate --model qwen-audio-3.0-tts --transcript '使い方をご紹介します。' --voice '{"id":"Ono_Anna"}' --language ja --idempotency-key loc-ja-voice-01 --wait --json --dry-run
```

Substitute verified URLs, voice ID and keys. Remove the preview flag only after approval. Submit each stage once and follow [jobs](core-jobs.md) to recover saved IDs. Measure the new track and fit it to the picture. Keep permitted music and effects from clean stems. Request separate stems or agree on the mix if dialogue is baked into the original track.

## Assemble and package

Lay in the accepted dub or narration against the locked picture in a local editor. Apply approved overlay copy when requested. Author UTF-8 SRT from the final target speech. Use one or two short lines per cue and split at phrase boundaries. Keep caption sidecars. If a service preset fits the destination, pass actual reviewed SRT in `captions.srt` and the rounded-up measured duration. For precise positioning use a local editor.

```bash
orc video models get veed-subtitles --json
orc video generate --model veed-subtitles --video-url https://example.com/ad-ja-mixed.mp4 --duration-seconds 15 --captions '{"style":"simple","position":"bottom","srt":"1\n00:00:01,000 --> 00:00:03,000\n使い方をご紹介します。\n"}' --idempotency-key loc-ja-cap-01 --wait --json --dry-run
```

Apply the [rubric](qa-rubric.md). Deliver one folder per locale with `overlay.tsv`, `script.txt`, `captions.srt`, voiceover audio or dubbed video, approved optional stills and any requested final cut. Mark inapplicable stages for stills or copy-only work. Record source revision, locale, files, durations, voice route, keys and IDs, actual or estimated credits, linguistic and technical review status, and gaps in a manifest.
