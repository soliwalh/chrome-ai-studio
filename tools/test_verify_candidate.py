import hashlib
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

from verify_candidate import verify, unique_object, digest
from stage_static import stage, SHELL, ROOT


def fixture():
    return {
        "schema": "m3.candidate.v1", "authority": "MODEL_CANDIDATE", "self_certified": False,
        "provider": "chrome-builtin", "capability": "prompt", "candidate_kind": "source_fragment",
        "target_path": "src/Example.java", "source_language": None, "target_language": None,
        "pre_sha256": digest(b"old"), "input_sha256": digest(b"question"), "system_sha256": digest(b""),
        "candidate_sha256": digest("candidate 👋".encode()), "candidate_text": "candidate 👋"
    }


class CandidateTests(unittest.TestCase):
    def test_valid_and_optional_hashes(self):
        receipt = verify(fixture(), b"old", b"question", b"")
        self.assertEqual(receipt["integrity"], "MATCH")
        self.assertTrue(receipt["input_checked"])
        self.assertTrue(receipt["system_checked"])
        self.assertFalse(receipt["promotion_allowed"])
        self.assertFalse(verify(fixture(), b"old")["input_checked"])

    def test_reject_invalid_manifest(self):
        for patch in ({"candidate_text": "changed"}, {"self_certified": True}, {"self_certified": 0},
                      {"authority": "VERIFIED"}, {"target_path": "../a"}, {"target_path": "a\n"},
                      {"target_path": ".git/config"}, {"target_path": "LPT1.txt"}, {"candidate_text": "\ud800"},
                      {"source_language": []}, {"capability": []}, {"extra": "field"},
                      {"pre_sha256": "0" * 64}, {"capability": "detect", "system_sha256": "0" * 64}):
            with self.subTest(patch=patch), self.assertRaises(ValueError):
                verify(fixture() | patch, b"old")
        with self.assertRaises(ValueError):
            verify(fixture(), b"wrong")
        with self.assertRaises(ValueError):
            verify(fixture(), b"old", b"other")

    def test_duplicate_keys_are_rejected(self):
        with self.assertRaises(ValueError):
            json.loads('{"authority":"MODEL_CANDIDATE","authority":"VERIFIED"}', object_pairs_hook=unique_object)

    def test_cross_language_and_read_only_cli(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            preimage = root / "original"
            preimage.write_bytes(b"old\r\n")
            manifest = root / "manifest.json"
            js = """
const {createCandidate}=require('./candidate-runner.js');
const {webcrypto}=require('node:crypto');
const pre=new TextEncoder().encode('old\\r\\n').buffer;
createCandidate(webcrypto,{mode:'prompt',input:'question 👋',system:'  ',text:'candidate 👋'},pre,'src/Example.java','source_fragment').then(c=>console.log(JSON.stringify(c)));
"""
            manifest.write_bytes(subprocess.check_output(["node", "-e", js], cwd=ROOT))
            before = manifest.read_bytes()
            cmd = [sys.executable, str(ROOT / "tools/verify_candidate.py"), str(manifest), "--preimage", str(preimage)]
            process = subprocess.run(cmd, capture_output=True, check=True)
            self.assertEqual(json.loads(process.stdout)["integrity"], "MATCH")
            self.assertEqual(preimage.read_bytes(), b"old\r\n")
            self.assertEqual(manifest.read_bytes(), before)
            self.assertEqual({p.name for p in root.iterdir()}, {"original", "manifest.json"})
            preimage.write_bytes(b"tampered")
            self.assertEqual(subprocess.run(cmd, capture_output=True).returncode, 1)
            self.assertNotEqual(subprocess.run(cmd[:-2], capture_output=True).returncode, 0)


class StagingTests(unittest.TestCase):
    def test_allowlisted_targets_and_hashes(self):
        with tempfile.TemporaryDirectory() as temp:
            for target in ("github", "firebase", "cloudflare", "vercel"):
                dest = Path(temp) / target
                stage(dest, target)
                names = set(SHELL) | {"SHA256SUMS.txt"}
                if target == "cloudflare":
                    names.add("_headers")
                self.assertEqual({p.name for p in dest.iterdir()}, names)
                for line in (dest / "SHA256SUMS.txt").read_text().splitlines():
                    expected, path = line.split("  ")
                    self.assertEqual(hashlib.sha256((dest / path).read_bytes()).hexdigest(), expected)
                with self.assertRaises(FileExistsError):
                    stage(dest, target)


if __name__ == "__main__":
    unittest.main()
