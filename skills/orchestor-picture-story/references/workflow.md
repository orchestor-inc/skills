# Produce an illustrated story

## Break the story into pages

Read the whole story and preserve the ending, speaker roles, and causal order. Split on an action, reveal, or decision. Keep one focal action per illustration. For brand work, retain approved claims and use any supplied product photo as a reference for pages showing the product. Reserve space for layout and add exact copy and logos as separate assets. A square page suits a digital book. For a landscape or portrait slideshow, use a contained image with margins or plan matching pages before generation. Keep required text and faces clear of trim or crop zones.

| Page | Beat and continuity | Spoken line | Bounded video hold |
| --- | --- | --- | --- |
| 01 | Fox opens the garden gate. Blue scarf is tied and a seed pouch is closed. | The fox opened the gate with a pouch of seeds. | 5 s |
| 02 | Fox kneels by the planting bed. Scarf stays tied and pouch is now open. | She dug a small hole and planted the first seed. | 5 s |

For English narration, plan around 2–2.5 words per second and leave a short pause for the page turn. Read other languages aloud at a natural pace. Use measured audio boundaries for the actual holds. If narration is absent, set holds by reading time and visual complexity. Save the page IDs, copy, reference roles and slot limits before requesting approval.

## Price the full job

Read [cost](core-cost.md). Check `data.model.pricing` and accepted reference inputs using `orc image models get gpt-image-2.6 --json`. Quote the character sheet and each numbered page, plus any requested cover. Check the exact image-to-image operation and settings for page generation. For voice, use `orc tts models get qwen-audio-3.0-tts --json` and quote each line's characters with the per-request minimum and rounding. Allow for one approved take per page unless additional takes are quoted. For slideshow, use a representative program with bounded holds and `orc timeline plan --stdin --json` to quote the render reserve. Include any other paid layout or audio operation and pause on an unknown required rate.

## Lock characters and illustrate pages

List fixed markers such as face shape, scale, coat, clothing, props and color. Make a clean sheet with front, profile and full-body reference views in neutral light. If the user supplied authorized character art, include it as a reference when producing the sheet. Use few figures per sheet and separate sheets when roles become ambiguous. Inspect the sheet for agreement across its views and save the accepted URL.

Page prompt slots: `[reference roles]. [page action and setting]. [camera and page composition]. [fixed identity and style]. [clear area for typesetting].`

```bash
orc image generate --model gpt-image-2.6 --prompt 'Character reference sheet with front, profile and full-body views of one small red fox. Orange ears, white tail tip, blue scarf. Soft ink on cream paper, no lettering.' --aspect-ratio 1:1 --num-images 1 --idempotency-key fox-reference-01 --wait --json --dry-run
orc image generate --model gpt-image-2.6 --image-urls https://example.com/fox-sheet.png --prompt 'Use reference 1 for the fox. The fox kneels beside a garden bed and plants a seed. An open pouch sits nearby. Orange ears, white tail tip, blue scarf. Soft ink on cream paper, no lettering. Leave a clear corner for page text.' --aspect-ratio 1:1 --num-images 1 --idempotency-key fox-page-02 --wait --json --dry-run
```

Use the accepted sheet on every page showing that character. An accepted neighboring page may be a second reference for prop state or location. Keep the sheet as the identity anchor. Inspect each page at delivery size and together in sequence, then typeset approved copy and place any supplied logo. Name files with padded page numbers and stable extensions.

## Narrate and time the slideshow

Read the model's `voice_family` and verify a compatible catalog voice and language with `orc tts voices list`. Keep the voice and pace fixed. Generate approved spoken wording once per page. If using a supplied recording, cut it at approved page boundaries and reuse it. The example uses Japanese. Choose the actual compatible voice and language for the story.

```bash
orc tts generate --model qwen-audio-3.0-tts --transcript 'キツネは種の袋を持って、庭の門を開けました。' --voice '{"id":"Ono_Anna"}' --language ja --idempotency-key fox-narration-01 --wait --json --dry-run
```

Listen and measure speech in and out. Fit each line and a short pause into its hold. To keep a fixed runtime, revise spoken wording with approval or adjust neighboring holds within the bound. For `audio.parts`, prepare each saved WAV with silence to fill its corresponding hold. Parts play in sequence and accept up to 20 entries. For a longer book, join the padded takes locally, verify the joined duration and upload the WAV for `audio.url`.

Save the measured program as `picture-story.json`. This example assumes two 5 s padded takes. For a silent slideshow, replace `audio` with `{"mode":"silence","duration_seconds":10}`. Use actual workspace URLs.

```json
{
  "audio":{"duration_seconds":10,"parts":[
    {"url":"https://storage.googleapis.com/example-creative-media/pj-files/page-01.wav","duration":5},
    {"url":"https://storage.googleapis.com/example-creative-media/pj-files/page-02.wav","duration":5}
  ]},
  "video":[
    {"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/page-01.png","start":0,"duration":5,"fit":"contain"},
    {"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/page-02.png","start":5,"duration":5,"fit":"contain"}
  ],
  "output":{"width":1080,"height":1080,"fps":30,"format":"mp4"}
}
```

```bash
orc timeline plan --stdin --json --dry-run < picture-story.json
orc timeline render --stdin --json --dry-run < picture-story.json
```

Preview requests as shown, replacing sample URLs and keys. Remove the preview flag from the read-only plan for actual validation and pricing. Require `valid: true` and resolve warnings. Remove it from writes only within approval. Render has no CLI wait or idempotency-key flag. Save returned IDs and follow [jobs](core-jobs.md). Play the slideshow end to end and confirm the measured clip, text and narrated page turns against the [rubric](qa-rubric.md).
