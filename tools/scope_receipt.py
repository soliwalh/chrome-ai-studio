#!/usr/bin/env python3
"""Bounded, read-only scope receipt creation and integrity verification.

This tool never executes candidates, verifies the truth of claimed gate
results, changes a repository, or promotes model material.
"""
import argparse
import hashlib
import json
import re
import stat
import sys
from pathlib import Path

KINDS = ("FILE", "PACKAGE", "MODULE", "PROJECT", "RECIPE")
GATES = ("diff", "lint", "compile", "tests", "runtime")
STATES = ("PASS", "FAIL", "SKIPPED", "NOT_APPLICABLE", "NOT_RUN")
MAX_FILE = 4 * 1024 * 1024
MAX_TOTAL = 32 * 1024 * 1024
MAX_FILES = 128
MAX_RECEIPT = 256 * 1024
FIELDS = {"schema", "scope_kind", "scope_id", "parent_scope", "source_revision",
          "operation", "context_budget", "tool_version", "preimages",
          "input_manifest_sha256", "contract_refs", "occurrence_refs",
          "candidate_sha256", "candidate_path", "authority", "self_certified",
          "gates", "residual", "escalation_reason", "promotion_allowed"}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def token(value):
    return (isinstance(value, str) and 1 <= len(value) <= 240
            and re.fullmatch(r"[A-Za-z0-9_][A-Za-z0-9_.:/-]*", value) is not None)


def path_label(value):
    return (isinstance(value, str) and 1 <= len(value) <= 240 and all(
        re.fullmatch(r"[A-Za-z0-9_][A-Za-z0-9_.-]*", part)
        and not part.endswith(".")
        and not re.match(r"^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)", part, re.I)
        for part in value.split("/")))


def hex_digest(value):
    return isinstance(value, str) and re.fullmatch("[0-9a-f]{64}", value) is not None


def sha(data):
    return hashlib.sha256(data).hexdigest()


def canonical(value):
    return json.dumps(value, ensure_ascii=True, sort_keys=True, separators=(",", ":")).encode("ascii")


def unique_object(pairs):
    value = {}
    for k, v in pairs:
        require(k not in value, "duplicate JSON key")
        value[k] = v
    return value


def invalid_constant(_):
    raise ValueError("invalid JSON constant")


def limited_read(path, limit):
    # Explicit, regular, non-symlink local files in a stable snapshot only.
    require(stat.S_ISREG(path.lstat().st_mode), "input must be a regular non-symlink file")
    with path.open("rb") as stream:
        data = stream.read(limit + 1)
    require(len(data) <= limit, "input exceeds byte limit")
    return data


def source_entries(workspace, paths):
    require(1 <= len(paths) <= MAX_FILES, "invalid preimage count")
    require(all(path_label(p) for p in paths), "invalid path label")
    require(len({p.lower() for p in paths}) == len(paths), "duplicate/case-colliding path")
    root = workspace.resolve(strict=True)
    require(root.is_dir(), "workspace must be directory")
    total = 0
    result = []
    for label in sorted(paths):
        path = root
        for part in label.split("/"):
            path = path / part
            require(not path.is_symlink(), "symlink not allowed in source path")
        data = limited_read(path, min(MAX_FILE, MAX_TOTAL - total))
        total += len(data)
        result.append({"path": label, "sha256": sha(data)})
    return result


def manifest_hash(entries):
    return sha(b"MOP-PREIMAGE-MANIFEST-V1\0" + canonical(entries))


def references(value):
    return (isinstance(value, list) and len(value) <= 128
            and all(token(item) for item in value) and len(set(value)) == len(value))


