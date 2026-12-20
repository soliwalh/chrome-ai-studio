"""Synthetic tests; no real model output or private source is used."""
import copy
import tempfile
import unittest
from pathlib import Path

from scope_receipt import create, verify, validate, KINDS


class ScopeReceiptTest(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory()
        self.addCleanup(self.temporary.cleanup)
        self.root = Path(self.temporary.name)
        self.source = self.root / "Example.java"
        self.source.write_bytes(b"class Example {}\r\n")
        self.candidate = self.root / "candidate.json"
        self.candidate.write_bytes(b"synthetic detached candidate")

    def make(self, scope="FILE", paths=None):
        return create(self.root, ["Example.java"] if paths is None else paths,
                      self.candidate, "candidate.json", scope, "example",
                      "fixture-revision", 4000, "refine", "fixture-v1")

    def test_all_scopes_remain_unqualified(self):
        for scope in KINDS:
            receipt = self.make(scope)
            result = verify(receipt, self.root, self.candidate)
            self.assertEqual("MATCH", result["integrity"])
            self.assertFalse(result["promotion_allowed"])
            self.assertFalse(result["gate_claims_verified"])
            self.assertEqual(5, len(result["not_passing"]))

    def test_changed_preimage_and_candidate(self):
        receipt = self.make()
        self.source.write_bytes(b"changed")
        with self.assertRaises(ValueError):
            verify(receipt, self.root, self.candidate)
        self.source.write_bytes(b"class Example {}\r\n")
        self.candidate.write_bytes(b"changed")
        with self.assertRaises(ValueError):
            verify(receipt, self.root, self.candidate)

    def test_scope_and_path_rejections(self):
        for paths in ([], ["../Example.java"], ["/Example.java"], ["Example.java", "example.java"]):
            with self.subTest(paths=paths), self.assertRaises(ValueError):
                self.make(paths=paths)
    def test_symlink_rejected(self):
        link = self.root / "alias.java"
        try:
            link.symlink_to(self.source)
        except OSError:
            self.skipTest("Symlink creation unavailable on this platform")
        with self.assertRaises(ValueError):
            self.make(paths=["alias.java"])

    def test_claim_rejections_and_no_authority(self):
        for patch in ({"self_certified": True}, {"promotion_allowed": True}, {"authority": "VERIFIED"},
                      {"input_manifest_sha256": "a" * 64}, {"gates": {}}, {"context_budget": True}):
            with self.subTest(patch=patch), self.assertRaises(ValueError):
                validate(self.make() | patch)
        changed = copy.deepcopy(self.make())
        changed["gates"]["compile"]["state"] = "PASS"
        with self.assertRaises(ValueError):
            validate(changed)
        changed["gates"]["compile"]["evidence_refs"] = ["fixture-log"]
        result = verify(changed, self.root, self.candidate)
        self.assertFalse(result["gate_claims_verified"])
        self.assertFalse(result["promotion_allowed"])

    def test_canonical_order(self):
        (self.root / "Other.java").write_bytes(b"another")
        a = self.make(paths=["Other.java", "Example.java"])
        b = self.make(paths=["Example.java", "Other.java"])
        self.assertEqual(a, b)
