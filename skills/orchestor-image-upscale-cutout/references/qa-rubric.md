# Image upscale and cutout QA rubric

Compare each delivered export to its original. Mark applicable rows PASS or FAIL after reopening the final file.

| Row | PASS | FAIL |
| --- | --- | --- |
| Subject shape | Silhouette, geometry, openings and all intended parts match the original. | Missing parts, filled holes, warped geometry or cut-off details. |
| Fine edges | Hair, fur, fabric, lace and semitransparent material retain appropriate variation. | Fringing, jagged edges, smearing, lost strands or harsh opacity. |
| Alpha | The exported PNG has a real alpha channel. Background sample is transparent, solid subject remains opaque, and edges look clean against light and dark. | Baked checkerboard, retained backdrop, holes in solid subject or visible halos. |
| Enhanced detail | Compared at similar display scale and at 100%, important text, texture, color and features remain faithful. | False letters, altered detail, ringing, color shift or loss of fine features. |
| Delivery | The file decodes in the requested format. Measured pixels and aspect ratio match the export target, or the confirmed tier's actual output is reported. | Size or format is assumed, the file is broken, or a local resize is reported as enhancement. |
