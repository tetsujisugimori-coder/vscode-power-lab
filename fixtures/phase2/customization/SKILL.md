---
name: vpl-read-ledger
description: Run only the VS Code Power Lab synthetic research registry validation.
---

Run from the vscode-power-lab root. Confirm `registry/research.json` and `registry/education.json` are the public lab registries. Then execute `python tools/check_registry.py` once. The command reads the public registries and research Markdown headings. Do not change either registry during this check and do not read user settings.

Return the exact exit status, research and education counts if present, and the tool version used. If files are missing or the command fails, report that observation and stop this sample without repairs.
