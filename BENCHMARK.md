# Skill design references

| Pinned reference | Practice used here |
| --- | --- |
| [Higgsfield skills at 2700040](https://github.com/higgsfield-ai/skills/tree/27000402070db19d958789d05b3b52b6f4718d7c) | Trigger and near-miss descriptions, portable skill folders, reference validation, and cookbook recipes. |
| [Superpowers at bb92a77](https://github.com/obra/superpowers/blob/bb92a77741419a4ab5f06e711a283343f1ada0c3/skills/writing-skills/SKILL.md#the-iron-law-same-as-tdd) | Demonstrate a failing eval before editing a skill and rerun it in a fresh session. |
| [Impeccable at 3e3a917](https://github.com/pbakaus/impeccable/tree/3e3a9179e01a60265000ce239c0a99803ec1e60d) | Test routing across skills with positive requests and nearby negative cases. |
| [Scenario skills at 0a105d2](https://github.com/scenario-labs/skills/tree/0a105d211a153584e697583b1f33d3562bcd6ab9) | Evaluate the command plan before execution and require a stated budget for unattended spend. |
| [Vercel Agent Skills at 063bee9](https://github.com/vercel-labs/agent-skills/tree/063bee94c3f4df8453406c830b0a7df0f2860278) | Discovery index, archive digests, and repository layout. See [third-party notices](THIRD_PARTY_NOTICES.md). |
| [Supabase agent skills at c9be0e9](https://github.com/supabase/agent-skills/tree/c9be0e931b7930f7d02126d04774d904c381e7d7) | Show per-agent installation paths and preserve single-skill installation. |
| [Cloudflare docs at 5acee0d](https://github.com/cloudflare/cloudflare-docs/tree/5acee0d8151a171c59d7df276a7a27f2ba0fcf1d) | Provide a pasteable prompt to let an agent follow the installation guide. |

Orchestor-specific flags, media requirements, and error behavior come from the installed CLI, the public API contract, and MCP tool definitions. Regenerate `evals/cli-surface.json` with `npm run snapshot-cli` when the CLI changes.
