# Executable scope receipt for local model candidates

Read [the common policy](MOP-SCOPED-LLM-1.md). A downloaded Studio manifest
contains unverified model text and an original-file digest. Run the existing
candidate verifier first. The common scope receipt then associates any
detached candidate artifact with a bounded list of exact source preimages
from a stable local checkout.

```sh
python3 tools/verify_candidate.py model-candidate.json --preimage /local/checkout/src/Example.java
python3 tools/scope_receipt.py init --workspace /local/checkout --path src/Example.java --candidate model-candidate.json --candidate-label model-candidate.json --scope FILE --scope-id example --revision fixture-revision --budget 4000 --operation refine --tool-version local-v1 > receipt.json
python3 tools/scope_receipt.py verify receipt.json --workspace /local/checkout --candidate model-candidate.json
```

These are illustrative local paths, not a command to write to any repository.
Repeat --path for required context files. The receipt candidate digest covers
the detached JSON bytes; the Studio manifest verifier separately checks the
model-text digest. No network request, model evaluation, source write or
automatic promotion occurs. The receipt starts with all gates NOT_RUN.
Claimed PASS or FAIL requires evidence references, and other states require
reasons. Verification confirms content integrity, not the truth of gate
claims or actual Git identity. The source manifest is not a complete prompt
or dependency closure; scope and budget are declared metadata. Review and
qualified project-specific gates remain mandatory.

Bounds: 128 regular portable relative source files, 4 MiB each, 32 MiB
combined, 4 MiB detached candidate, 256 KiB receipt, no traversal, hidden
segments, symlinks or case collisions. Use immutable/stable snapshots;
hostile concurrent filesystem edits are outside this reference. No browser
model or real repository data is included in the synthetic tests.