def validate(receipt):
    require(isinstance(receipt, dict) and set(receipt) == FIELDS, "unexpected receipt fields")
    require(receipt["schema"] == "mop.scope-receipt.v1", "schema mismatch")
    require(receipt["authority"] == "MODEL_CANDIDATE" and receipt["self_certified"] is False
            and receipt["promotion_allowed"] is False, "authority escalation forbidden")
    require(receipt["scope_kind"] in KINDS and token(receipt["scope_id"]), "invalid scope")
    require(token(receipt["source_revision"]) and token(receipt["operation"])
            and token(receipt["tool_version"]), "invalid scope metadata")
    parent = receipt["parent_scope"]
    require(parent is None or (isinstance(parent, str) and token(parent)
            and parent != receipt["scope_id"]), "invalid parent scope reference")
    budget = receipt["context_budget"]
    require(type(budget) is int and 1 <= budget <= 1_000_000, "invalid context budget")
    require(path_label(receipt["candidate_path"]) and hex_digest(receipt["candidate_sha256"]),
            "invalid detached candidate declaration")
    entries = receipt["preimages"]
    require(isinstance(entries, list) and 1 <= len(entries) <= MAX_FILES, "invalid preimages")
    for item in entries:
        require(isinstance(item, dict) and set(item) == {"path", "sha256"}
                and path_label(item["path"]) and hex_digest(item["sha256"]), "invalid preimage")
    paths = [item["path"] for item in entries]
    require(paths == sorted(paths) and len({p.lower() for p in paths}) == len(paths),
            "preimages must have sorted unique portable paths")
    require(hex_digest(receipt["input_manifest_sha256"])
            and receipt["input_manifest_sha256"] == manifest_hash(entries), "manifest hash mismatch")
    for key in ("contract_refs", "occurrence_refs", "residual"):
        require(references(receipt[key]), "invalid reference list")
    require(receipt["escalation_reason"] is None or token(receipt["escalation_reason"]),
            "invalid escalation reference")
    gates = receipt["gates"]
    require(isinstance(gates, dict) and set(gates) == set(GATES), "incomplete gate matrix")
    for gate in gates.values():
        require(isinstance(gate, dict) and set(gate) == {"state", "evidence_refs", "reason"},
                "invalid gate record")
        require(gate["state"] in STATES and references(gate["evidence_refs"]), "invalid gate status")
        if gate["state"] in ("PASS", "FAIL"):
            require(bool(gate["evidence_refs"]), "pass/fail declaration requires evidence reference")
        require(gate["reason"] is None or token(gate["reason"]), "invalid gate reason")
        if gate["state"] != "PASS":
            require(gate["reason"] is not None, "non-pass gate requires reason")
    return receipt


def create(workspace, paths, detached, candidate_path, kind, scope_id, revision, budget,
           operation, tool_version, parent=None):
    entries = source_entries(workspace, paths)
    data = {"schema": "mop.scope-receipt.v1", "scope_kind": kind, "scope_id": scope_id,
            "parent_scope": parent, "source_revision": revision, "operation": operation,
            "context_budget": budget, "tool_version": tool_version, "preimages": entries,
            "input_manifest_sha256": manifest_hash(entries), "contract_refs": [],
            "occurrence_refs": [], "candidate_sha256": sha(limited_read(detached, MAX_FILE)),
            "candidate_path": candidate_path, "authority": "MODEL_CANDIDATE",
            "self_certified": False, "gates": {
                name: {"state": "NOT_RUN", "evidence_refs": [], "reason": "not-executed"}
                for name in GATES}, "residual": [], "escalation_reason": None,
            "promotion_allowed": False}
    return validate(data)


def verify(receipt, workspace, detached):
    validate(receipt)
    require(source_entries(workspace, [p["path"] for p in receipt["preimages"]])
            == receipt["preimages"], "stale preimage")
    require(sha(limited_read(detached, MAX_FILE)) == receipt["candidate_sha256"],
            "candidate hash mismatch")
    return {"integrity": "MATCH", "authority": "MODEL_CANDIDATE",
            "self_certified": False, "promotion_allowed": False,
            "gate_claims_verified": False, "source_revision_verified": False,
            "not_passing": [g for g in GATES if receipt["gates"][g]["state"] != "PASS"]}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    subs = parser.add_subparsers(dest="command", required=True)
    init = subs.add_parser("init", help="Write an all-NOT_RUN receipt to stdout")
    check = subs.add_parser("verify", help="Verify source and detached candidate bytes")
    for sub in (init, check):
        sub.add_argument("--workspace", required=True, type=Path)
        sub.add_argument("--candidate", required=True, type=Path)
    init.add_argument("--path", action="append", required=True)
    init.add_argument("--candidate-label", required=True)
    init.add_argument("--scope", required=True, choices=KINDS)
    init.add_argument("--scope-id", required=True)
    init.add_argument("--parent-scope")
    init.add_argument("--revision", required=True)
    init.add_argument("--budget", type=int, required=True)
    init.add_argument("--operation", required=True)
    init.add_argument("--tool-version", required=True)
    check.add_argument("receipt", type=Path)
    args = parser.parse_args()
    try:
        if args.command == "init":
            result = create(args.workspace, args.path, args.candidate, args.candidate_label,
                            args.scope, args.scope_id, args.revision, args.budget,
                            args.operation, args.tool_version, args.parent_scope)
        else:
            receipt = json.loads(limited_read(args.receipt, MAX_RECEIPT).decode("utf-8"),
                                 object_pairs_hook=unique_object, parse_constant=invalid_constant)
            result = verify(receipt, args.workspace, args.candidate)
    except (ValueError, OSError, TypeError, RecursionError):
        print(json.dumps({"integrity": "REJECTED", "promotion_allowed": False}), file=sys.stderr)
        return 1
    print(json.dumps(result, sort_keys=True, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
