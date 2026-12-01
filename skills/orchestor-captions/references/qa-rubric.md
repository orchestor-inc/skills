# Captions QA rubric

Mark each applicable row PASS or FAIL from the checked SRT and playback. Record the cue number or timecode of a failure. Mark checks that cannot be performed as unverified.

| Check | PASS | FAIL |
| --- | --- | --- |
| Cut and language | Captions match the locked cut and approved language. The MP4 preserves framing and source audio. | The recording, language, framing, or audio changed. |
| Accuracy | Playback confirms words, speakers, names, numbers, and any required sound cues. | Words change the intended meaning or required cues are missing. |
| Cue timing | Cue starts and ends follow the words through the first, middle, and last passages. Cues stay ordered, within the cut, and free of overlap. | Cues lead, lag, persist into the next speaker, drift, or fall outside the cut. |
| Lines and reading speed | Breaks preserve phrases. Cues meet the chosen line count, character limit, and characters per second. | A cue overruns a limit or splits a meaningful unit. |
| Readability | At target display size the chosen style stays readable over both dark and bright frames. | Text is clipped, obscured, or hard to read. |
| Platform placement | Player controls, faces, and any required graphics clear the entire caption box. | Caption text overlaps a UI element or a subject the viewer needs to see. |
| File validation | UTF-8 SRT reopens in a player, or the checked MP4 plays with the reviewed cues. | Invalid timestamps, broken characters, or missing captions prevent use. |
