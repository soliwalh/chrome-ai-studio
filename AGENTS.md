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
