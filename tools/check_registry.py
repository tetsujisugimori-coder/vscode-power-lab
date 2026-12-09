"""Check the two research registries without contacting external services."""

import json
from pathlib import Path
import re
import sys

STATES = {
    "未調査", "公式資料確認済み", "実操作確認済み", "比較実験済み", "再現性確認済み",
    "実用化候補", "実用化済み", "教材候補", "制約・不具合確認済み",
}
DESTINATIONS = {"Gemini-toranomaki", "programming-learning-lab"}
EDUCATION_TEXT = (
    "title", "audience", "objective", "prerequisites", "difficulty", "research_id",
    "example", "exercise", "caution", "status", "destination",
)


def read_rows(path):
    rows = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(rows, list) or not rows or any(not isinstance(row, dict) for row in rows):
        raise ValueError(f"{path.name}: expected a non-empty list of objects")
    return rows


def require_ids(rows, prefix):
    ids = set()
    for row in rows:
        value = row.get("id")
        if not isinstance(value, str) or not re.fullmatch(rf"{prefix}-[0-9]{{3,}}", value):
            raise ValueError(f"{prefix}: invalid id {value!r}")
        if value in ids:
            raise ValueError(f"{value}: duplicate id")
        ids.add(value)
    return ids


def require_text(row, fields):
    for field in fields:
        value = row.get(field)
        if not isinstance(value, str) or not value.strip():
            raise ValueError(f"{row['id']}: {field} must be non-empty text")


def text_list(value):
    return isinstance(value, list) and bool(value) and all(
        isinstance(item, str) and item.strip() for item in value
    )


def validate(root):
    research = read_rows(root / "registry" / "research.json")
    education = read_rows(root / "registry" / "education.json")
    research_ids = require_ids(research, "VPL")
    require_ids(education, "EDU")

    docs = (root / "docs" / "research").resolve()
    for row in research:
        require_text(row, ("title", "scope", "record"))
        states = row.get("states")
        if not text_list(row.get("areas")):
            raise ValueError(f"{row['id']}: invalid areas")
        if not text_list(states) or len(states) != len(set(states)) or not set(states) <= STATES:
            raise ValueError(f"{row['id']}: invalid states")
        candidate = Path(row["record"])
        record = (root / candidate).resolve()
        if candidate.is_absolute() or not record.is_relative_to(docs) or not record.is_file():
            raise ValueError(f"{row['id']}: research record missing or outside docs/research")
        first_line = record.read_text(encoding="utf-8").splitlines()[:1]
        if not first_line or not first_line[0].startswith(f"# {row['id']} "):
            raise ValueError(f"{row['id']}: research record heading does not match")

    for row in education:
        require_text(row, EDUCATION_TEXT)
        if row["research_id"] not in research_ids:
            raise ValueError(f"{row['id']}: unknown research id")
        if row["destination"] not in DESTINATIONS:
            raise ValueError(f"{row['id']}: unknown destination")
        priority = row.get("priority")
        if type(priority) is not int or priority < 1:
            raise ValueError(f"{row['id']}: priority must be a positive integer")
    return len(research), len(education)


def main():
    try:
        research_count, education_count = validate(Path(__file__).resolve().parents[1])
    except (OSError, ValueError) as error:
        print(error, file=sys.stderr)
        return 1
    print(f"Research: {research_count}, education: {education_count}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
