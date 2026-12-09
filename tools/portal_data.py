"""Validate and build the offline JavaScript data consumed by the portal."""

import argparse
import json
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
STATES = {"measured", "official", "pending", "planned"}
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
    research = {row["id"]: row["record"] for row in read_json(root / "registry/research.json")}
    seen = set()
    for article in source["articles"]:
        key = article["id"]
        require(key in research and key not in seen and article["record"] == research[key], f"invalid article reference: {key}")
        seen.add(key)
        article["links"].append([
            "GitHubの研究記録",
            "https://github.com/tetsujisugimori-coder/vscode-power-lab/blob/"
            "research/phase-2-portal/" + article["record"],
        ])
        require(article["status"] in STATES and article["sections"] and set(article["sections"]) <= ROOMS,
                f"invalid category or status: {key}")
        require(all(isinstance(article.get(field), str) and article[field].strip() for field in ARTICLE_FIELDS),
                f"missing article field: {key}")
        require(re.fullmatch(r"\d{4}-\d{2}-\d{2}", article["updated"]), f"invalid date: {key}")
        require(article["links"] and all(label and public_https(url) for label, url in article["links"]),
                f"unexpected link: {key}")
    require(seen == set(research), "portal and research registry differ")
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
