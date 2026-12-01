# Contribute to Orchestor skills

Read [AGENTS.md](AGENTS.md) for package conventions and verification commands.

Start a change with a failing behavior eval. Include the original prompt, the observed behavior, and the expected action. Cite the CLI or MCP source for a change to a command, flag, or model constraint. If the source does not answer a question, describe the gap in the pull request.

Update the English and Japanese skill entries together. For a rename, update routes and activation cases, and document how to reinstall in both languages. Edit shared guides under `shared/` and regenerate the copies with `npm run sync-shared`. Run `npm run validate` before opening a pull request. Use request previews for write examples and include the related eval result in your summary.
