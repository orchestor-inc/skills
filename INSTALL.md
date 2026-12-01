English | [日本語](INSTALL.ja.md)

# Install Orchestor skills

Pick one skills install method per agent. Connect the agent to hosted MCP or set up the CLI in the environment where the agent runs.

## Quick start

Run the skills installer from your project. To choose a single skill, add `--skill orchestor-generate`.

```bash
npx skills@latest add orchestor-inc/skills
```

For combined CLI, skills, and hosted MCP setup, install the CLI and run `orc init --skills --mcp`. It signs in, saves the workspace, and sets up skills and hosted MCP for supported agents.

```bash
curl -fsSL https://orchestor.io/install | sh
orc init --skills --mcp
```

You can also run `npx @orchestor-inc/cli --version` directly. The npm package has a single executable, `orc`. To select a specific version, use `npx @orchestor-inc/cli@0.7.1 --version`.

To do the same steps one at a time, install the CLI, sign in, and check the selected workspace.

```bash
curl -fsSL https://orchestor.io/install | sh
orc auth login
orc status
orc workspaces list
orc workspace use WORKSPACE_ID
```

Replace `WORKSPACE_ID` with a workspace you can access. For CI, inject `ORCHESTOR_API_KEY` from your secret store and select the workspace with `--workspace`.

## Connect hosted MCP

With CLI 0.7.1 or later, run `orc setup mcp` from your Claude Code project directory. For combined setup with Codex or Cursor, run `orc init --skills --mcp` and add `--agent codex` or `--agent cursor` to select the client.

| Command | Result |
| --- | --- |
| `orc setup mcp` or `orc setup mcp --target project` | Adds `{"type":"http","url":"https://mcp.orchestor.io/mcp"}` at `mcpServers.orchestor` in the project's `.mcp.json`. |
| `orc setup mcp --target claude-desktop` | Prints the hosted URL. Add it as a custom connector in Settings → Connectors. |

If `.mcp.json` already contains a different `orchestor` entry, the command exits with code `1` and preserves the file. Show a diff limited to that entry with secrets redacted, then ask for approval before editing it manually. Complete OAuth in the client and choose the workspace in the browser.

## Claude Code

For skills and hosted MCP in one install, use the plugin. It requires Node.js 24 or later.

```bash
claude plugin marketplace add orchestor-inc/orchestor-plugin
claude plugin install orchestor@orchestor
```

Run `/reload-plugins` in Claude Code. Open `/mcp` and authorize the Orchestor workspace. If you installed only the skills, use `orc setup mcp` from the project directory. If you need to register MCP manually, use Claude Code's native command.

```bash
claude mcp add --transport http orchestor https://mcp.orchestor.io/mcp
```

For manual skills, use `.claude/skills/` in the project or `~/.claude/skills/` for your user.

## Codex

Install the skills for Codex.

```bash
npx skills@latest add orchestor-inc/skills --agent codex
```

For manual installation, use `.agents/skills/` in the project or `~/.agents/skills/` for your user. The CLI bundle's Codex target uses these locations. [Codex skill paths](https://developers.openai.com/api/reference/cli)

If you need to connect hosted MCP manually, add the server and complete OAuth.

```bash
codex mcp add orchestor --url https://mcp.orchestor.io/mcp
codex mcp login orchestor
```

Start a new session after configuring MCP.

## Cursor

Install the skills for Cursor.

```bash
npx skills@latest add orchestor-inc/skills --agent cursor
```

For manual installation, use `.cursor/skills/` or `.agents/skills/` in the project. The user-level equivalents are `~/.cursor/skills/` and `~/.agents/skills/`. The CLI bundle's Cursor target uses `.agents/skills/`. [Cursor skill paths](https://prod.cursor.com/help/customization/skills)

If you need to connect hosted MCP manually, merge this entry into `.cursor/mcp.json` for the project or `~/.cursor/mcp.json` for your user.

```json
{
  "mcpServers": {
    "orchestor": {
      "url": "https://mcp.orchestor.io/mcp"
    }
  }
}
```

Reload Cursor, then authenticate the server in MCP settings.

## Other agents

Use the skills installer or copy the full skill directory under `.agents/skills/` or `~/.agents/skills/` if your agent reads those paths. For hosted MCP, add `https://mcp.orchestor.io/mcp` as a remote HTTP server and complete OAuth. See the client-specific connection examples. [MCP setup](https://www.orchestor.io/docs/en/mcp)

## Copy or install a bundled skill

Copy the entire skill directory from a checkout of this repo into the chosen skills directory, including `references/`. For example, for Claude Code:

```bash
mkdir -p ~/.claude/skills
cp -R skills/orchestor-generate ~/.claude/skills/
```

If the CLI is installed, you can use its bundled copy. Choose your agent with `--agent`. Add `--global` for a user-level install.

```bash
orc setup skills --agent codex
orc setup skills --agent codex --status
```

To install the plugin for Codex or Cursor, use the plugin installer's agent picker. See the plugin README for verified support and requirements. [Orchestor plugin](https://github.com/orchestor-inc/orchestor-plugin#installation)

```bash
npx plugins add orchestor-inc/orchestor-plugin
```

## Install prompt for your agent

```text
Set up Orchestor in this agent. Follow https://github.com/orchestor-inc/skills/blob/main/INSTALL.md.
Install orchestor-setup and orchestor-generate for the current project, unless
they are already installed. Reuse an authorized Orchestor MCP connection if
present. Otherwise follow the hosted MCP steps for this agent. If hosted MCP
is unavailable, set up CLI access. Show me the proposed diff with secrets
redacted and ask before replacing any conflicting MCP entry. Tell me when I
need to complete sign-in or select a workspace. Verify access by listing
image models. Do not submit a generation job or read credential files.
```

## Verify and update

Ask your agent, “List the Orchestor image models available in my workspace.” It can use `image_models_list` over MCP or `orc image models list --json` on the CLI.

Run `npx skills update` for skills installed through the skills installer. For a CLI bundle, update the CLI and rerun `orc setup skills`. For a manual install, refresh the checkout and replace the complete skill directory. Update a plugin through your agent.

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

## Troubleshooting

| Symptom | Action |
| --- | --- |
| The agent cannot find the skill | Confirm that the directory from the matching agent section contains `<skill-name>/SKILL.md`. Start a new session. |
| The agent loads two copies | Keep one install method in the affected scope. Check bundled installs with `orc setup skills --status`. |
| MCP is configured but has no workspace access | Complete OAuth in the agent and choose the intended workspace. CLI sign-in is separate. |
| The CLI reports the wrong workspace | Check `orc status` and list accessible workspaces with `orc workspaces list`. Select the intended workspace. |
| A documented CLI command is missing | Check the installed surface with `orc agent-help` and reinstall the current CLI. |
