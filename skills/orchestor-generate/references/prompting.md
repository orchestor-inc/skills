# Prompting for images and video

Use the prompt to describe what should be visible. Set aspect ratio, resolution, count, duration, and reference inputs through the model's supported parameters.

## Still images

1. Name the subject, setting, and attributes to preserve.
2. Define the composition. Specify the crop, viewpoint, placement, and any space to leave clear.
3. Describe the light source, direction, softness, and color when relevant.
4. Add a lens or depth-of-field cue only if it helps explain the desired perspective. For example, a 35 mm lens includes the surroundings. An 85 mm portrait-style view isolates the subject.

Example prompt:

> A red ceramic vase with a narrow neck on a neutral shelf. Center the full vase with space above it. Soft window light from the left. Eye-level 85 mm view with the rim and base in focus.

For an edit, pass the source through `--image-urls` and state what to change and what to preserve. Give each additional reference a role, such as subject, composition, or lighting. Use a mask through `--mask-url` only when the selected model supports it and a bounded edit is needed.

## Video

1. Define the subject, setting, composition, lighting, and lens as for a still.
2. Describe what happens in time. For a short clip, specify one main action and how it starts and ends.
3. Describe the camera separately from the subject. Specify a locked camera, pan, or push-in, with direction and speed. Use one movement per shot when possible.
4. State any sound requirements if the model supports generated audio.

Example prompt:

> At dawn, low clouds drift from left to right over a rocky coast. Frame the water and headland in a wide 35 mm view with soft light from the horizon. The camera moves slowly forward in one continuous shot. Keep the horizon level.

Use `--image-url` to set the opening frame. Add `--end-image-url` on a model that supports both frames and describe how the scene should move between them. Use source frames with compatible crops and consistent subject identity. Check both endpoints during review.

Use `--reference-images` for images that guide subject identity, objects, or visual style throughout the clip. Check which reference types the model accepts and what combinations it supports. For example, MAGI-2 takes reference inputs or a first-and-last frame pair as separate operations.

## Aspect ratio by destination

| Destination | Starting ratio | Framing |
| --- | --- | --- |
| Square catalog or feed still | `1:1` | Keep the subject inside the center area with clearance on all sides. |
| Portrait feed still | `4:5` | Leave enough room above and below the subject. |
| Pinterest-style pin | `2:3` | Compose for a tall still with a clear subject near the center. |
| Full-screen vertical video | `9:16` | Keep essential details clear of the edges and interface overlays. |
| Widescreen video or banner | `16:9` | Compose for the width. Keep the focal subject clear and place any copy space deliberately. |

Use the destination's actual specification when available. Before quoting, check that the ratio is supported for the selected operation. For a multi-format set, reframe the composition for each placement.
