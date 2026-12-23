# Chrome AI Studio invariants

- All model outputs remain MODEL_CANDIDATE, self_certified false. Neither a
  browser-generated hash nor a hosting header nor a verifier receipt proves
  model identity, correctness or authorization.
- No model-output execution, automatic repo writes, application of patches,
  token entry, cloud inference fallback, prompt telemetry or persistence.
- Staging is allowlist-based. No private source, real prompts, personal or
  institutional data, diagnostic logs or credentials in this public repository.
- Reproduce checks in order: source diff review, syntax checks, unit tests,
  cross-language hash verification, static bundle checks, real browser smoke
  test. A published static page is not a qualified model runtime.
- For external Java projects, local candidate promotion remains a separate
  human-reviewed diff, lint, compiler, test and runtime chain. Run the existing
  project's Maven reactor with `-fae`; do not add Maven to this standalone
  dependency-free browser demo purely for ceremony.
- Record actual tool results and unresolved checks; do not infer success from
  document claims. No workflow credential or paid cloud service is required.

## MOP-SCOPED-LLM-1

Read [the scope-bounded LLM refinement invariant](docs/mop/MOP-SCOPED-LLM-1.md).
Start from the smallest sound FILE, PACKAGE, MODULE, PROJECT or qualified
RECIPE scope. Descend to class/method/atom when useful; fold independently
qualified evidence back up. Escalate only on evidenced cross-scope needs.
Retain bounded contract/input closure, SHA-256 preimages, candidate receipt,
gate evidence and unresolved residue. Prefer qualified reusable recipes and
mechanical tools over repeated model generation. Model output remains
MODEL_CANDIDATE, self_certified=false; policy presence is not qualification.

## M3-ADDITIVE-SDK-SURFACE-1

Read [the candidate surface contract](scaffolds/builtin-ai-candidate-20261223/README.md). Preserve existing behavior and
licenses, and expand documented public SDK/API capabilities additively through
optional typed ports. Each unimplemented method must attempt one structured
sanitized log identifying WHAT, HOW, WHY, IN, OUT, EFFECTS, COST, EXAMPLES,
provider source, stable leaf ID and next work; then explicitly reject the call.
Do not log actual sensitive arguments or fabricate provider success. Keep declared
contracts, observed stub refusal and real provider acceptance separate. Qualify
one leaf at a time through the existing MOP recipe and ordered verification gates.
Inventory the actual AGENTS-consuming CI paths; preserve both when present, and
record missing, skipped, or unrun gates explicitly. Policy presence is not proof.
