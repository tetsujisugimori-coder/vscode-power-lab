"""Publication safeguards pointed out in the independent review."""

import json
from pathlib import Path
import shutil
from tempfile import TemporaryDirectory
import unittest

from portal_data import build_data


class PortalDataTests(unittest.TestCase):
    def setUp(self):
        temp = TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        source = Path(__file__).resolve().parents[1]
        for directory in ("registry", "docs/research"):
            shutil.copytree(source / directory, self.root / directory)

    def edit(self, change):
        path = self.root / "registry/portal.json"
        content = json.loads(path.read_text(encoding="utf-8"))
        change(content)
        path.write_text(json.dumps(content), encoding="utf-8")

    def test_valid_publication_has_fixed_source_links(self):
        data = build_data(self.root)
        self.assertIn("GitHubの固定研究記録", data)
        self.assertNotIn("/blob/research/phase-2-portal/", data)

    def test_unmeasured_agents_article_cannot_claim_measurement(self):
        def promote_agents(content):
            next(row for row in content["articles"] if row["id"] == "VPL-008")["status"] = "measured"
        self.edit(promote_agents)
        with self.assertRaisesRegex(ValueError, "status contradicts research registry: VPL-008"):
            build_data(self.root)

    def test_exhibit_options_are_required(self):
        self.edit(lambda content: content["exhibits"][0].pop("options"))
        with self.assertRaisesRegex(ValueError, "exhibit must have options"):
            build_data(self.root)

    def test_non_https_article_reference_is_rejected(self):
        self.edit(lambda content: content["articles"][0]["links"].append(["invalid", "javascript:alert(1)"]))
        with self.assertRaisesRegex(ValueError, "unexpected link"):
            build_data(self.root)


if __name__ == "__main__":
    unittest.main()
