#!/usr/bin/env python3
"""Read-only integrity check: no execution, patch application or authority promotion."""
import argparse
import hashlib
import json
import re
import sys

MAX_PREIMAGE = 4 * 1024 * 1024
FIELDS = set("schema authority self_certified provider capability candidate_kind target_path source_language target_language pre_sha256 input_sha256 system_sha256 candidate_sha256 candidate_text".split())
CAPABILITIES = {"prompt", "summarize", "translate", "detect"}
KINDS = {"text_proposal", "unified_diff", "documentation", "source_fragment", "diagnostic_summary"}
LANGUAGES = {"en", "hi", "kn", "fr", "es", "de", "ja"}
HASH_FIELDS = {"pre_sha256", "input_sha256", "system_sha256", "candidate_sha256"}


def unique_object(pairs):
    obj = {}
    for key, value in pairs:
        if key in obj:
            raise ValueError("Duplicate JSON key")
        obj[key] = value
    return obj


def reject_constant(_):
    raise ValueError("Invalid JSON constant")


def read_limited(path, limit):
    with open(path, "rb") as stream:
        result = stream.read(limit + 1)
    if len(result) > limit:
        raise ValueError("File exceeds size limit")
    return result


def digest(data):
    return hashlib.sha256(data).hexdigest()


def hash_ok(value):
    return isinstance(value, str) and re.fullmatch(r"[0-9a-f]{64}", value) is not None


def valid_path(value):
    return (isinstance(value, str) and 0 < len(value) <= 240 and all(
        re.fullmatch(r"[A-Za-z0-9_][A-Za-z0-9_.-]*", part)
        and not part.endswith(".")
        and not re.match(r"^(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)", part, re.I)
        for part in value.split("/")))


def verify(manifest, preimage, input_data=None, system_data=None):
    if not isinstance(manifest, dict) or set(manifest) != FIELDS:
        raise ValueError("Unexpected manifest schema")
    if (manifest["schema"] != "m3.candidate.v1" or manifest["authority"] != "MODEL_CANDIDATE"
            or manifest["self_certified"] is not False or manifest["provider"] != "chrome-builtin"):
        raise ValueError("Invalid authority or provider declaration")
    for field, allowed in (("capability", CAPABILITIES), ("candidate_kind", KINDS)):
        if not isinstance(manifest[field], str) or manifest[field] not in allowed:
            raise ValueError("Unsupported capability or candidate kind")
    if not valid_path(manifest["target_path"]):
        raise ValueError("Invalid target path label")
    source, target = manifest["source_language"], manifest["target_language"]
    if manifest["capability"] == "translate":
        if not isinstance(source, str) or not isinstance(target, str) or source not in LANGUAGES or target not in LANGUAGES or source == target:
            raise ValueError("Invalid language pair")
    elif source is not None or target is not None:
        raise ValueError("Unexpected language pair")
    if not all(hash_ok(manifest[key]) for key in HASH_FIELDS):
        raise ValueError("Invalid SHA-256 declaration")
    text = manifest["candidate_text"]
    if not isinstance(text, str) or not text or len(text.encode("utf-16-le")) > 120000:
        raise ValueError("Invalid candidate text")
    if len(preimage) > MAX_PREIMAGE or digest(preimage) != manifest["pre_sha256"]:
        raise ValueError("Preimage SHA-256 mismatch")
    if digest(text.encode("utf-8")) != manifest["candidate_sha256"]:
        raise ValueError("Candidate SHA-256 mismatch")
    if manifest["capability"] != "prompt" and manifest["system_sha256"] != digest(b""):
        raise ValueError("Unexpected system prompt hash")
    for name, data, max_units in (("input", input_data, 12000), ("system", system_data, 1000)):
        if data is not None:
            decoded = data.decode("utf-8")
            if len(decoded.encode("utf-16-le")) > max_units or (name == "input" and not decoded):
                raise ValueError(f"{name} exceeds size limit")
            if digest(data) != manifest[f"{name}_sha256"]:
                raise ValueError(f"{name} SHA-256 mismatch")
    return {"integrity": "MATCH", "authority": "MODEL_CANDIDATE", "self_certified": False,
            "promotion_allowed": False, "preimage_checked": True, "candidate_checked": True,
            "input_checked": input_data is not None, "system_checked": system_data is not None}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("manifest")
    parser.add_argument("--preimage", required=True, help="Explicit local file; manifest target_path is never opened.")
    parser.add_argument("--input", help="Optional exact UTF-8 input (no added newline).")
    parser.add_argument("--system", help="Optional exact effective UTF-8 system prompt (trimmed for prompt mode).")
    args = parser.parse_args()
    try:
        manifest = json.loads(read_limited(args.manifest, 1024 * 1024).decode("utf-8"),
                              object_pairs_hook=unique_object, parse_constant=reject_constant)
        receipt = verify(manifest, read_limited(args.preimage, MAX_PREIMAGE),
                         read_limited(args.input, 48000) if args.input else None,
                         read_limited(args.system, 4000) if args.system else None)
    except (OSError, ValueError, RecursionError):
        print(json.dumps({"integrity": "REJECTED", "promotion_allowed": False}), file=sys.stderr)
        return 1
    print(json.dumps(receipt, sort_keys=True))
    return 0


if __name__ == "__main__":
    sys.exit(main())
