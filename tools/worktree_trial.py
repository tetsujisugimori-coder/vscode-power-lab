"""Run Git comparisons on fresh copies of the synthetic fixture."""

import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
from time import perf_counter

FIXTURE = Path(__file__).resolve().parents[1] / "fixtures" / "sample"


def experiment(root):
    repo = root / "repo"
    path_a, path_b = root / "task-a", root / "task-b"
    shutil.copytree(FIXTURE, repo)
    env = {key: value for key, value in os.environ.items() if not key.startswith("GIT_")}
    env.update(GIT_CONFIG_GLOBAL=os.devnull, GIT_CONFIG_NOSYSTEM="1", LC_ALL="C")
    operations = []

    def git(directory, *args, expected=0):
        result = subprocess.run(
            ["git", "-c", "user.name=VPL Lab", "-c", "user.email=lab@example.invalid",
             "-C", str(directory), *args],
            env=env, text=True, capture_output=True, timeout=20,
        )
        operations.append({"directory": directory.name, "args": list(args), "exit": result.returncode})
        if result.returncode != expected:
            raise RuntimeError(f"{' '.join(args)}: {result.stderr.strip()}")
        return result.stdout.strip()

    def require(condition, label):
        if not condition:
            raise RuntimeError(label)

    start = perf_counter()
    git(repo, "init", "--initial-branch=main")
    git(repo, "add", ".")
    git(repo, "commit", "-m", "Synthetic baseline")
    base = git(repo, "rev-parse", "HEAD")
    note = repo / "notes.txt"
    original = note.read_text(encoding="utf-8")

    # Two task roles sharing a working directory see each other's uncommitted changes.
    note.write_text("Task A pending\n", encoding="utf-8")
    shared = git(repo, "diff", "--name-only")
    require(shared == "notes.txt", "shared edit missing")
    note.write_text(original, encoding="utf-8")

    git(repo, "worktree", "add", "-b", "task-a", str(path_a), "main")
    git(repo, "worktree", "add", "-b", "task-b", str(path_b), "main")
    require(git(path_a, "rev-parse", "HEAD") == base, "task A base")
    require(git(path_b, "rev-parse", "HEAD") == base, "task B base")
    (path_a / "notes.txt").write_text("Task A result\n", encoding="utf-8")
    require(git(path_a, "status", "--porcelain") == "M notes.txt", "task A diff")
    require(git(path_b, "status", "--porcelain") == "", "task B leaked diff")
    require(git(repo, "status", "--porcelain") == "", "base leaked diff")
    require((path_b / "notes.txt").read_text(encoding="utf-8") == original, "task B leaked bytes")

    # New processes re-read branch and worktree state after the first task stops.
    git(path_a, "add", "notes.txt")
    git(path_a, "commit", "-m", "Task A")
    saved = git(path_a, "rev-parse", "HEAD")
    require(git(path_a, "branch", "--show-current") == "task-a", "task A recovery branch")
    require(git(repo, "rev-parse", "task-a") == saved, "task A recovery commit")
    require(git(path_a, "status", "--porcelain") == "", "task A recovery dirty")

    # Working files remain separate, but incompatible edits still collide at integration.
    (path_b / "notes.txt").write_text("Task B result\n", encoding="utf-8")
    git(path_b, "add", "notes.txt")
    git(path_b, "commit", "-m", "Task B")
    git(repo, "merge", "--ff-only", "task-a")
    git(repo, "merge", "--no-edit", "task-b", expected=1)
    require(git(repo, "diff", "--name-only", "--diff-filter=U") == "notes.txt", "expected conflict")
    git(repo, "merge", "--abort")
    require(git(repo, "rev-parse", "HEAD") == saved, "abort changed integrated commit")
    require(git(repo, "status", "--porcelain") == "", "abort left changes")
    for path in (path_a, path_b):
        git(repo, "worktree", "remove", str(path))

    return {
        "elapsed_ms": round((perf_counter() - start) * 1000),
        "observations": ["shared-edit-visible", "worktrees-clean-and-isolated",
                         "checkpoint-reopened", "integration-conflict-observed",
                         "merge-abort-restored"],
        "git_invocations": len(operations),
        "operations": operations,
    }


if __name__ == "__main__":
    with tempfile.TemporaryDirectory(prefix="vpl-") as folder:
        print(json.dumps(experiment(Path(folder)), ensure_ascii=False, indent=2))
