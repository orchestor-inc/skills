# Agent configuration and skill paths

## CLI setup

Use Orchestor CLI 0.7.1 or later. Run `orc setup mcp` from the Claude Code project directory. The default `--target project` adds `mcpServers.orchestor` to `.mcp.json` and leaves an identical hosted entry in place. Run it when ready to write the file. This command does not implement a `--dry-run` preview.

For combined CLI, skills, and hosted MCP setup, run `orc init --skills --mcp`. Use `--agent` to select a specific agent, such as `codex` or `cursor`. Those clients use their own configuration paths. The `orc setup mcp` targets are `project` and `claude-desktop`.

For Claude Desktop, run `orc setup mcp --target claude-desktop` to print the URL, then add it in Settings → Connectors.

A different `orchestor` entry makes `orc setup mcp` exit with code `1` and leave `.mcp.json` untouched. If the CLI reports a conflict or you find one during manual setup, show a diff limited to the `orchestor` entry with secrets redacted, then ask for approval. After approval, manually edit only that entry. If the config contains credentials, use the client's settings UI or have the user merge the snippet. Keep authentication tokens out of config snippets.

## Claude Code

After `orc setup mcp`, open `/mcp` in Claude Code, select `orchestor`, and authenticate in the browser. If you need to register the server manually, use Claude Code's native command from the project directory.

```bash
claude mcp add --transport http orchestor https://mcp.orchestor.io/mcp
```

To configure the shared project manually, merge this entry into `.mcp.json`.

```json
{
  "mcpServers": {
    "orchestor": {
      "type": "http",
      "url": "https://mcp.orchestor.io/mcp"
    }
  }
}
```

## Codex

If you set up Codex manually, merge this entry into `~/.codex/config.toml`.

```toml
[mcp_servers.orchestor]
url = "https://mcp.orchestor.io/mcp"
```

Authorize access in the browser, verify registration, then open a fresh Codex session.

```bash
codex mcp login orchestor
codex mcp list
```

## Cursor

If you set up Cursor manually, merge this entry into `.cursor/mcp.json` for the project or `~/.cursor/mcp.json` for your user. Reload Cursor and start OAuth from MCP settings.

```json
{
  "mcpServers": {
    "orchestor": {
      "url": "https://mcp.orchestor.io/mcp"
    }
  }
}
```

## Claude.ai and Claude Desktop

In **Customize** or **Settings**, open **Connectors** and add a custom connector named `Orchestor` with `https://mcp.orchestor.io/mcp`. Grant access in the browser and enable the connector in the chat. An organization administrator may be required.

## VS Code

Merge the server into `.vscode/mcp.json`. In the Command Palette, use **MCP: List Servers**, start `orchestor`, and authorize it.

```json
{
  "servers": {
    "orchestor": {
      "type": "http",
      "url": "https://mcp.orchestor.io/mcp"
    }
  }
}
```

## Windsurf

Merge the server into `~/.codeium/windsurf/mcp_config.json`. Enable it in Cascade and complete OAuth.

```json
{
  "mcpServers": {
    "orchestor": {
      "serverUrl": "https://mcp.orchestor.io/mcp"
    }
  }
}
```

## OpenCode

Merge the server into `opencode.json` in the project or `~/.config/opencode/opencode.json` for your user. Follow the client guide to authorize the server and verify the connection.

```json
{
  "mcp": {
    "orchestor": {
      "type": "remote",
      "url": "https://mcp.orchestor.io/mcp",
      "oauth": {}
    }
  }
}
```

## Verify hosted access

Select the workspace and access level in the OAuth browser flow. In the agent, ask for the workspace's image models using `image_models_list`. This read-only check works with the default Read-only grant. If a later task needs write access, grant Read and write in the OAuth connection.

## Skill discovery

These are the paths used by the bundled CLI installer.

| Agent target | Project | User |
| --- | --- | --- |
| `claude-code` | `.claude/skills` | `~/.claude/skills` |
| `codex`, `cursor`, `gemini-cli`, `copilot`, `cline`, `amp`, `universal` | `.agents/skills` | `~/.agents/skills` |
| `windsurf` | `.windsurf/skills` | `~/.codeium/windsurf/skills` |

The CLI keeps the canonical copy in the universal path and adds agent links when the agent has a separate path. With no agent specified, the installer targets user-level Claude Code. An explicit agent uses project scope by default. Add `--global` for user scope.

For public skills, let the `skills` installer select the discovery directory for your client. Its project path for Codex, Cursor, and OpenCode is `.agents/skills`. Its user paths are `~/.agents/skills` for Codex, `~/.cursor/skills` for Cursor, and `~/.config/opencode/skills` for OpenCode. Claude Code uses its dedicated paths from the table. For a manual installation, copy the complete skill directory, including its references, into a supported skills directory. Open a fresh agent session to confirm discovery.

See [Orchestor MCP client setup](https://www.orchestor.io/docs/en/mcp/clients) and [agent skills](https://www.orchestor.io/docs/en/agent-resources/skills).
