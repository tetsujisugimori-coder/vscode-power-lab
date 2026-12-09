"""Run read-only checks and produce portable receipts for the public lab fixtures."""

import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
ACTIONS = {
    "unit": [sys.executable, "-m", "unittest", "discover", "-s", "tools"],
    "demo": ["node", "--test", "fixtures/phase2/debug-demo.test.js"],
    "worktree": [sys.executable, "tools/worktree_trial.py"],
    "git": ["git", "status", "--short"],
    "registry": [sys.executable, "tools/check_registry.py"],
    "json": [sys.executable, "-m", "json.tool", "registry/portal.json"],
    "portal": [sys.executable, "tools/portal_data.py", "--check"],
    "links": [sys.executable, "tools/check_links.py"],
}
PUBLIC_FIXTURES = (
    "registry/research.json", "registry/education.json", "registry/portal.json",
    "fixtures/phase2/debug-demo.js", "fixtures/phase2/format.js",
)
CHECKS = ("unit", "demo", "registry", "portal", "links", "worktree")


def run(action):
    result = subprocess.run(ACTIONS[action], cwd=ROOT, capture_output=True, text=True,
                            encoding="utf-8", errors="replace", timeout=90)
    return {"action": action, "exit": result.returncode, "stdout": result.stdout,
            "stderr": result.stderr}


def public_hashes():
    return [
        {"path": path, "bytes": len(content), "sha256": hashlib.sha256(content).hexdigest()}
        for path in PUBLIC_FIXTURES
        for content in [(ROOT / path).read_bytes()]
    ]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=[*ACTIONS, "run-all", "log", "hash", "manifest"])
    parser.add_argument("--output", type=Path)
    options = parser.parse_args()
    if options.action in {"hash", "manifest"}:
        payload = public_hashes()
        code = 0
    else:
        actions = CHECKS if options.action in {"run-all", "log"} else [options.action]
        payload = [run(action) for action in actions]
        code = int(any(item["exit"] for item in payload))
    if options.output:
        with options.output.open("x", encoding="utf-8") as output:
            json.dump(payload, output, ensure_ascii=False, indent=2)
            output.write("\n")
    else:
        sys.stdout.write(json.dumps(payload, ensure_ascii=True, indent=2) + "\n")
    return code


if __name__ == "__main__":
    raise SystemExit(main())
