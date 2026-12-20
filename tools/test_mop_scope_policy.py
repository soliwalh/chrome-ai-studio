"""Policy presence checks reject missing references, scopes and authority markers."""
from pathlib import Path
import tempfile
import unittest

from check_mop_scope_policy import POLICY, scope_policy_issues


class ScopePolicyTest(unittest.TestCase):
    def test_scope_policy_presence(self):
        document = (Path(__file__).resolve().parents[1] / POLICY).read_text(encoding="utf-8")
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            target = root / POLICY
            target.parent.mkdir(parents=True)
            (root / "AGENTS.md").write_text("MOP-SCOPED-LLM-1 " + POLICY, encoding="utf-8")
            target.write_text(document, encoding="utf-8")
            self.assertEqual([], scope_policy_issues(root))
            target.write_text(document.replace("| RECIPE |", "| OTHER |"), encoding="utf-8")
            self.assertIn("Missing scope: RECIPE", scope_policy_issues(root))
            target.write_text(document.replace("self_certified=false", "self_certified=true"), encoding="utf-8")
            self.assertIn("Missing policy marker: self_certified=false", scope_policy_issues(root))
            target.unlink()
            self.assertTrue(scope_policy_issues(root))
