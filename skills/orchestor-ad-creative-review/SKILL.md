---
name: orchestor-ad-creative-review
description: >-
  Score an existing ad image or video and rank fixes using evidence from the creative.
  Use when: "review my ad creative", "score this ad", "audit this video ad", "check my first three seconds", "critique this banner", "what should I fix before launch", "この広告を採点して", "広告の改善点を教えて".
  Chain with: orchestor-video-ad-hooks (new openings), orchestor-ad-creative-variations (new still variants).
  NOT for: extracting a template and writing a new brief (use orchestor-ad-reverse-engineer) or editing a finished video (use orchestor-video-edit).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<ad image or video URL/file> [placement] [offer and CTA]"
allowed-tools: Bash
---

# Orchestor ad creative review

Review one existing ad against seven fixed checks. View the actual creative at its intended display size, cite observed evidence, and rank repairs. Keep the review at zero Orchestor credits. A score describes the creative checks and carries no prediction of campaign results.

## Quick reference

| Input or request | Route | Check |
| --- | --- | --- |
| Attached still or direct HTTPS image | Open the image at target size | Cite image regions and check the first glance. |
| Attached video or direct HTTPS video | Play it or open timed frames | Check the first 3 s, each major beat, and the end card. |
| Public TikTok or Instagram video | `orc media-imports create`, then `orc media-imports get` | Request the transcript on TikTok. Instagram may require listening to the video. |
| New opening or still variants | `orchestor-video-ad-hooks` or `orchestor-ad-creative-variations` | Handoff only on request. Quote the whole remake first. |

## Workflow

1. **Setup.** Open authorized local media directly. For social import, read [setup](references/core-setup.md) and select the workspace and CLI or exposed MCP tools. **Gate** — A route to view the ad is available.
2. **Intake.** Read the attachments, brief, and prior decisions. Identify the exact ad, placement, approved offer, and intended CTA. Ask up to four missing questions in one batch with two to four choices and a recommendation each. When unattended, record placement assumptions and leave placement-specific fit unverified if the destination is unknown. **Gate** — The ad file or URL is identified.
3. **Plan and cost.** Write down the media, target placement, and evidence to inspect. The scorecard, recommendations, and supported media imports cost 0 credits. Treat any remake as a separate requested job. **Gate** — The review plan uses only free inspection.
4. **Inspect.** Follow the [workflow](references/workflow.md). Open a still at intended display size. For video, watch and listen, or inspect timestamped frames across the clip and use available transcript cues. On a TikTok post, run `orc media-imports create --url POST_URL --get-transcript true --json`. For Instagram, omit `--get-transcript`. Keep the returned `media_import_id` and use `orc media-imports get IMPORT_ID --json` until the saved media is ready. Reuse that import if interrupted. **Gate** — You have evidence for the review or can name the inaccessible portions.
5. **Judge.** Apply the [scorecard](references/qa-rubric.md) verbatim. Check hook (0–3 s or first glance), clarity of offer, product visibility, brand presence, text legibility, platform fit, and CTA. Cite a time range or image region in every row. Use FAIL with an unverified reason for insufficient evidence and count these rows separately from observed failures. With no viewable creative, request a file or frames and leave the scorecard pending. **Gate** — Every verdict has evidence or a named verification gap.
6. **Prioritize fixes.** Rank by impact on understanding or acting, then by effort. Give each fix a location, one change, and a retest. Start with a cut, crop, or copy correction. If the user provides a revision, compare the same row and placement. Change one variable per repair round and stop after three rounds. **Gate** — Each suggested fix has a check the user can repeat.
7. **Route a requested remake.** Pass failed rows, exact timecodes or image regions, approved claims, product references, and the one variable to test to the matching job skill. Load the named skill through the agent before planning production. For a quote, use `orc video models get MODEL_ID --json` or `orc image models get MODEL_ID --json` for the selected model and the verified rates for any other stages. For cloud assembly use `orc timeline plan --stdin --json < variant.json` for each render reserve. For a quote-only request, end the current plan at the quote and name the handoff skill. Leave all post-approval commands empty. Start a production plan in that skill if the user later authorizes it. For a production request, wait for approval unless already authorized. Unattended production requires a budget covering the whole quote. **Gate** — A requested remake has a covered quote before any paid submission.
8. **Deliver.** Return the scorecard, fixes, and any requested quote. **Gate** — Match every reported result to the inspected version.

## Intake options

| Missing item | Choices |
| --- | --- |
| Creative | Attach the exact image or full video (recommended). Alternatively share a public post or direct HTTPS media URL. |
| Placement | Name the exact placement (recommended). Alternatively use a generic phone-feed check or review at the asset's native size. |
| Offer and CTA | Supply the approved offer and action (recommended). Alternatively assess only the copy and action the creative itself communicates. |

## CLI preview

Replace the sample post URL with the user's URL. The import is free. The preview validates the request shape.

```bash
orc media-imports create --url https://www.tiktok.com/@example/video/7420000000000000000 --get-transcript true --json --dry-run
```

## Deliver

Use the user's language and preserve IDs. Provide the full seven-row table when inspection is possible. Add up to three priority fixes with a retest and state how many rows passed, failed on observed evidence, or remain unverified. Include the review asset and total credits spent versus quoted in the job summary.

```text
**<ad scorecard> × 1** — <report link or inline table>
- Model: n/a · Cost: 0 credits · Job: n/a (<media import ID, if used>)
- Checks: <passing rows>
- Known gaps: <failed or unverified rows>
```

## Errors

| Failure | Action |
| --- | --- |
| Private, expired, blocked, or unsupported URL | Ask for the original upload or a direct media URL the user may share. A sign-in page is insufficient evidence. |
| No transcript | Listen to the audio or use a supplied transcript aligned to the frames. Flag speech checks as unverified when neither is available. |
| No video playback | Inspect timed frames. Ask for missing frames or the original and qualify checks that depend on motion or timing. |
| Optional remake rate missing or HTTP 402 | Deliver the review and pause paid work. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Scoring the thumbnail instead of watching the opening and end card.
- Treating a transcript as proof of readable text or product framing.
- Calling a legible CTA a pass when it asks for the wrong action.
- Spending credits on a replacement because the user requested a review.

## References

- Read before choosing a connection. [Setup](references/core-setup.md)
- Read before resuming a submitted job. [Jobs](references/core-jobs.md)
- Read before quoting a remake. [Cost](references/core-cost.md)
- Read before opening or uploading media. [Media inputs](references/core-media-inputs.md)
- Read before recovering from a shared failure. [Errors](references/core-errors.md)
- Read before gathering evidence and ranking fixes. [Workflow](references/workflow.md)
- Read before assigning a verdict. [QA rubric](references/qa-rubric.md)
