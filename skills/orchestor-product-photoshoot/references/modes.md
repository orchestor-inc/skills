# Product photoshoot modes

Choose the mode from the intended placement or scene. The modes guide prompt and aspect-ratio choices. Pass the actual product image via `--image-urls` for every mode.

| Mode | Scene and composition | Lighting | Camera | Starting ratio |
| --- | --- | --- | --- | --- |
| `product_shot` | Center the whole product on a seamless white or light-gray backdrop. Leave a margin and keep the front label visible. | Large softbox from one side, with fill if needed for the label. | Eye-level 85 mm view with enough depth of field to show the product edges. | `1:1` |
| `lifestyle_scene` | Put the product in the requested place, such as a kitchen counter or desk. Set its scale using nearby objects. Keep props away from the label. | Natural window light, with shadows that match the room. | 35 mm view wide enough for context. Keep the product and required text in focus. | `4:3` for a wide scene, `4:5` for a feed still. |
| `moodboard_pin` | Arrange the product and a few props in a vertical flat lay. Use a consistent palette around the product. | Diffused daylight with gentle shadows. | Overhead view with the sensor parallel to the layout. | `2:3` |
| `hero_banner` | Put the product on one third of the frame and leave the requested side clear for later copy. | Rim light for separation and a soft key light on the label. | 50 mm eye-level or three-quarter view. Frame for the intended crop. | `16:9` |
| `ad_creative_pack` | Set one scene direction across the set. Reframe for each placement. For scene variants, change one backdrop or prop choice at a time. | Match light direction, softness, and color across shots. | Keep the same lens and product angle across the pack. Shift framing to protect the label and copy space. | `1:1`, `4:5`, and `9:16` as needed. |
| `conceptual_product` | Float the product or add a splash or sculptural prop. Preserve the product geometry. Keep effects clear of the label. | Short flash for a frozen splash, with fill and reflections that agree with the light direction. | 70–85 mm three-quarter view with enough clearance around the effect. | `1:1` |
| `restyle` | Retain the reference composition and product. Change the requested season, environment palette, or mood in the surroundings. | Change light only where requested. Keep the apparent product color accurate. | Match the source viewpoint, crop, and perspective. | Match the input. |

Use the placement's specified ratio when it differs from the starting ratio. If the model lacks the required ratio, plan a crop that preserves all product details or ask before changing the output. For restyle, keep the original ratio through a supported setting or an available crop that preserves composition.

Each prompt should specify the scene, lighting, camera, and main crop. Directly tell the model to preserve the source product's shape, color, label, and logo. Keep original lettering legible. Leave copy space clear of added text, badges, or claims.
