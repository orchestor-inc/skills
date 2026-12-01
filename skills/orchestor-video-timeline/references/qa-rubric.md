# Timeline QA rubric

Open the rendered MP4 or each audio result. Compare it with the approved program. Watch the first and last seconds and both sides of every boundary. Listen at joins and under narration. Mark each applicable row PASS or FAIL and record any check you could not perform.

| Check | PASS | FAIL |
| --- | --- | --- |
| Order and duration | The clip order, start and end frames, and total duration match the plan. | A segment is missing, out of order, or cut at the wrong point. |
| Boundaries and coverage | Cuts and transitions occur at the planned times, with no unexpected gaps or padding. | There are unexpected black frames, freezes, or abrupt changes in sound or picture. |
| Audio and mix | Speech is clear and in sync. Soundtrack levels, ducking, and silence match the plan. | Speech is clipped or masked, music distorts, or sound plays where silence was requested. |
| Audio join or split | Concat returns one file in part order. Split returns playable files in range order with the correct boundaries. | A part or range is absent, out of order, or cut incorrectly. |
| Compose layout | The image stays in the requested region and preserves important picture content. | It covers unintended content or uses the wrong position, crop, or scale. |
| Format | The file opens with the requested container, dimensions, frame rate, and usable audio. | Playback fails or an output setting differs from the request. |
