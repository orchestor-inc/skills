---
name: good-skill
description: >-
  Makes a fixture. Use when: "fixture". NOT for: "production".
license: MIT
metadata:
  version: 1.0.0
argument-hint: "fixture"
allowed-tools: Bash
---

# Orchestor Fixture

## References

- [Read before use](references/core-setup.md)
- [Read before use](references/core-jobs.md)
- [Read before use](references/core-cost.md)
- [Read before use](references/core-media-inputs.md)
- [Read before use](references/core-errors.md)

```bash
orc image generate --prompt 'Literal --no-such-flag' --model fixture --dry-run
orc status --json
```
