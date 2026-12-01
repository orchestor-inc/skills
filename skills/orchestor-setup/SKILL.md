---
name: orchestor-setup
description: >-
  Install and connect the Orchestor CLI, MCP server, and agent skills, or diagnose their setup.
  Use when: "install the Orchestor CLI", "sign in to Orchestor", "select a workspace", "connect Orchestor MCP", "install Orchestor skills", "fix orc status", "Orchestor をセットアップして", "ワークスペースを切り替えて".
  Chain with: orchestor-text-to-speech (use the connection for audio work). NOT for: generating images or video (use orchestor-generate) or editing existing video (use orchestor-video-edit).
version: 1.1.2
metadata:
  version: 1.1.2
license: MIT
argument-hint: "[cli|mcp|skills|status] [agent-or-workspace]"
allowed-tools: Bash
---

# Orchestor Setup

Install the Orchestor CLI, connect an agent to the hosted MCP server, install skills, or diagnose an existing setup. Never open, read, or print credential files or keys. Use browser authorization or CI secret injection and report only the status fields needed for diagnosis.

## Quick reference

| User wants | Command or method | Note |
| --- | --- | --- |
| Install the CLI | Official installer | Use the published installer for the operating system. |
| Set up everything in one step | `orc init --skills --mcp` | Signs in, saves the workspace, installs skills and configures hosted MCP for supported agents. |
| Sign in or check the CLI | `orc auth login`, `orc status` | Use browser login locally and `ORCHESTOR_API_KEY` in CI. |
| Choose a workspace | `orc workspaces list`, `orc workspace use` | Confirm the effective workspace with `orc status`. |
| Connect an agent to MCP | `orc setup mcp` | Adds hosted HTTP to `.mcp.json`. For Claude Desktop, add the URL from `--target claude-desktop` under Settings → Connectors. |
| Install public skills | `npx skills@latest add orchestor-inc/skills` | Use `--skill` for one skill and `npx skills update` for updates. |
| Manage CLI-bundled skills | `orc setup skills` | Use `--status` to inspect the bundle and installed state. |

## Workflow

1. **Set up.** Read [setup](references/core-setup.md) once. Identify whether the request concerns CLI access, hosted MCP access, skills, or a combination. **Gate** — Choose the route that matches the user's task.
2. **Review the context.** Check the requested client, project, workspace, and existing non-secret status. Ask at most four questions about decisions you cannot infer. Give two to four options and a recommendation per question. For example, recommend project scope for a repository-only skill install and offer user scope for multiple projects. For unattended work, record any recommended defaults you use. **Gate** — Confirm scope before changing a default workspace or replacing a configuration entry. Leave interactive sign-in pending in unattended work.
3. **Plan.** Identify the configuration or installation scope. For CLI and workspace setup, use `orc status --json` and `orc workspaces list --json`. For the bundled skill inventory, use `orc setup skills --agent claude-code --status` with the requested agent. Preserve existing entries. **Gate** — Use the documented path for the chosen client and skip steps already complete.
4. **Cost gate.** Setup is free. **Gate** — Verify CLI access with `orc status --json` or verify the hosted MCP connection with `image_models_list`.
5. **Apply.** Install, authenticate, select a workspace, or change skills as requested. Run `orc setup mcp` for Claude Code project MCP setup. Use `orc init --skills --mcp` for combined setup. **Gate** — Confirm that each requested step completed or identify the browser or admin step that is pending.
6. **Judge.** Check `orc status` after CLI setup. For hosted MCP, list image models through the agent after OAuth. For skills, confirm the agent can discover the requested skill in the chosen scope. **Gate** — Mark each requested check as passed, failed, or pending.
7. **Fix.** Use the diagnosis table and change the setting responsible for the failure. Recheck after each change and stop after three attempts. **Gate** — Keep confirmed results and report any remaining blocker.
8. **Deliver.** Use the format below. **Gate** — Include the selected workspace, checks that ran, and any pending steps. Keep credentials and raw status JSON out of the report.

## CLI installation and sign-in

On macOS or Linux, use the official installer.

```bash
curl -fsSL https://orchestor.io/install | sh
```

