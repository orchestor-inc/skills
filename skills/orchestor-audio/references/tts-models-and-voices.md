# TTS models and voices

List the current models, inspect the planned model, and list its voice family in the selected workspace.

```bash
orc tts models list --json
orc tts models get qwen-audio-3.0-tts --json
orc tts voices list --family qwen --json
orc tts voices list --family eleven --purpose voice_change --json
```

- Check `capabilities.text_to_speech`, `constraints`, `voice_family`, language support, character limits, and output settings. A model can appear in the catalog with TTS unavailable.
- Choose the voice ID from the model family. Check the voice's `language` and `supported_models`, and use `preview_url` to audition it when available.
- `qwen-audio-3.0-tts` with `Ono_Anna` is an example for Japanese. Verify the catalog before use. For Eleven dialogue, use a supported model and supply ordered `dialogue` entries with `text` and `voice.id`.
- Voice change has its own Eleven catalog filter. The voice should support `orchestor/voice-change-1.0`. Obtain consent for changing the source speaker's voice or imitating a real target voice.

For TTS, send one of `transcript`, `transcript_source`, or `dialogue` with `model`. For a single speaker, use `transcript` and `voice: {"id":"..."}`. Include `language` such as `ja` when known. If the service flags a language mismatch, prefer a compatible voice. Set `confirm_language_mismatch` only after the user agrees to the specific mismatch. Supply optional settings only when the selected model supports them.

For a character-priced model, use `max(character count, minimum_characters) × credits_per_1000_characters / 1000` per take as a catalog estimate. For a fixed-price model, use its per-generation rate. Use the estimate endpoint first, with the actual body.

```bash
orc estimate qwen-audio-3.0-tts --input '{"model":"qwen-audio-3.0-tts","transcript":"ご利用ありがとうございます。","voice":{"id":"Ono_Anna"},"language":"ja"}' --dry-run
```

The dry run shows the request. Omit `--dry-run` to request a quote. If the estimate fails, use the current catalog pricing and disclose uncertainty about rounding or minimums. Use the job's reported usage in delivery.

Source schema: `TtsRouterGenerationRequest` in the [Orchestor TTS tool reference](https://www.orchestor.io/docs/en/tools/tts_generate).
