---
name: orchestor-ad-reverse-engineer
description: >-
  Turn the observed structure of a public video ad into a reusable template and an original brief for the user's product.
  Use when: "reverse engineer this ad", "break down this ad's beats", "extract the shot sequence", "turn this ad into a script template", "adapt this ad's pacing for my product", "この広告の構成を分解して", "自社商品向けに撮影台本を作って".
  Chain with: orchestor-ugc-ad-video (creator-led production), orchestor-product-video-ad (product-led production).
  NOT for: scoring an existing creative (use orchestor-ad-creative-review) or transferring a reference video's motion (use orchestor-video-remix).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<public ad URL> <your product and approved facts> [placement] [CTA]"
allowed-tools: Bash
---

# Orchestor ad reverse engineering

Observe the public ad the user identifies. Record its timing and persuasive functions, turn those functions into a reusable template, and write a fresh brief for the user's product. The reference is for analysis only. Use authorized production assets and original shots, dialogue, captions, and audio.

## Quick reference

| Need | Route | Check |
| --- | --- | --- |
| Import a public ad video | `orc media-imports create`, then `orc media-imports get` | Request the TikTok transcript and use the saved video for visual evidence. |
| Extract the sequence | Playback or timed frames plus available transcript | Verify cuts, timing, shots, speech, captions, and CTA. |
| Write the original brief | Timed shot, script, and caption table | Tie every claim and asset to the user's product. |
| Make the ad on request | `orchestor-ugc-ad-video` or `orchestor-product-video-ad` | Route by creator-led or product-led treatment and quote before spending. |

## Workflow

1. **Setup.** Read [setup](references/core-setup.md). Choose the CLI or exposed MCP tools for imports in the intended workspace. **Gate** — The source can be viewed with an authorized route or the user can provide an accessible copy.
2. **Intake.** Read the source link, attachments, brief, and prior decisions. Confirm the exact source ad, the user's product assets, approved facts, audience, placement, language, and CTA. Ask only open questions in one batch of up to four with two to four options and a recommendation each. Unattended, record defaults and use placeholders for missing product facts. **Gate** — Identify the exact ad before analysis and the actual product before writing product-specific copy.
3. **Plan and cost.** Plan three outputs in order: observed beat table, reusable template, and original production brief. The import and writing cost 0 Orchestor credits. If production is requested, quote the whole job at the handoff using verified model and operation rates. **Gate** — Analysis and writing stay free. Paid work requires its own covered quote.
4. **Import and inspect.** On TikTok use `orc media-imports create --url POST_URL --get-transcript true --json`. On Instagram omit `--get-transcript`. Retain `media_import_id` and poll with `orc media-imports get IMPORT_ID --json` until the saved video is ready. Use playback for other accessible ad pages or request an authorized video file or direct URL. Watch and listen, or inspect timestamped frames and the best available transcript. **Gate** — Each observation is tied to actual evidence and missing channels are recorded.
5. **Break down the ad.** Follow the [workflow](references/workflow.md). The beat table records time in/out, beat and hook, shots and cuts, voiceover function, captions, reveal or proof, CTA, and evidence. Map each field to the corresponding reusable slot. Record what is observed and label interpretations as such. Turn the persuasive sequence into slots with timing ranges and functions. **Gate** — Every filled template slot maps to an observed beat or a clearly labeled editorial decision.
6. **Draft the original brief.** Give the user's product its own concept, shots, performer or product treatment, narration, overlays, and CTA. Use human likenesses and voices only with consent. Leave footage, music, logos, people, copy, and claims from the reference out of the brief's production inputs. **Gate** — The brief can be produced using the user's approved assets and supported facts alone.
7. **Judge and fix.** Mark the [rubric](references/qa-rubric.md) PASS or FAIL. Check time ranges, claims, assets, and originality. Fix one failed variable per round, starting with edits to the table or wording. Stop after three rounds and list unresolved gaps. **Gate** — The brief passes the applicable checks or names the items awaiting evidence or approval.
8. **Deliver and hand off.** Send the three outputs in the user's language. For a requested creator-led ad, hand the original brief and product assets to `orchestor-ugc-ad-video`. For a product-led ad, use `orchestor-product-video-ad`. Wait on the paid job's quote unless already covered. An unattended job requires a stated budget covering every paid stage. **Gate** — The handoff contains only approved production material and identifies remaining decisions.

## Intake options

| Missing decision | Choices |
| --- | --- |
| Source ad | Exact public post URL (recommended). Alternatively provide the authorized original file or a direct media URL. |
| Product and proof | A product photo and one approved, demonstrable feature (recommended). Alternatively supply a product page with approved claims or request a blank template. |
| Treatment and placement | Preserve the functional sequence and use the intended platform (recommended). Alternatively use a creator-led vertical demo or a product-led spot. |
| CTA and language | Approved action and copy language (recommended). Alternatively use a neutral draft CTA in the brief's language and mark it for approval. |

## CLI preview

Replace the sample TikTok URL with the user's public ad. Use the returned saved URL for inspection.

```bash
orc media-imports create --url https://www.tiktok.com/@example/video/7420000000000000000 --get-transcript true --json --dry-run
```

## Deliver

Return the source URL and evidence coverage, observed beat table, reusable template, and original brief. Mark missing assets or approvals. Add a job summary listing the outputs, total spent versus quoted, and the handoff route.

```text
**<beat map, template, or original brief> × 1** — <link or inline output>
- Model: n/a · Cost: 0 credits · Job: n/a (<media import ID, if used>)
- Checks: <rubric rows passed>
- Known gaps: <or none>
```

## Errors

| Failure | Action |
| --- | --- |
| Unsupported host or private, expired, or blocked ad | Use authorized playback if accessible or ask for a shareable video file. Leave timings pending until observed. |
| Transcript missing | Listen to the source or request a timed transcript. Mark speech as unverified when unavailable. |
| Unverified product claim | Remove it or mark it as a placeholder pending evidence. |
| Request to reuse a recognizable performer, tagline, recorded voice, or shot | Keep the persuasive function and write a distinct original treatment using authorized inputs. |

Read [shared errors](references/core-errors.md) before retrying.

## Common mistakes

- Inferring shots from transcript cues or inventing exact cut times.
- Presenting a persuasive interpretation as measured performance.
- Passing the imported ad to a generation model as a production reference.
- Carrying source claims or exact lines into the user's script.

## References

- Read before connecting. [Setup](references/core-setup.md)
- Read before tracking a submitted job. [Jobs](references/core-jobs.md)
- Read before quoting production. [Cost](references/core-cost.md)
- Read before passing a file or post URL. [Media inputs](references/core-media-inputs.md)
- Read before retrying after a shared failure. [Errors](references/core-errors.md)
- Read before extracting beats or drafting the brief. [Workflow](references/workflow.md)
- Read before sending the brief to production. [QA rubric](references/qa-rubric.md)
