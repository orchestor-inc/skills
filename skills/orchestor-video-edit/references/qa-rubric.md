# Video edit QA rubric

Open the returned file. Compare it with the input and play the edited region. Inspect frames at the beginning, middle, and end, and around motion or cut points. Listen with sound on for audio edits. Mark each applicable row PASS or FAIL. Record any check you could not perform.

| Check | PASS | FAIL |
| --- | --- | --- |
| Playback and format | The file opens and matches the requested media type. | The file is corrupt, unavailable, or in the wrong format. |
| Trim and audio range | Start and end match the request within the requested precision. Audio is present or removed as requested. | The cut misses its marks, truncates speech, or has the wrong audio. |
| Resolution or filter | Dimensions and visible effect match the request. Edges and details remain usable in motion. | The size or filter is wrong, or the edit adds severe blur, halos, or crop errors. |
| Background | The subject is intact and the mask or cutout holds through motion. | The subject disappears, edges flicker, or background leaks through. |
| Captions | Text matches speech or the supplied SRT. Timing, position, and contrast are readable. | Text is wrong, late, clipped, or unreadable. |
| Reframe | Output ratio is correct and important subjects stay in frame. | Aspect ratio is wrong or important action leaves the frame. |
| Speech match | Mouth motion follows the recording and the face remains recognizable. | Visible drift, missing speech, unstable face, or distorted mouth motion. |
