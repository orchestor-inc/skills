# Agent configuration and skill paths

Use hosted HTTP at `https://mcp.orchestor.io/mcp`. Merge the new server into the existing client configuration. If an `orchestor` entry already exists, review its non-secret settings and confirm the change before replacing it. Use the client's settings UI or have the user merge the snippet if the config contains credentials. Keep authentication tokens out of config snippets.

## Claude Code

From the project directory, register the hosted server. Then open `/mcp` in Claude Code, select `orchestor`, and authenticate in the browser.

```bash
claude mcp add --transport http orchestor https://mcp.orchestor.io/mcp
```

For a shared project configuration, the equivalent HTTP entry in `.mcp.json` is:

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

Merge this entry into `~/.codex/config.toml`.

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

Merge this entry into `.cursor/mcp.json` for the project or `~/.cursor/mcp.json` for your user. Reload Cursor and start OAuth from MCP settings.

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

In **Customize** or **Settings**, open **Connectors** and add a custom connector. Use the name `Orchestor` and the hosted URL. Grant access in the browser and enable the connector in the chat. An organization administrator may be required.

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

## Local MCP registration

The dev CLI exposes `orc setup mcp --target project` (default), which writes `.mcp.json`, and `orc setup mcp --target claude-desktop`, which writes `~/Library/Application Support/Claude/claude_desktop_config.json` on macOS. Both write a local stdio registration. This CLI has no executable `mcp serve` command for that registration. Use the hosted configuration above for a working connection. Codex and Cursor use their own config paths and are outside the `--target` choices.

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
