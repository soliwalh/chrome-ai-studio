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

## Priority 0 — M3Scale / Machine-Oriented Programming code-entry invariant (owner-locked 2026-12-06)

Every change that enters this repository follows owner invariant **SYNEXIA-OWNER-LOCK-M3SCALE-MOP-1**, kept in the private Synexia convergence workspace. M3Scale is the scaffolding protocol for Machine-Oriented Programming, and FLLDCIM is how the machine moves through it.

- **Downward:** project → module → package → file → code element. Extract cohesive behavior into private atoms so each upstream method reads as a composition of private and public atoms, and keep its contract unchanged. Cohesion matters more than line count.
- **Across:** independent files may be transformed in parallel. The unit of independence is the **sealed contract**: API/ABI, behavior, exceptions, state, ordering, concurrency, serialization and resources. A change that crosses it is widened to the parent and verified there.
- **Upward:** rebuild dependencies from imports, then resolved symbols, then runtime evidence. Exact, normalized-logic, structural and SimHash fingerprints nominate reuse candidates. They never prove equivalence.
- **Code becomes protocol:** an admitted atom states what it requires, guarantees and can affect, and what evidence makes substitution safe. Unrecognized structure is recorded as typed residue, never guessed.
- **Parallel candidates, serial truth:** workers produce candidates and proofs. Only verified changes advance shared state, through serial admission and merge commits. No model or agent certifies its own output.
- **Verification order:** diff → linter → compile → tests → runtime. Results are recorded literally as PASS, FAIL, HOLD or NOT_RUN.
- **History decides:** inventory history and every PR state before changing an owner, preserve the additive superset, and restore lost code from exact history.

Existing license, provenance, custody and repository-specific rules stay in force. This pointer is a policy record, not evidence that any code has already been transformed or verified.

<!-- SYNEXIA-LDD-1:begin -->
## Owner invariant — LDD: Log-Driven Scaffolding Development (2026-12-24)
Apply LDD across all owned accounts, repositories, projects, agents, code, tests and documentation. LDD extends MOP-STUB-LOG-FILL and FLLDCIM under locked M3Scale v3.3; reuse existing engines, not parallel authorities. Accept prompt/chat/TODO/FAQ as typed intent. Pin source and contracts; scaffold repository → project → module → package → file/class → method → imports/resolved dependencies and behavioral atoms. Record structured drill-down and drill-up events with stable unit/parent IDs, caller/callee edges, source hashes, contract, inputs/outputs (redacted digests), effects, exceptions, evidence and remaining TODOs. Preserve API/ABI/behavior; no fake success or forced extraction. Stubs delegate to a reference when available or explicitly report unimplemented. CPU-first regex, parsers, compiler attribution, dependency graphs, M3/MOP recipes and Luhn summaries produce bounded packets; CPU-LLM/local model fills only typed residue. Verify atom → file → package → module → project → repository, reopening affected callers and callees. Use existing diff/lint/compile/test/runtime gates, one writer and fixed-point checks; PASS/FAIL/HOLD/NOT_RUN must reflect real evidence. Logs are observations, not complete behavioral proof. Keep private diagnostic instrumentation out of product postimages; never log secrets. Deposit permitted source, docs, tests, logs, checkpoints and unresolved work in canonical GitHub/Drive custody. Refine LDD itself by this loop. Policy installation is not execution proof.
<!-- SYNEXIA-LDD-1:end -->


## Owner invariant — SYNEXIA-LDD-1 (2026-12-24)
<!-- SYNEXIA-LDD-1 -->
Apply [Log-Driven Scaffolding Development](https://github.com/hsoliwal/com.synexia/blob/e3cbb518d372899a38ab4ac8ff690f38965e483c/docs/M3-SCALE/invariants/SYNEXIA-LDD-1.md) to code, tests, documentation and research. Chat/TODO -> pinned contract -> top-down scaffold and structured logs -> CPU-first M3/MOP extraction and bounded CPULLM residual -> one atom recipe -> independent gates -> bottom-up caller/dependency closure -> evidence ledger and next TODO. Preserve behavior, existing gates, rights and local policy; never fake stub success or log secrets. Summaries are context only; missing evidence HOLD. Policy installation is not executed compliance.

<!-- SYNEXIA-LDD-2026-12-24:BEGIN -->
## Mandatory LDD — Log-Driven Scaffolding Development

Applies to every task, repository, project and agent, including a natural-language chat prompt or TODO. Reconcile existing work and pin the contract, source, task and applicable rules first. LDD extends the existing M3/MOP stub-log-fill invariant (SYNEXIA-MOP-STUB-LOG-FILL-1); it does not replace existing laws.

- **Drill down:** repository → project → module → package → file → class → function/method → resolved imports, symbols and caller/callee contracts. Scaffold progressively and add structured entry/exit/error/effect evidence and documentation at each level, without changing existing signatures or behavior. Atomize and patternize through tested recipes. A new unimplemented stub must fail explicitly; never return fabricated success.
- **Drill up:** verify the leaf and its real callers/callees, then reconcile file → package → module → project → repository and cross-repository consumers. Update documentation and traceable summaries at every boundary. Never widen or promote over failed, missing, stale or untested required evidence.
- Each method packet is self-sufficient: identity, WHAT/HOW/WHY/IN/OUT/EFFECTS/COST/EXAMPLES, contract, resolved dependencies, caller assumptions, behavioral evidence, gate requirements and unknowns; one bounded unit per pass. Reuse MOP/M3 CPU-first tools (BLLSE, CAESAR, lexical/AST signals, regex and CPULLM/Luhn summarizers); local model for typed residue only.
- Logs are observations, not proof. Preserve original evidence and source hashes; use digests/redaction, bounded capture and test-only scaffolding; never ship instrumentation or stubs in product postimages. Model outputs remain candidates; promote through tested recipe fixed point and independent diff → lint → compile → tests → runtime gates, with NOT_RUN distinct from PASS and FAIL.
- Retain append-only source-pinned receipts, counterexamples and reviewed improvements to the process. Preserve repository-specific rules, licensing, ownership, single-writer leases, NRD and product/convergence boundaries. No history rewrite. Policy presence does not certify execution.

Canonical owner: Synexia, SYNEXIA-MOP-STUB-LOG-FILL-1, LDD extension dated 2026-12-24. This portable rule is binding even when private canonical files are inaccessible.
<!-- SYNEXIA-LDD-2026-12-24:END -->
