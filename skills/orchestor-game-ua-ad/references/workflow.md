# Produce gameplay-faithful acquisition ads

## Match each idea to a real event

Open the listing and verify the exact title, build or mode, supported mechanic, available territory, approved asset rights, and link. Distinguish authentic captures and screenshots from promotional renders. Record capture filenames and exact time ranges. In a still-led cut, identify still frames and use simple holds or layout motion. If a brief requires an action unavailable in supplied media, request a capture of that action before promising it.

| Angle | Opening beat | Evidence to keep |
| --- | --- | --- |
| Fail and recover | Show the real loss or imminent miss, then pose the challenge. | Record the actual retry, legal inputs and resulting win. Clearly signal a new attempt if the opening and finish are from separate runs. |
| Power fantasy | Show a verified upgrade or unlocked ability taking effect. | Keep the real cooldown, hit behavior, score change, and eligibility. |
| Puzzle tease | Show a readable board and ask for a move. | Keep the actual rule, legal move, and game response in order. Distinguish the question overlay from the game's controls. |

Write the cut on a single clock. For a 15 s puzzle sample, allow 0–3 s for the visible problem and a short question, 3–9 s for the board and actual move, 9–12 s for the genuine outcome, and 12–15 s for the end card. Aim for one short phrase, about 3–6 English words, per hook or payoff cue. Adapt that limit to the language and available reading time. Use the source UI as evidence for gameplay, and avoid asking a model to invent characters, mechanics, HUD, or a missing payoff. Generic motion graphics may dress the intro or card if they remain visibly separate from the gameplay.

Record each slot with in/out, capture and source in/out, on-screen action, copy, audio cue, and protected HUD elements. Default to two distinct concepts when evidence supports both. Ask for more capture or propose fewer concepts if the supplied library supports only one. Use one geometry check per aspect ratio. Keep all essential HUD and action by fitting the complete game image inside the canvas. Place promotional captions in clear canvas space.

## Quote every output before submitting

Compute concepts × requested aspect ratios and add any separately requested timing versions. Prepare a timeline plan for each distinct program. Use `estimated_credits` or `estimated_usd` in the workspace billing unit. Renders bill by started minute. A 15 s concept rendered in both ratios has two one-minute render lines. Add any paid trim or audio extraction at verified per-job operation rates. For optional paid burn-in, check `orc video models get veed-subtitles --json` and use the verified style rate with a 60-second minimum for each export. Count local overlay, caption editing, and end-card composition as zero Orchestor credits. Use [cost](core-cost.md) for rates, approval, and budget. Pause on a missing required estimate or rate.

## Build, render, and recover

Use approved assets in the chosen workspace. Make a card for each ratio from approved logo art, exact title, and agreed CTA. Keep it readable for about 2–3 s if the format permits and verify the CTA matches the supplied store destination. Follow [media inputs](core-media-inputs.md) to save the card and source clips. Prepare matched audio for the timeline when the brief calls for game sound. Its audio axis takes a saved track or ordered parts with source offsets. Include aligned silence for the card and any other silent slots. Use silence for the entire axis if the ad is meant to work muted.

The [sample program](game-timeline.json) assembles 12 seconds of one verified take from source second 1, followed by a three-second card. Save a copy as `game-timeline.json` in the working folder and replace placeholder URLs. For the corresponding square cut, change `output.height` to 1080 and use the square card. Verify that all source ranges fit and slots are contiguous. The plan preflight validates structure and pricing. Check media access and length separately. Preview both commands below, then run the plan without `--dry-run` for the quote. Recheck any changes against approval and render the accepted program once.

```bash
orc timeline plan --stdin --json --dry-run < game-timeline.json
orc timeline render --stdin --json --dry-run < game-timeline.json
```

Record the exact body and returned job ID per variant. Timeline render has no idempotency-key or `--wait` flag. Poll the saved ID with `orc jobs status JOB_ID --json` and retrieve it with `orc jobs result JOB_ID --json`. Resolve an uncertain submission before sending again using [jobs](core-jobs.md).

## Caption, export, and document

After the cut locks, time UTF-8 SRT cues to actual speech or approved muted-viewing copy. Burn deterministic captions into the MP4 with a subtitle-capable editor if requested. Use separate portrait and square style layouts. Place text in the reserved canvas area and test it with the destination's current interface or supplied safe-area template. Keep captions and card clear of essential game controls and labels. Avoid captions that make a non-playable ad look interactive. Keep the SRT sidecar. For a local burn-in, prepare one ASS file per ratio using the reviewed cue text and explicit positions. Set its script resolution to the measured canvas. Inspect the ASS font and glyphs, then preview it with the locked cut. If using the paid caption preset instead, preview the request with the reviewed SRT and measured runtime, and apply it only where the preset clears both interfaces.

Measure the final file. The example expects 1080 × 1920 or 1080 × 1080, square pixels, 30 fps, and 15 s within one frame. Adjust to the verified delivery requirements.

```bash
ffmpeg -n -i puzzle-9x16-clean.mp4 -vf 'ass=puzzle-9x16.ass' -c:v libx264 -pix_fmt yuv420p -c:a copy -movflags +faststart puzzle-9x16.mp4
ffprobe -v error -show_entries stream=width,height,sample_aspect_ratio,r_frame_rate,codec_name -show_entries format=duration,size -of json puzzle-9x16.mp4
```

When approved and compatible with the output geometry, the following service preview uses one sample cue. Include the full reviewed SRT in production and verify the returned size and framing.

```bash
orc video models get veed-subtitles --json
orc video generate --model veed-subtitles --video-url https://example.com/puzzle-9x16-clean.mp4 --duration-seconds 15 --captions '{"style":"simple","position":"top","srt":"1\n00:00:00,200 --> 00:00:02,800\nWhich tile fits?\n"}' --idempotency-key puzzle-portrait-cap-01 --wait --json --dry-run
```

Play each finished export and apply the [rubric](qa-rubric.md). Deliver the MP4s, caption sidecars, concept notes, and a source manifest. Include variant ID, title and build, hook, source shot timecodes, exact duration and dimensions, CTA and verified destination, job IDs, charged credits, QA, and gaps. If capture, rendering, or overlays are blocked, deliver completed materials and record the affected variant as unfinished.
