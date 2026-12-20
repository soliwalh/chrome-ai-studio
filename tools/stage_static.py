#!/usr/bin/env python3
"""Stage only the public browser shell into a fresh output directory."""
import argparse
import hashlib
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SHELL = ("index.html", "studio.css", "studio.js", "candidate-runner.js", "sw.js", ".nojekyll")
HEADERS = "/*\n  X-M3-Authority: CANDIDATE_ONLY\n  X-Content-Type-Options: nosniff\n"


def stage(out, target):
    if target not in {"github", "firebase", "cloudflare", "vercel"}:
        raise ValueError("Unknown hosting target")
    for name in SHELL:
        source = ROOT / name
        if not source.is_file() or source.is_symlink():
            raise ValueError("Missing or non-regular shell asset")
    out.mkdir(parents=True, exist_ok=False)
    for name in SHELL:
        shutil.copyfile(ROOT / name, out / name)
    if target == "cloudflare":
        (out / "_headers").write_text(HEADERS, encoding="utf-8", newline="\n")
    lines = [f"{hashlib.sha256(p.read_bytes()).hexdigest()}  {p.name}"
             for p in sorted(out.iterdir()) if p.is_file()]
    (out / "SHA256SUMS.txt").write_text("\n".join(lines) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--target", required=True, choices=["github", "firebase", "cloudflare", "vercel"])
    parser.add_argument("--out", type=Path, default=ROOT / "public")
    args = parser.parse_args()
    stage(args.out, args.target)
