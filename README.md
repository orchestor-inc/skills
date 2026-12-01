English | [日本語](README.ja.md)

# Orchestor Agent Skills — AI video and image generation for Claude Code, Codex and Cursor

Agent skills for Orchestor: text-to-video, image-to-video, AI image generation, product photography, video editing (upscale, captions, reframe, lip sync), text-to-speech, music and dubbing, motion-transfer remixes and timeline assembly. They run models such as Seedance 2.5, Kling, Veo 3.1, Nano Banana 2.1, GPT Image 2.6, Seedream and MAGI-2 through the `orc` CLI or the hosted MCP server, quote the credit cost before every paid job, and check each result before handing it back.

```bash
npx skills@latest add orchestor-inc/skills
```

[Agent setup docs](https://www.orchestor.io/docs/en/agent-setup) · [Skills reference](https://www.orchestor.io/docs/en/agent-resources/skills) · [llms.txt](https://www.orchestor.io/llms.txt) · [Install guide](INSTALL.md) · [Cookbook](COOKBOOK.md)

## Job skills

Finish one job, from brief to checked deliverables.

| Skill | Use when you want to |
| --- | --- |
| [orchestor-ugc-ad-video](skills/orchestor-ugc-ad-video/SKILL.md) | Make a UGC-style ad from a product brief and source assets. |
| [orchestor-ad-creative-variations](skills/orchestor-ad-creative-variations/SKILL.md) | Create distinct ad variants for testing. |
| [orchestor-video-ad-hooks](skills/orchestor-video-ad-hooks/SKILL.md) | Make alternative video openings for an ad. |
| [orchestor-product-video-ad](skills/orchestor-product-video-ad/SKILL.md) | Turn product references into a finished video ad. |
| [orchestor-ecommerce-image-set](skills/orchestor-ecommerce-image-set/SKILL.md) | Create the images needed for an ecommerce listing. |
| [orchestor-youtube-thumbnail](skills/orchestor-youtube-thumbnail/SKILL.md) | Create a thumbnail for a YouTube video. |
| [orchestor-faceless-explainer](skills/orchestor-faceless-explainer/SKILL.md) | Make a narrated explainer using visuals and voiceover. |
| [orchestor-talking-avatar](skills/orchestor-talking-avatar/SKILL.md) | Make a portrait deliver a script as a talking video. |
| [orchestor-video-dubbing](skills/orchestor-video-dubbing/SKILL.md) | Dub a video with lip sync and captions in the target language. |
| [orchestor-social-vertical-video](skills/orchestor-social-vertical-video/SKILL.md) | Prepare a vertical video for social media. |
| [orchestor-background-music](skills/orchestor-background-music/SKILL.md) | Generate a music cue and optionally mix it under a video. |
| [orchestor-captions](skills/orchestor-captions/SKILL.md) | Add checked captions to a video, burned in or as subtitle text. |
| [orchestor-voiceover](skills/orchestor-voiceover/SKILL.md) | Turn a script into a timed narration track. |
| [orchestor-storyboard-to-video](skills/orchestor-storyboard-to-video/SKILL.md) | Turn a storyboard into a consistent, assembled video. |
| [orchestor-landing-hero-video](skills/orchestor-landing-hero-video/SKILL.md) | Make a looping hero video and poster for a landing page. |
| [orchestor-brand-asset-pack](skills/orchestor-brand-asset-pack/SKILL.md) | Expand a logo and palette into on-brand social and marketing assets. |
| [orchestor-image-upscale-cutout](skills/orchestor-image-upscale-cutout/SKILL.md) | Remove backgrounds from images or upscale them. |
| [orchestor-model-comparison](skills/orchestor-model-comparison/SKILL.md) | Compare several models on the same prompt before choosing one. |
| [orchestor-prompt-improve](skills/orchestor-prompt-improve/SKILL.md) | Rewrite a prompt that is giving weak results. |
| [orchestor-batch-generate](skills/orchestor-batch-generate/SKILL.md) | Generate many images or videos from a list and collect them into a delivery folder. |
| [orchestor-ad-creative-review](skills/orchestor-ad-creative-review/SKILL.md) | Score an existing ad and get ranked fixes. |
| [orchestor-ad-reverse-engineer](skills/orchestor-ad-reverse-engineer/SKILL.md) | Break down an ad's structure and write an original brief for your product. |
| [orchestor-trend-remix](skills/orchestor-trend-remix/SKILL.md) | Recreate a trending video's motion with your own character or mascot. |
| [orchestor-ad-resize-pack](skills/orchestor-ad-resize-pack/SKILL.md) | Turn one approved ad into every placement size. |
| [orchestor-ad-localization](skills/orchestor-ad-localization/SKILL.md) | Adapt an ad for other markets: copy, voice, captions. |
| [orchestor-game-ua-ad](skills/orchestor-game-ua-ad/SKILL.md) | Make user-acquisition video ads from real gameplay. |
| [orchestor-virtual-try-on](skills/orchestor-virtual-try-on/SKILL.md) | Show a garment or accessory on a model. |
| [orchestor-social-carousel](skills/orchestor-social-carousel/SKILL.md) | Make a 5–10 slide carousel with matching artwork and copy. |
| [orchestor-article-cover-image](skills/orchestor-article-cover-image/SKILL.md) | Make a cover and social preview image for an article. |
| [orchestor-music-video](skills/orchestor-music-video/SKILL.md) | Make a video cut to a song you own or licensed. |
| [orchestor-picture-story](skills/orchestor-picture-story/SKILL.md) | Make an illustrated story with consistent characters, optionally narrated. |
| [orchestor-podcast-clip-recut](skills/orchestor-podcast-clip-recut/SKILL.md) | Cut short captioned vertical clips from a podcast or interview. |
| [orchestor-character-identity-kit](skills/orchestor-character-identity-kit/SKILL.md) | Build a reference sheet that keeps a character consistent. |
| [orchestor-product-launch-video](skills/orchestor-product-launch-video/SKILL.md) | Make a 30–60 second launch film and vertical cutdowns. |
| [orchestor-campaign-mockup-set](skills/orchestor-campaign-mockup-set/SKILL.md) | Show a campaign visual on billboards, screens and packaging. |

## Core skills

Use one capability, such as speech synthesis or timeline assembly.

| Skill | Use when you want to |
| --- | --- |
| [orchestor-generate](skills/orchestor-generate/SKILL.md)<br>text-to-image, image editing, text-to-video and image-to-video | Generate images or clips, edit an image with references, or animate first and last frames. |
| [orchestor-product-photoshoot](skills/orchestor-product-photoshoot/SKILL.md)<br>AI product photography | Turn a product photo into packshots, lifestyle images, or other product stills while preserving product details. |
| [orchestor-video-edit](skills/orchestor-video-edit/SKILL.md)<br>AI video editing, upscaling, captions and lip sync | Trim, upscale, reframe, caption, or filter a video, remove a background, or make a portrait speak. |
| [orchestor-text-to-speech](skills/orchestor-text-to-speech/SKILL.md)<br>text-to-speech, voice change and transcription | Synthesize speech, choose a voice, change a voice, or transcribe audio. |
| [orchestor-video-remix](skills/orchestor-video-remix/SKILL.md)<br>motion transfer and video remix | Import a reference video, transfer its motion to a new subject, or find a restyle preset. |
| [orchestor-video-timeline](skills/orchestor-video-timeline/SKILL.md)<br>video assembly and audio editing | Assemble clips, narration, and music, edit audio ranges, or compose picture-in-picture. |
| [orchestor-setup](skills/orchestor-setup/SKILL.md)<br>CLI, MCP and skills setup | Install or update the skills, sign in, choose a workspace, or connect MCP. |

## Install

Pick one install method for your agent. See the [installation guide](INSTALL.md) for per-agent paths and connection steps.

<details open>
<summary>Skills installer</summary>

```bash
npx skills@latest add orchestor-inc/skills
npx skills@latest add orchestor-inc/skills --skill orchestor-generate
```

The first command offers the collection. The second installs only the named skill.

</details>

<details>
<summary>Claude Code plugin</summary>

```bash
claude plugin marketplace add orchestor-inc/orchestor-plugin
claude plugin install orchestor@orchestor
```

Reload plugins and authorize Orchestor in `/mcp`. The plugin ships its own pinned skills bundle.

</details>

<details>
<summary>Codex or Cursor</summary>

For the [plugin installer](https://github.com/orchestor-inc/orchestor-plugin#installation), run the command and choose Codex or Cursor when asked. The plugin requires Node.js 24 or later.

```bash
npx plugins add orchestor-inc/orchestor-plugin
```

To install only skills, choose the matching command.

```bash
npx skills@latest add orchestor-inc/skills --agent codex
npx skills@latest add orchestor-inc/skills --agent cursor
```

</details>

<details>
<summary>Orchestor CLI bundle</summary>

```bash
orc setup skills
```

This installs the skills bundled with the installed CLI. Use `orc setup skills --status` to check them.

</details>

<details>
<summary>Manual copy</summary>

From a checkout of this repository, copy a whole skill directory into the agent's skills directory. For Claude Code:

```bash
mkdir -p ~/.claude/skills
cp -R skills/orchestor-generate ~/.claude/skills/
```

</details>

## Quick reference

| Task | CLI command |
| --- | --- |
| Check your connection | `orc status` |
| Browse image or video models | `orc image models list` / `orc video models list` |
| Generate an image or video | `orc image generate` / `orc video generate` |
| Quote and then track a job | Read `data.model.pricing` with the matching `orc <image\|video\|tts\|music> models get <model> --json` command or use the dedicated operation’s price source. After submission, use `orc jobs status` and `orc jobs result`. |
| Edit a video | `orc video trim` / `orc video upscale` |
| Synthesize speech or transcribe a recording | `orc tts generate` / `orc stt transcribe` |
| Import or remix a reference clip | `orc media-imports create` / `orc remix motion-transfer` |
| Plan and render a cut | `orc timeline plan` / `orc timeline render` |

Try asking your agent, “Turn this product photo into three white-background packshots. Keep the packaging and label unchanged.” See the [cookbook](COOKBOOK.md) for six recipes that combine the skills.

## Update

Run `npx skills update` if you installed with the skills installer. If you installed a plugin, update it through your agent. For the CLI bundle, update the CLI and rerun `orc setup skills`.

## Renamed skills

| Previous name | New name |
| --- | --- |
| `orchestor-audio` | [orchestor-text-to-speech](skills/orchestor-text-to-speech/SKILL.md) |
| `orchestor-remix` | [orchestor-video-remix](skills/orchestor-video-remix/SKILL.md) |
| `orchestor-timeline` | [orchestor-video-timeline](skills/orchestor-video-timeline/SKILL.md) |

Music generation moved to `orchestor-background-music`. Video dubbing moved to `orchestor-video-dubbing`.

If you used the skills installer, remove the old names and reinstall from the same project and scope. For a user-level install, add `--global` to both commands.

```bash
npx skills remove orchestor-audio orchestor-remix orchestor-timeline
npx skills@latest add orchestor-inc/skills
```

For a CLI bundle install, remove the old skills with the CLI version that bundled them. Update to the CLI that contains the renamed skills, then reinstall. For removal, use the same `--agent` and `--global` options you used to install.

```bash
orc setup skills --uninstall --only orchestor-audio
orc setup skills --uninstall --only orchestor-remix
orc setup skills --uninstall --only orchestor-timeline
```

```bash
orc init --skills
```

For a user-level reinstall, use `orc setup skills --agent <agent> --global`. Uninstall removes agent symlinks. If your agent reads the shared `.agents/skills/` directory directly, remove the old skill directories from that scope as well.

## Documentation

- [CLI](https://www.orchestor.io/docs/en/cli)
- [MCP](https://www.orchestor.io/docs/en/mcp)
- [Models](https://www.orchestor.io/docs/en/models)
- [Agent skills](https://www.orchestor.io/docs/en/agent-resources/skills)
- [Errors](https://orchestor.io/docs/errors)

[MIT license](LICENSE)
