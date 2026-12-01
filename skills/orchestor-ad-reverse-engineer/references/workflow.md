# Ad reverse engineering workflow

## Import and inspect the source

Use the public ad the user specified. Use the provider transcript on TikTok when available. Instagram ignores transcript requests. Import-supported hosts are TikTok and Instagram. Other public ad pages may be observed through authorized playback. If playback or importing is blocked, request an authorized source file or direct media URL.

```bash
orc media-imports create --url https://www.tiktok.com/@example/video/7420000000000000000 --get-transcript true --json --dry-run
```

For the free import, remove the preview switch. Call `orc media-imports get IMPORT_ID --json` with the returned `media_import_id` until `resource_status` is ready and the saved `url` is available. Check warnings and the actual transcript coverage. Open the saved video. Use the full ad for analysis.

```bash
ffprobe -v error -show_entries stream=codec_type,width,height:format=duration -of json source-ad.mp4
ffmpeg -i source-ad.mp4 -t 3 -vf fps=2 -start_number 0 opening-%03d.png
ffmpeg -i source-ad.mp4 -vf fps=1 -start_number 0 beat-%03d.png
```

Play the ad with audio first. If playback is unavailable, open the timed frame samples, seek at cut boundaries or caption changes when possible, and align available transcript cues. The samples may miss brief shots or end cards. Mark approximate times and unknown speech or visuals explicitly. Visual text, publisher transcript, and heard speech provide different evidence. Never infer one from the other.

## Record the observed structure

Use one row per persuasive beat. Add shot boundaries inside each row where the edit cuts faster than the message changes.

| Time in/out | Beat | Shots and framing | Voiceover function | On-screen text function | CTA or proof | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 0.0–2.0 s (example) | Hook | Tight shot of a hand encountering a problem | Names the problem | Short problem label | None yet | 0.5 s frame and heard speech |

Include reveal timing and any beat where the message relies only on sound or text. Cite the source URL and timestamps. Paraphrase speech and captions as functions. Describe why a choice may work as an interpretation. Leave performance claims out unless the user supplied data.

## Write a reusable template and an original brief

First convert the observed functions into slots. For example, an observed problem-led ad can become this 15-second outline. Use the actual sequence to justify any timing changes.

| Time | Function | Slot to fill |
| --- | --- | --- |
| 0–3 s | Hook and problem | [Audience problem] shown with [original first-frame action] |
| 3–6 s | Product reveal | [Product in hand or in use] with [approved feature] |
| 6–12 s | Demo and proof | [Visible mechanism or documented evidence] |
| 12–15 s | Action | [Approved CTA] plus [own brand and end card] |

Then fill the slots for the user's product and write a production-ready shot table. Include audience, angle, platform, aspect ratio, total runtime, language, exact original speech and overlay copy, and the approved CTA. For every row, list time in/out, framing and movement, visual source, spoken line, and caption cue. As a starting point use about two English words per second of available voiceover time, then read aloud in the target language and leave room for pauses. Use 9:16 for a short vertical request, or the supplied placement ratio. Use the supplied product photo for exact shape and packaging. Set exact brand text in editing.

Use the reference only to learn general functions and pacing. Exclude reference footage, screenshots, unique art direction, expressive choreography, music, brand, cast, voices, testimonials, wording, and claims from the new production. Write a distinct shot treatment and confirm facts against the user's materials. Identify assets to shoot or license and obtain permission for any real person's likeness or voice. If a required fact or permission is unavailable, leave the corresponding shot or line pending.

For a creator-led treatment, send the original script and shot table to `orchestor-ugc-ad-video`. For a product-led treatment, use `orchestor-product-video-ad`. Attach only approved product inputs. If production was requested, itemize and verify the whole quote before spending. The template and brief are the default deliverables.
