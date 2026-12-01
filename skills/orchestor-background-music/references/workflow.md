# Background music workflow

## Write the cue brief and choose a route

Write a short brief with the use, desired seconds, tempo or BPM, mood, instruments, vocal policy, and structure. Note the timestamp the cue should enter, resolve, or repeat. A cue under dialogue usually needs sparse instrumentation and an opening that stays clear of the first line.

Prompt template:

```text
<seconds> seconds of <mood> music for <use>. Around <BPM> BPM.
Use <instruments> with <rhythm and density>. <Vocal policy>.
Start <opening>, develop <middle>, and <resolve cleanly or loop without a tail>.
Keep space for dialogue at <time ranges, if supplied>.
```

```bash
orc music models list --json
orc music models get lyria-3-pro --json
```

Use `orc music generate` for a named catalog model. Check `data.model.pricing` for the per-audio rate and inspect constraints, especially for vocals or supplied lyrics. `orchestor/music-auto` lets the router select the underlying model. If the user chooses the fixed route, use `orc music generate-default` and the current flat Music 1.0 rate (`orchestor/music-1.0`). Report the model returned by the job. Use `--image-url` only when the model supports image conditioning and it serves the brief. Put exclusions in the prompt and omit `--negative-prompt`.

## Quote and produce

Before starting the cue, quote the following items as applicable. Use the matching rows in the [Orchestor Platform pricing table](https://platform.orchestor.io/pricing) for USD-billed dedicated operations.

| Stage | Quantity |
| --- | --- |
| Music generation | Planned takes × per-audio rate from `data.model.pricing` in `orc music models get <model> --json`. For `orc music generate-default`, use the fixed Music 1.0 rate. |
| Source audio extraction | Audio Detach (`orchestor/audio-detach-1.0`) per job if speech must be extracted and no matching track is supplied. |
| Cut or join music as a separate asset | Timeline Audio (`orchestor/timeline-1.0/audio`) per job if required. |
| Mix and render | `orc timeline plan` on the measured cut with same-workspace placeholder URLs for any speech or soundtrack files that are still pending. Quote `estimated_credits` or `estimated_usd` and `billable_minutes`. Render bills by started minute. |

Sum all applicable rows in one unit. A dry run previews the body. Run the read-only timeline plan without `--dry-run` to get validation and pricing. The plan checks timing and shape. Verify media availability separately.

These examples are request previews. Replace sample values and keys and remove `--dry-run` only for the approved request.

```bash
orc music generate --model lyria-3-pro --prompt 'About 20 seconds of soft instrumental piano at 88 BPM for a narrated product demo. Sparse chords, light pulse and a held closing chord. No vocals.' --idempotency-key music-take-1 --json --dry-run
orc music generate-default --prompt 'About 15 seconds of minimal instrumental percussion. End cleanly. No vocals.' --idempotency-key default-music-take-1 --json --dry-run
```

Poll the returned job and retrieve the audio. Listen and measure the usable part before fitting it. For a loop, listen across two consecutive repeats. For a fixed cue, check that its last phrase or fade lands where the cut ends.

## Fit to the cut

Use saved URLs from the selected workspace. For a video with speech, use the matching supplied audio as the timeline audio axis or extract it first. For a silent clip, set the audio axis to `mode: "silence"` and omit ducking. The logical cut length is `audio.duration_seconds`. Keep video slots within it. The timeline does not automatically carry over a clip's dialogue.

```bash
orc video audio-detach --video-url https://example.com/demo.mp4 --json --dry-run
printf '%s\n' '{"operation":"concat","parts":[{"url":"https://example.com/music.wav","source_in":2,"duration":20}],"output":{"format":"wav"}}' | orc timeline audio --stdin --json --dry-run
```

The audio example exports one timed section as a separate WAV. Skip it when soundtrack gain, loop, and fade already meet the brief. For foreground speech, start with a low music level, such as `gain_db: -16`, and adjust by listening. The example uses a 20-second cut, an audio axis with dialogue, and a brief music fade.

```bash
printf '%s\n' '{"audio":{"url":"https://example.com/dialogue.wav","duration_seconds":20},"video":[{"source_url":"https://example.com/demo.mp4","start":0,"duration":20}],"soundtrack":{"url":"https://example.com/music.wav","gain_db":-16,"fade_out_seconds":1}}' | orc timeline plan --stdin --json --dry-run
printf '%s\n' '{"audio":{"url":"https://example.com/dialogue.wav","duration_seconds":20},"video":[{"source_url":"https://example.com/demo.mp4","start":0,"duration":20}],"soundtrack":{"url":"https://example.com/music.wav","gain_db":-16,"fade_out_seconds":1}}' | orc timeline render --stdin --json --dry-run
```

Run the actual preflight with the verified cue and media URLs. Require `valid: true`, inspect warnings, and confirm the remaining budget covers the edit. Submit each timeline job once and save the ID. Timeline audio and render use job polling and have no CLI idempotency-key flag. Play the finished video and compare the mix to the brief.
