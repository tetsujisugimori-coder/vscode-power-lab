"""Check relative links in Markdown research records without network access."""

from pathlib import Path
import re
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
LINK = re.compile(r"\]\(([^\s)]+)\)")


def main():
    count = 0
    failures = []
    for record in (ROOT / "README.md", *sorted((ROOT / "docs").rglob("*.md"))):
        for match in LINK.finditer(record.read_text(encoding="utf-8")):
            target = urlsplit(match[1])
            if target.scheme or target.netloc or not target.path:
                continue
            count += 1
            resolved = (record.parent / unquote(target.path)).resolve()
            if not resolved.is_relative_to(ROOT) or not resolved.exists():
                failures.append(f"{record.relative_to(ROOT)} -> {match[1]}")
    if failures:
        print("\n".join(failures))
        return 1
    print(f"Markdown relative links: {count}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
