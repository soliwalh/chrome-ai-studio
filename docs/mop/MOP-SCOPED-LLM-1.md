# MOP-SCOPED-LLM-1 — Scope-bounded LLM refinement

**Status:** Required working agreement for all MOP projects and repositories.
Applies to human-directed models, local browser models, coding agents and
deterministic generators. The scope and its evidence, not the size of an LLM
context window, determine how much work may be proposed.

## 1. Canonical scopes

| Scope | Supply to the model | Candidate boundary | Verification |
| --- | --- | --- | --- |
| FILE | Exact file, contract, imports, relevant diagnostics, direct dependency signatures and examples | Local edit or stub; preserve exposed contracts | Diff, syntax, compiler diagnostics, focused tests |
| PACKAGE | File summaries, package-visible contracts, dependency edges, unresolved diagnostics | Cohesive changes across package members | Package/API visibility, compilation and package tests |
| MODULE | Package evidence, module boundary, dependencies, public interfaces, build configuration | Module-wide composition, wiring or contract change proposal | Module build, dependency and integration checks |
| PROJECT | Module receipts, reactor/architecture graph, requirements, HLD/LLD, cross-module residue | Integration, API compatibility, architecture and cross-module proposals | Full project gates, regression suite, runtime and documentation consistency |
| RECIPE | Named transformation contract, matcher, preconditions, bounded examples, negative fixtures, tool and recipe versions | Reusable change rule; not a whole-repository free-form prompt | Isolated dry-run, positive/negative cases, exact diff, compile/tests, deterministic replay and idempotence |

A recipe is an orthogonal reusable transformation scope, not a prerequisite to
opening more project context. Qualify it once against fixtures and replay it
mechanically only where its preconditions hold. A recipe can operate on a
file, package or module; it must declare that footprint.

## 2. Refinement algorithm

1. Start with the smallest sound scope. For diagnosis, descend
   PROJECT → MODULE → PACKAGE → FILE → CLASS / METHOD / ATOM.
2. Capture an exact source snapshot and a bounded dependency/contract closure.
   Use compiler/AST, dependency graphs, indexed logs and source offsets to
   select context. Use regex only as a bounded lexical accelerator.
3. Give the model the contract, minimal relevant context, permitted paths,
   budget, acceptance tests and unresolved evidence. Do not dump the entire
   project or send sensitive content merely because it is available.
4. Receive MODEL_CANDIDATE, self_certified=false. Reject changes outside the
   declared scope, stale preimages, unauthorized contract changes or missing
   evidence. Never execute model text as code or commands automatically.
5. Verify, or record explicit failed/skipped/unresolved gates. Fold independently
   qualified results back up FILE → PACKAGE → MODULE → PROJECT. Escalate only
   for an observed cross-boundary dependency, contract change, build failure
   or missing context that cannot be resolved within the smaller scope.
6. Extract patterns into named, versioned recipes when recurring evidence
   warrants it. Use qualified recipes, typed generators, fixtures and reusable
   templates instead of asking an LLM to regenerate mechanically equivalent
   changes. Reverify changed preconditions and recipe versions.
7. At project convergence, reconcile contracts, requirements, diagrams, docs
   and test evidence. Retain residual work; do not hide it behind summaries.

## 3. Scope receipt

For each candidate-generating unit, retain a machine-readable scope receipt
using the project's existing ledger if available. Minimum fields:

- scope_kind (FILE, PACKAGE, MODULE, PROJECT, RECIPE), scoped identifier,
  parent scope and exact source revision or workspace identity;
- allowlisted target paths, input-manifest SHA-256 and per-file preimage
  SHA-256, dependency/contract references and unresolved occurrence IDs;
- requested operation, context budget, accepted preconditions, applicable
  tool/recipe version, candidate SHA-256 and relevant output path;
- authority=MODEL_CANDIDATE, self_certified=false for model-produced material;
- diff/lint/compile/test/runtime gate results, including not-applicable,
  failed or skipped with reasons; evidence references, residual errors,
  escalation reason and promotion decision.

The receipt is not an assertion of semantic correctness or authorization.
Hashes establish content integrity only. A summary can locate evidence,
but cannot replace exact source, diagnostics, tests or the occurrence ledger.
Keep raw receipts, prompts and logs in the appropriate access boundary.
Luhn/Sumy, file names, lexicons, regex filters and indexes remain navigation
and compression aids, not authorities.

## 4. Convergence and resource invariants

- Reuse exact immutable contracts, source hashes, tool versions, prior valid
  evidence and qualified recipes. Invalidate when an input, dependency,
  acceptance condition, tool version or recipe version changes.
- Bounded independent footprints can run in parallel, but overlapping writes
  or shared contract changes require reconciliation and dependency-aware
  integration. Never silently merge stale or conflicting candidates.
- Distinguish a local pass from package, module and project qualification.
  Passing file tests does not imply project-wide compatibility.
- Prefer cheap deterministic tools before and after model calls. Retain
  failures; collect independent gate outcomes rather than stopping at the
  first recoverable error. For Maven projects run the full reactor with
  `mvn -B --fail-at-end verify` (`-fae`), plus independent diagnostics as
  appropriate; do not claim that skipped downstream modules passed.
- Final promotion requires the project's reviewed diff → lint → compile →
  tests → runtime gates, or explicit documented not-applicable gates. Never
  weaken tests or suppress diagnostics simply to produce a clean report.
- Existing security, privacy, publication and human authority rules remain
  unchanged. No automatic broadening of data access or code-write authority.

## 5. Repository adoption

Link this versioned document from root AGENTS.md and the repository's build
policy where present. CI should mechanically check policy presence and scope
coverage. Presence checks do not prove actual conformance: candidate receipts
and reviewed gate evidence must establish each real execution. Adopt this in
new repositories before candidate-generating work. Keep independently
versioned project contracts and build systems; do not introduce a toolchain
solely to satisfy a documentation rule.

## Progressive continuity across work sessions

Use the existing owner, requirement IDs and ledger. Work from the latest
reviewed checkpoint: exact baseline, eligible evidence, unresolved gates and
the next smallest useful operation. If an exact successful result already
covers the same inputs, contract, tool and gate versions, link it instead of
rerunning it. If any of those drift, retain the old evidence as historical
and replay only the affected closure.

For research, designs, code, tests, generated assets and claims, add a
parent-linked evidence record in the current project system rather than another
parallel history. Record the new delta or refusal, who or what can verify it,
and what would let the next pass continue. Reversible, in-scope work proceeds
without per-step approval; stop at a material scope decision, rights or
privacy uncertainty, a required approval, or a genuine environment blocker.
No model response, local fixture, document or logged checkpoint overrides a
release, publication or runtime gate.

Here, continuity applies to the maintainer workflow only. It does not permit
saving prompts or inference output, adding telemetry, or writing repositories
from the browser. Public receipts use public-safe synthetic fixtures only.
