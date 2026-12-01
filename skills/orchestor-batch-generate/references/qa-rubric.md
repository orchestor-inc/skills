# Batch generation QA rubric

Use one checklist per row and record observations for failed checks. Verify that the manifest reconciles to the quote and run ledger before delivery.

| Check | PASS | FAIL |
| --- | --- | --- |
| Source identity | Row ID, original record order, and normalized values agree with the input. | The row was renumbered, dropped, or associated with another prompt or reference. |
| Output count | Delivered artifacts and their job IDs account for the requested count. | Outputs are missing, duplicated, or counted against the wrong row. |
| Media | Each linked asset opens and meets the row's ratio and other required settings. | A URL is broken, the file is unreadable, or the settings do not match. |
| Brief and reference | The required subject and constraints are visible and match the approved reference where applicable. | The subject, visible product details, or required action has changed. |
| Cost | Quote and actual charge are distinguishable. Each job is counted once and unknown charges are marked. | The manifest double counts charges or equates an unknown charge with zero. |
| Delivery | Paths, URLs, and statuses match the ledger. Missing assets have a reason and recovery action. | A passing asset is omitted or a pending or failed row is marked complete. |

For a failed asset, name the specific check and retain any passing files from the same row. Retry transport faults using the original request or ID. Quote any change to the generation plan before new paid work.
