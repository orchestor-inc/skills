# Music

Check the currently available models, capabilities, and pricing before quoting.

```bash
orc music models list --json
orc music models get lyria-3-pro --json
```

Use `orc music generate` to name a catalog model. `orchestor/music-auto` lets the router select the underlying model. Use `orc music generate-default` for the fixed Music 1.0 route (`orchestor/music-1.0`). That command accepts a prompt without a model argument. Quote the route you will use and report the model returned by the job. A named model quote uses its current `credits_per_audio` rate when estimation fails. For the fixed route, verify the current Music 1.0 rate before submitting.

Include the intended use, approximate duration, tempo, instruments, and structure in the prompt. Put exclusions such as “no vocals” in the prompt. Leave `--negative-prompt` empty or omit it. Use `--image-url` only on a model that supports image conditioning. The service treats the desired length as a prompt instruction. Check the result's duration before placing it in a cut.

```bash
orc music generate --model lyria-3-pro --prompt 'About 20 seconds of instrumental piano at 90 BPM. Start softly, then end on a held chord. No vocals.' --idempotency-key music-take-1 --json --dry-run
orc music generate-default --prompt 'About 15 seconds of minimal instrumental percussion. No vocals.' --idempotency-key default-music-take-1 --json --dry-run
```

After approval, remove `--dry-run` and save the job ID. Poll status and retrieve the result for that ID. Check the actual duration, arrangement, absence of vocals when requested, and clean starts and endings. If the cue is slightly long, trim or fade it in the edit before considering a paid rerun.
