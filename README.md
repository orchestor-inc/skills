English | [日本語](README.ja.md)

# Orchestor Agent Skills — AI video and image generation for Claude Code, Codex and Cursor

Agent skills for Orchestor: text-to-video, image-to-video, AI image generation, product photography, video editing (upscale, captions, reframe, lip sync), text-to-speech, music and dubbing, motion-transfer remixes and timeline assembly. They run models such as Seedance 2.5, Kling, Veo 3.1, Nano Banana 2.1, GPT Image 2.6, Seedream and MAGI-2 through the `orc` CLI or the hosted MCP server, quote the credit cost before every paid job, and check each result before handing it back.

```bash
npx skills@latest add orchestor-inc/skills
```

[Agent setup docs](https://www.orchestor.io/docs/en/agent-setup) · [Skills reference](https://www.orchestor.io/docs/en/agent-resources/skills) · [llms.txt](https://www.orchestor.io/llms.txt) · [Install guide](INSTALL.md) · [Cookbook](COOKBOOK.md)

## Choose a skill

| Skill | Use when you want to |
| --- | --- |
| [orchestor-generate](skills/orchestor-generate/SKILL.md)<br>text-to-image, image editing, text-to-video and image-to-video | Generate images or clips, edit an image with references, or animate first and last frames. |
| [orchestor-product-photoshoot](skills/orchestor-product-photoshoot/SKILL.md)<br>AI product photography | Turn a product photo into packshots, lifestyle images, or other product stills while preserving product details. |
| [orchestor-video-edit](skills/orchestor-video-edit/SKILL.md)<br>AI video editing, upscaling, captions and lip sync | Trim, upscale, reframe, caption, or filter a video, remove a background, or make a portrait speak. |
| [orchestor-audio](skills/orchestor-audio/SKILL.md)<br>text-to-speech, voice change, transcription, music and dubbing | Synthesize speech, change a voice, transcribe audio, generate music, or dub a clip. |
| [orchestor-remix](skills/orchestor-remix/SKILL.md)<br>motion transfer and video remix | Import a reference video, transfer its motion to a new subject, or find a restyle preset. |
| [orchestor-timeline](skills/orchestor-timeline/SKILL.md)<br>video assembly and audio editing | Assemble clips, narration, and music, edit audio ranges, or compose picture-in-picture. |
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
| Quote and then track a job | `orc estimate`, then `orc jobs status` / `orc jobs result` after submission |
| Edit a video | `orc video trim` / `orc video upscale` |
| Synthesize speech or transcribe a recording | `orc tts generate` / `orc stt transcribe` |
| Import or remix a reference clip | `orc media-imports create` / `orc remix motion-transfer` |
| Plan and render a cut | `orc timeline plan` / `orc timeline render` |

Try asking your agent, “Turn this product photo into three white-background packshots. Keep the packaging and label unchanged.” See the [cookbook](COOKBOOK.md) for six recipes that combine the skills.

## Update

Run `npx skills update` if you installed with the skills installer. If you installed a plugin, update it through your agent. For the CLI bundle, update the CLI and rerun `orc setup skills`.

## Documentation

- [CLI](https://www.orchestor.io/docs/en/cli)
- [MCP](https://www.orchestor.io/docs/en/mcp)
- [Models](https://www.orchestor.io/docs/en/models)
- [Agent skills](https://www.orchestor.io/docs/en/agent-resources/skills)
- [Errors](https://orchestor.io/docs/errors)

[MIT license](LICENSE)
