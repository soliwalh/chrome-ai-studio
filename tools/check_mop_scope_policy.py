#!/usr/bin/env python3
"""Check presence of the MOP scope policy; not a semantic compliance verifier."""
from pathlib import Path
import sys

POLICY = "docs/mop/MOP-SCOPED-LLM-1.md"
SCOPES = ("FILE", "PACKAGE", "MODULE", "PROJECT", "RECIPE")


def scope_policy_issues(root):
    issues = []
    try:
        agents = (root / "AGENTS.md").read_text(encoding="utf-8")
        if POLICY not in agents or "MOP-SCOPED-LLM-1" not in agents:
            issues.append("AGENTS.md must reference MOP-SCOPED-LLM-1")
        document = (root / POLICY).read_text(encoding="utf-8")
        if not document.startswith("# MOP-SCOPED-LLM-1 "):
            issues.append("Incorrect scope policy version")
        for scope in SCOPES:
            if f"| {scope} |" not in document:
                issues.append(f"Missing scope: {scope}")
        for marker in ("MODEL_CANDIDATE", "self_certified=false", "preimage",
                       "--fail-at-end", "idempotence"):
            if marker not in document:
                issues.append(f"Missing policy marker: {marker}")
    except (OSError, UnicodeError) as error:
        issues.append(f"Cannot read scope policy: {error}")
    return issues


def main():
    root = Path(__file__).resolve().parents[1]
    issues = scope_policy_issues(root)
    if issues:
        print("\n".join(issues), file=sys.stderr)
        return 1
    print("MOP scope policy presence PASS (5 scopes; not execution certification)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
