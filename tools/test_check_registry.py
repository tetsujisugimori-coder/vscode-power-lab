import json
from pathlib import Path
import shutil
import tempfile
import unittest

from check_registry import validate


class RegistryTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        source = Path(__file__).resolve().parents[1]
        shutil.copytree(source / "registry", self.root / "registry")
        shutil.copytree(source / "docs" / "research", self.root / "docs" / "research")

    def edit(self, name, change):
        path = self.root / "registry" / f"{name}.json"
        rows = json.loads(path.read_text(encoding="utf-8"))
        change(rows)
        path.write_text(json.dumps(rows), encoding="utf-8")

    def test_valid_registries(self):
        expected = tuple(
            len(json.loads((self.root / "registry" / f"{name}.json").read_text(encoding="utf-8")))
            for name in ("research", "education")
        )
        self.assertEqual(validate(self.root), expected)

    def test_duplicate_research_id(self):
        self.edit("research", lambda rows: rows.append(rows[0]))
        with self.assertRaisesRegex(ValueError, "duplicate id"):
            validate(self.root)

    def test_unknown_research_id(self):
        self.edit("education", lambda rows: rows[0].update(research_id="VPL-999"))
        with self.assertRaisesRegex(ValueError, "unknown research id"):
            validate(self.root)

    def test_duplicate_candidate_id(self):
        self.edit("education", lambda rows: rows[1].update(id=rows[0]["id"]))
        with self.assertRaisesRegex(ValueError, "duplicate id"):
            validate(self.root)

    def test_unexpected_state(self):
        self.edit("research", lambda rows: rows[0].update(states=["unproven"]))
        with self.assertRaisesRegex(ValueError, "invalid states"):
            validate(self.root)

    def test_wrong_record_for_known_id(self):
        self.edit("research", lambda rows: rows[0].update(record=rows[1]["record"]))
        with self.assertRaisesRegex(ValueError, "heading does not match"):
            validate(self.root)

    def test_record_outside_allowed_directory(self):
        self.edit("research", lambda rows: rows[0].update(record="registry/research.json"))
        with self.assertRaisesRegex(ValueError, "missing or outside"):
            validate(self.root)

    def test_priority_boolean(self):
        self.edit("education", lambda rows: rows[0].update(priority=True))
        with self.assertRaisesRegex(ValueError, "priority"):
            validate(self.root)

    def test_missing_exercise(self):
        self.edit("education", lambda rows: rows[0].pop("exercise"))
        with self.assertRaisesRegex(ValueError, "exercise"):
            validate(self.root)


if __name__ == "__main__":
    unittest.main()
