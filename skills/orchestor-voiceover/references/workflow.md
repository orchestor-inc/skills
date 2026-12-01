# Voiceover workflow

## Fit the script before synthesis

Keep a source script and a spoken copy. Expand dates, numbers, units, and acronyms to their intended readings for timing. Keep a pronunciation note for names, brand terms, and code-switches. Apply only approved changes to a word-for-word script. Keep stage directions outside the transcript unless the chosen model explicitly accepts them.

| Script language | Starting range for a natural explanatory read |
| --- | --- |
| English | 130–160 words/min |
| Spanish | 140–170 words/min |
| French | 130–160 words/min |
| Japanese | 250–350 Japanese characters/min as a first estimate. Time a spoken read with the intended readings and pauses. |

These are planning defaults. A timed native-language read controls the fit. Use the intended register and pauses for any language outside the table. Allocate separate windows for on-screen beats. For example, with 30 s total and 3 s reserved for pauses, 150 words/min gives room for about 67 spoken English words. Read the entire script aloud and check the measured time for each section that has a fixed picture cue.

Write a small plan with each take's label, spoken text or script range, pronunciation notes, estimated read time, and start and end targets. Choose a whole take for continuous delivery. Split at natural paragraph breaks if the editor needs separate files, the model's limit requires it, or speech has independent picture windows.

## Choose and quote the voice

Look up the proposed model and read `voice_family`, `capabilities.languages`, format and settings support, and `pricing`. List voices for that family and language. Verify the voice ID and compatible models in the returned list. Audition an available `preview_url` before considering any paid sample. Keep the voice ID, model, speaking language, and delivery settings fixed across takes. Use an existing cloned voice only after confirming consent covers this use.

Use `orc tts models get qwen-audio-3.0-tts --json` and `orc tts voices list --family qwen --language ja --json` for the example below. Pick the actual voice from the selected workspace.

Price every take. For character pricing, multiply the greater of its spoken character count and the catalog minimum by the per-1,000-character rate, then divide by 1,000. For two paragraphs below a 100-character minimum, quote 200 billable characters across two jobs. Include every paid audition or independent take requested. If a WAV join, trim, or format conversion requires Timeline Audio, reserve its flat per-job rate (`orchestor/timeline-1.0/audio`) from current [Orchestor operation pricing](https://platform.orchestor.io/pricing). If both are needed, quote both unless one concat request can cut and join the ranges. A local edit adds zero Orchestor credits. Include any requested paid transcription QA in the quote. Secure approval for the total before any paid job.

## Synthesize and listen

Supply the reviewed transcript, actual voice ID, and script language. Use `--output-format` only for formats the model exposes. Generate each planned take once. The Japanese example uses a catalog voice. Confirm the ID before submission.

```bash
orc tts generate --model qwen-audio-3.0-tts --transcript 'この映像では、切り替えのタイミングを紹介します。' --voice '{"id":"Ono_Anna"}' --language ja --idempotency-key narration-ja-01 --wait --json --dry-run
```

After pricing and approval, substitute the real script and remove `--dry-run`. Save the job ID and open the result. Listen to the start and end of each take plus every name, number, acronym, and stressed phrase. Check the join between consecutive paragraphs. Measure duration and identify edge silence before editing. For supported models, use a saved pronunciation dictionary through `--pronunciation-dict-id`, or change the approved phonetic spelling for the affected take. Keep the visible script spelling intact.

## Fit audio to picture and export

If one accepted take fits, use it directly when it matches the requested format. Use Timeline Audio to concatenate measured segments or trim their edge silence. Use saved media URLs and seconds from actual playback. `concat` accepts 1–20 ordered parts. Include a prepared silence WAV as a part if the picture needs a pause or a tail. `split` takes one source URL and up to 20 ranges and returns separate outputs. These operations cut or join audio. For a shorter script or changed read, confirm the revised copy first.

The example joins two measured takes at 12 s and produces a 30 s WAV. The first range starts after its 0.25 s lead-in and ends after 12 s of source usage. Both ranges must contain all approved speech.

```bash
orc timeline audio --stdin --json --dry-run <<'JSON'
{
  "operation": "concat",
  "parts": [
    { "url": "https://example.com/narration-a.mp3", "source_in": 0.25, "duration": 12 },
    { "url": "https://example.com/narration-b.mp3", "duration": 18 }
  ],
  "output": { "format": "wav" }
}
JSON
```

Submit the approved program once. Timeline Audio returns a job ID. Poll `orc jobs status JOB_ID --json` and retrieve `orc jobs result JOB_ID --json`. Play the exported file against the video and check sync at each marked beat. If the user asks for narration mixed into the MP4, use `orchestor-video-timeline` with the approved track and include the render in the quote before producing audio.
