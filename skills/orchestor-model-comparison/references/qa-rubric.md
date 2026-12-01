# Model comparison QA rubric

Set the target for each applicable row before submitting. Use the same evidence and PASS rule on each sample. Give the observation behind every FAIL. Use N/A only for criteria that do not apply to the entire comparison and mark an unavailable artifact as unscored.

| Check | PASS | FAIL |
| --- | --- | --- |
| Shared inputs | The saved requests have the same prompt, reference and role, count, and shared settings. | A candidate used a different input or an undocumented setting change. Resolve it before ranking. |
| Brief adherence | The required subject, action, composition, and constraints are visible. | A required element is absent or contradicted. |
| Reference fidelity | The named identity, shape, color, or marking matches the reference wherever required. | A required feature drifts or the reference is ignored. |
| Output format | The artifact opens and matches the required aspect ratio and any agreed resolution or duration. | It is unreadable or outside the agreed settings. |
| Visual integrity | The image or playback has no visible defect that prevents the intended use. | Distortion, clipping, flicker, or extra elements interfere with use. |
| Motion, for clips | The action and camera move follow the planned timing and the subject stays coherent. | A jump, drift, timing error, or unwanted motion changes the shot. |
| Use-case requirement | The prespecified observable test passes, such as a complete, open mug handle. | The named test fails on inspection. |

Rank only outputs meeting the required rows. Compare credits or elapsed time among passing outputs if that is the stated priority. Keep any failed, canceled, or unscored models in the report with their status.
