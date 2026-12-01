# Setup troubleshooting

Run the CLI status check from the same project directory and runtime where the problem occurs. Summarize only the fields relevant to the user's issue.

```bash
orc status --json
```

## Read CLI status

In the JSON envelope, these fields are under `data`.

| Field and observation | Action |
| --- | --- |
| `credential.status` is `unconfigured` | Authorize with browser login for interactive sessions. For CI, have the secret owner inject `ORCHESTOR_API_KEY`. |
| `credential.status` is `invalid` | Verify `base_url.value` and then inspect `credential.source`. An injected key can take precedence over browser credentials. Fix the selected source, then rerun status. |
| `credential.status` is `unconfirmed` | Check reachability and the effective endpoint. Retry the check after restoring connectivity. |
| `base_url.value` is unexpected | Use `base_url.source` to identify the flag, `ORCHESTOR_API_URL`, or saved configuration responsible. The default API URL is `https://api.orchestor.io`. |
| `workspace.id` is missing or unexpected | Review `workspace.source`. Precedence is `--workspace`, `ORCHESTOR_WORKSPACE_ID`, project link, saved default, then server default. If access is uncertain, check the workspace list. |
| `connection.status` is `connected` but a workspace request fails | Credential validation succeeded. Check the effective workspace and the permission for the operation. |
| `connection.status` is `unconfirmed` | Check the API host, network, and `health.status`. Health and credential validation are separate checks. |

Never read or display credential files, secret environment values, or MCP authorization tokens. Filter any pasted logs before repeating them. Share only the status, setting source, workspace when relevant, and the next action.

## Check MCP separately

If the server appears in the client but the model list fails, complete OAuth and confirm the browser selected the intended workspace. If reads work and writes fail, check the connection's access grant. A working CLI session does not authorize the hosted MCP client.

## Check skill discovery

Use `orc setup skills --status` with the agent and scope used to install the bundle. Repair a broken link by reinstalling in the same scope. For version drift, reinstall the desired bundled version, or use the public installer if the required skill is absent from the bundle. For a conflict, identify which installer owns the path before replacing it. The bundled installer preserves unmanaged directories.

Uninstall removes target agent symlinks. A canonical copy in the universal directory or a regular directory created as a fallback can remain. Inspect status and report whether the skill remains discoverable in the requested client. For public skills, use the public installer's update path.

See [Orchestor CLI setup](https://www.orchestor.io/docs/en/cli/setup) and [API errors](https://orchestor.io/docs/errors).
