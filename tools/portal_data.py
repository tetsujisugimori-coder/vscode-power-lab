"""Validate and build the offline JavaScript data consumed by the portal."""

import argparse
import json
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
VERIFIED_STATES = {"実操作確認済み", "比較実験済み", "再現性確認済み"}
DOCUMENTED_STATE = "公式資料確認済み"
ROOMS = {"standard", "agents", "git", "cli", "debug", "extensions"}
ARTICLE_FIELDS = (
    "title", "purpose", "target", "version", "environment", "procedure",
    "result", "failure", "caution", "reproduce", "education", "updated",
)


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def public_https(url):
    link = urlsplit(url)
    return link.scheme == "https" and bool(link.hostname) and not link.username and not link.password


def require(condition, message):
    if not condition:
        raise ValueError(message)


def build_data(root):
    source = read_json(root / "registry/portal.json")
    revision = source.pop("record_revision")
    require(isinstance(revision, str) and re.fullmatch(r"[0-9a-f]{40}", revision),
            "record_revision must pin a Git commit")
    research = {row["id"]: row for row in read_json(root / "registry/research.json")}
    seen = set()
    for article in source["articles"]:
        key = article["id"]
        require(key in research and key not in seen and article["record"] == research[key]["record"],
                f"invalid article reference: {key}")
        record = article["record"]
        require(re.fullmatch(r"docs/research/[a-z0-9-]+\.md", record) and (root / record).is_file(),
                f"invalid record path: {key}")
        seen.add(key)
        article["links"].append([
            "GitHubの固定研究記録",
            f"https://github.com/tetsujisugimori-coder/vscode-power-lab/blob/{revision}/{record}",
        ])
        states = set(research[key]["states"])
        observed = bool(states & VERIFIED_STATES)
        status_matches = {
            "measured": observed,
            "official": DOCUMENTED_STATE in states,
            "pending": not observed,
            "planned": bool(states == {"未調査"}),
        }
        require(status_matches.get(article["status"], False), f"publication status contradicts research registry: {key}")
        require(article["sections"] and set(article["sections"]) <= ROOMS, f"invalid category: {key}")
        require(all(isinstance(article.get(field), str) and article[field].strip() for field in ARTICLE_FIELDS),
                f"missing article field: {key}")
        require(re.fullmatch(r"\d{4}-\d{2}-\d{2}", article["updated"]), f"invalid date: {key}")
        require(article["links"] and all(label and public_https(url) for label, url in article["links"]),
                f"unexpected link: {key}")
    require(seen == set(research), "portal and research registry differ")
    for exhibit in source["exhibits"]:
        require(all(isinstance(exhibit.get(key), str) and exhibit[key].strip()
                    for key in ("title", "prompt", "initial")), "missing exhibit text")
        options = exhibit.get("options")
        require(isinstance(options, list) and bool(options), "exhibit must have options")
        for option in options:
            require(isinstance(option, list) and len(option) == 2
                    and all(isinstance(text, str) and text.strip() for text in option),
                    "exhibit option must have a label and a result")
    require(all(public_https(item["source"]) for item in source["comparison"]), "invalid comparison link")
    require(all(not url or public_https(url) for _, _, url in source["projects"]), "invalid project link")

    source["education"] = read_json(root / "registry/education.json")
    return "window.VPL_DATA = " + json.dumps(source, ensure_ascii=False, indent=2) + ";\n"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    try:
        rendered = build_data(ROOT)
        output = ROOT / "portal/data.js"
        if args.check:
            require(output.read_text(encoding="utf-8") == rendered, "run python tools/portal_data.py to rebuild data.js")
        else:
            output.write_bytes(rendered.encode("utf-8"))
    except (KeyError, OSError, TypeError, ValueError) as error:
        print(error, file=sys.stderr)
        return 1
    print("Portal data OK")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
