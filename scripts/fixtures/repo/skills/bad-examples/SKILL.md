---
name: bad-examples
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
orc image missing
orc image generate --bad-flag true
orc image generate \
  --prompt "Test" --continued-bad-flag no
orc status | orc image generate --piped-bad-flag no
orc creative image generate
```

Orchestor Studio
