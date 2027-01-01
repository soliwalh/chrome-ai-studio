# Candidate-only built-in AI API surface
Seven API families (Prompt, Summarizer, Translator, Language Detector, Writer,
Rewriter, Proofreader); each has checks, opt-in session creation and task
execution declared, but all 21 calls are fail-closed logged stubs. This isolated
fixture is not imported by the site, does not invoke a browser model, fetch,
install, persist, or send anything. Exact browser release/feature detection,
method signatures, model download consent, context, disposal, and cancellation
remain explicit integration work. No cloud fallback or automatic promotion.
Only static public contract descriptions are logged; not prompts or model output.
Run `node --test scaffold.test.mjs` to exercise every declared call.