On Windows, use the release for your architecture. See the [CLI installation guide](https://www.orchestor.io/docs/en/cli/installation).

You can run the npm package directly with `npx @orchestor-inc/cli --version`. Its single executable is `orc`.

For combined setup, `orc init --skills --mcp` signs in, saves the default workspace, installs skills, and configures hosted MCP for supported agents. For the non-interactive form, replace `wks_example` with the chosen ID.

```bash
orc init --skills --mcp
orc init --workspace wks_example --agent claude-code --skills --mcp --non-interactive
```

To do the steps one at a time, authorize the CLI in the browser. List accessible workspaces, replace `wks_example` with the chosen ID, and check the final selection.

```bash
orc auth login
orc workspaces list
orc workspace use wks_example
orc status
```

For CI, have the CI secret store inject `ORCHESTOR_API_KEY` into the job environment. Set `ORCHESTOR_WORKSPACE_ID` for the intended workspace if CI needs a specific selection. Check `orc status` in that same runtime. If a credential is missing or invalid, report its status and ask the owner to fix the secret injection.

## MCP and skills

With CLI 0.7.1 or later, run this from the Claude Code project directory.

```bash
orc setup mcp
```

The default `--target project` adds `{"type":"http","url":"https://mcp.orchestor.io/mcp"}` at `mcpServers.orchestor` in `.mcp.json`. Run it even if an older entry might exist. On a conflict, the command exits with code `1` and preserves the file. Show a diff for the `orchestor` entry with secrets redacted, then ask for approval. After approval, manually edit only that entry.

For Claude Desktop, `orc setup mcp --target claude-desktop` prints the URL to add under Settings → Connectors. For Codex and Cursor, use `orc init --skills --mcp` for combined setup or follow the [manual configuration for your agent](references/agents.md). Complete OAuth in the client and select the MCP workspace in the browser. The CLI workspace setting applies to CLI calls.

To install skills from the public repository, run the first command for the full selection or the second for a single skill. Use the update command for an existing public installation.

```bash
npx skills@latest add orchestor-inc/skills
npx skills@latest add orchestor-inc/skills --skill orchestor-text-to-speech
npx skills update
```

To use the CLI bundle, check its available slugs first. The next two commands preview installing the bundled `orchestor-generate` skill and removing its Claude Code link. Remove `--dry-run` to apply a requested change after checking the scope. Recheck status afterward.

```bash
orc setup skills --agent claude-code --status
orc setup skills --agent claude-code --only orchestor-generate --dry-run
orc setup skills --agent claude-code --only orchestor-generate --uninstall --dry-run
```

Use `--agent` to choose the runtime and `--only` to limit the bundle to comma-separated slugs. An explicit agent targets the project unless you add `--global`. Uninstall removes agent links. The shared copy can still be discoverable.

## Deliver

```text
**<setup deliverable> × n** — <config path or connection URL>
- Model: n/a · Cost: 0 credits · Job: n/a
- Checks: <CLI, workspace, MCP, or skill checks that passed>
- Known gaps: <pending steps or none>
```

Reply in the user's language. Report per route if several were requested. Use “pending” when an OAuth step or status check is still outstanding.

## Errors

| Status field | What to check |
| --- | --- |
| `credential.status` | For `unconfigured`, use browser login locally or secret injection in CI. For `invalid`, verify the endpoint and active credential source before reauthorizing. |
| `base_url.value` and `base_url.source` | If the host is unexpected, check whether a flag, environment override, or saved setting selected it. |
| `workspace.id` and `workspace.source` | Check the active override before changing the default. Pick an accessible ID from `orc workspaces list`. |
| `connection.status` | `connected` means the CLI credential was validated. For `unconfirmed`, check endpoint and network reachability. Test MCP separately through the client. |

For further diagnosis, read [troubleshooting](references/troubleshooting.md). Read [errors](references/core-errors.md) for shared API failures.

## Common mistakes

- Printing a key or dumping a credential file to diagnose sign-in.
- Changing the saved workspace while an environment or project override takes precedence.
- Treating an MCP configuration entry as proof that OAuth completed.
- Applying the bundled skill installer to a skill only present in the public repository.
- Treating removal of an agent link as removal of the shared skill copy.

## References

- Read [setup](references/core-setup.md) before installing or selecting a connection route.
- Read [errors](references/core-errors.md) before recovering from a shared CLI or API failure.
- Read [agent paths and configuration](references/agents.md) before connecting MCP or choosing an install scope.
- Read [troubleshooting](references/troubleshooting.md) before diagnosing status, OAuth, or skill discovery.
