# Dubbing

The current route translates video speech with lip sync. Supply a reachable HTTPS video with speech and an actual duration of 8–600 seconds. The service measures duration for acceptance and pricing. Audio-only and non-lip-sync dubbing are paused.

| Flag | Use |
| --- | --- |
| `--video-url` | Source video for the lip-sync route. |
| `--target-lang` | Required destination language code, such as `ja`. |
| `--source-lang` | Source language code, such as `en`. Omit for detection. |
| `--lip-sync true` | Required on the current route. |
| `--num-speakers` | Speaker-count override for the paused non-lip-sync route. Zero or omission means detect automatically on that route. Omit for lip sync. |
| `--duration-seconds` | Optional duration hint. Billing uses the measured source duration. |

```bash
orc dubbing create --video-url https://example.com/clip.mp4 --source-lang en --target-lang ja --lip-sync true --idempotency-key dub-take-1 --json --dry-run
```

The job reports `orchestor/dubbing-1.0` as its model. Quote using the current lip-sync dubbing rate and the measured source duration. Stop if you cannot confirm the rate. After approval, submit once and keep the job ID. Fetch the finished video and check translated meaning, names and numbers, speaker changes, and lip timing. Confirm permission before using a real person's voice as an imitation target.
