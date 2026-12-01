# Image and video QA rubric

Open the actual artifact. Compare the prompt and supplied references against each applicable row. Inspect stills at output size. Play clips end to end, pause on the first and last frames, and scrub through transitions. Mark rows PASS or FAIL. Mark inapplicable rows N/A. If a required check cannot be performed, record it as unverified in Known gaps.

| Row | Applies to | PASS | FAIL |
| --- | --- | --- | --- |
| Brief and subject | Image and video | Required subject, scene, and style are present. | Subject, scene, or a required detail is wrong or missing. |
| Reference and edit fidelity | Reference jobs | The specified identity, composition, and protected elements match. Changes stay within the requested scope. | A protected element changes, the wrong reference is followed, or unwanted edits appear. |
| Framing and format | Image and video | Actual framing, aspect ratio, and requested resolution preserve the main subject at the intended destination. | The file has the wrong format settings, or the crop obscures a required element. |
| Visual integrity | Image and video | Edges, anatomy, shadows, and any requested text look coherent at viewing size. | Warped geometry, broken lettering, artifacts, or inconsistent lighting distract from the subject. |
| Motion and duration | Video | The clip has the requested duration. Subject action and camera direction are consistent, and the clip plays without unwanted jumps or flicker. | Duration is wrong, motion stalls or jumps, or the subject or scene drifts. |
| Start and end frames | Video with frame inputs | The requested endpoints match the framing and subject of the supplied images. The transition is coherent. | A specified endpoint is missing or visibly different, or the transition introduces unintended cuts. |
| Audio | Video with an audio requirement | Required sounds are present and aligned, or the clip is silent when requested. | Sound is missing, unwanted, distorted, or out of sync. |

Use the failed row to pick the smallest fix. Check the full output again after each change.
