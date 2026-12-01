# Brand asset pack production recipe

## Inspect and plan

Open the original art and note the palette values, approved logo variants, minimum clear space, background restrictions and image treatment. If a palette is sampled, record the chosen colors and their roles. Use the cleanest approved product photo for scenes and retain original pixels where label fidelity needs them. Ask for source art if the brief needs an exact logo and only a brand photo is available. Keep generated backgrounds clean for later overlays.

Build one row per planned file and group rows by master. For each row, include role, placement, dimensions, cut line or safe area, source, foreground position, palette, exact overlay instructions and format. Use the following starting points when applicable.

| Placement | Export | Composition |
| --- | --- | --- |
| YouTube profile | 800 × 800 px square working export. Check at the 98 × 98 px display size. | Center a readable approved mark and preview the circular crop. |
| YouTube channel banner | 2560 × 1440 px, up to 6 MB. | The platform documents a centered 1235 × 338 px safe area on its minimum 2048 × 1152 px canvas. Scale this proportionately to about 1544 × 423 px on the 2560 × 1440 px export and check the actual crop preview. |
| LinkedIn Page logo | 400 × 400 px, PNG or JPEG, up to 3 MB. | Use the approved mark with clear space. Test light and dark display. |
| LinkedIn Page cover | 1512 × 256 px, PNG or JPEG, up to 3 MB. | Keep essential art near the center and away from the lower right. Preview the page crop. |
| Pattern or background | 1024 × 1024 px starting tile or the requested canvas. | For a repeating tile, preview a 2 × 2 grid and check all four edges. |
| Mockup or product scene | Use the intended placement. Start with 4:5 for portrait art or 16:9 for a wide master. | Mark the exact overlay surface or keep a blank copy area. Preserve real product features. |

Verify current specifications for the requested platform, account type and placement. [YouTube channel branding](https://support.google.com/youtube/answer/10456525) · [LinkedIn Page image specifications](https://www.linkedin.com/help/linkedin/answer/a563309/image-specifications-for-your-linkedin-pages-and-career-pages)

Reuse one square logo export source for multiple avatars at their individual sizes. Reuse a banner master for a second channel only if its actual pixels, foreground and safe area survive both crops. Layout and export once per destination. Never stretch a master to fill a differently shaped canvas.

## Quote and submit

Check the current model pricing and reference count before choosing the resolution. At minimum, quote a per-image rate × the distinct generated master count for every resolution or rate used. For example, an avatar from the original plus one banner master, one pattern, one mockup and one scene requires four generated images and zero credits for local avatar and derivative exports. If one narrow header needs different composition, add its own master before approval.

Keep the prompt suffix identical where the brand rules are shared. Use this template. "Create [role] for [destination crop]. Use the brand reference for [palette cues]. Follow [palette roles, light direction and surface finish]. Preserve the product reference's [shape and features]. Leave [overlay box or surface] blank. Add no text, marks or claims." Omit the product reference only when the role does not depict the product.

```bash
orc image models get gpt-image-2.6 --json
orc image generate --model gpt-image-2.6 --image-urls https://example.com/brand-mark.png --prompt 'Create a quiet square background of fine diagonal lines using cream #FFF2DE and deep blue #143854. Make the edges repeat. Add no letters or mark. Use the supplied logo as a palette reference only.' --aspect-ratio 1:1 --resolution 1K --num-images 1 --wait --idempotency-key brand-pack-pattern --json --dry-run
orc image generate --model gpt-image-2.6 --image-urls https://example.com/brand-mark.png,https://example.com/bottle.jpg --prompt 'Show the reference bottle on a cream plinth in soft left light with a deep blue background. Preserve the silhouette and finish. Leave the plinth front blank for the supplied artwork. Add no text or mark.' --aspect-ratio 4:5 --resolution 2K --num-images 1 --wait --idempotency-key brand-pack-mockup --json --dry-run
```

Use the actual hosted references in submissions. For MCP use the exposed `generate_image` schema and set the same reference list. Open the first accepted master before continuing. Compare generated color families and visual treatment side by side. Use exact color values for flat fills and overlays in the editor. Rendered shadows and highlights may vary within the approved treatment.

## Composite, export and index

Use the original logo file as an overlay at the correct proportions and clear space. Set exact copy using approved text and type settings. Track any pending or unavailable overlay with its source filename, approved color variant, placement, dimensions and clear space. For a surface with perspective, apply the original mark locally with its aspect ratio preserved on the surface plane. Use a designer handoff if accurate placement cannot be verified.

Make a contact sheet and confirm each exact crop against its own preview. Open the exported files and measure pixels, format and bytes. Write a Markdown or CSV manifest with one row per export and a link to the approved brand sources.

| File and link | Placement | Actual pixels and format | Source/master | Job and cost | Overlay and status |
| --- | --- | --- | --- | --- | --- |
| linkedin/logo.png | Page logo | 400 × 400 PNG | Approved original mark | Local, 0 credits | Original mark, ready |
| linkedin/cover.jpg | Page cover | 1512 × 256 JPEG | Banner master and palette | Source job ID and its cost | Clean area, designer overlay pending |

Record shared production costs once in the pack total. Link the credit-bearing master on each row that uses it. Add asset count, totals, any assumptions and failed checks to the summary.
