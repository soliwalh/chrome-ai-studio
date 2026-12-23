/** Candidate-only ChromeLanguageDetector port. No provider calls. */
export class ChromeLanguageDetectorLoggedStub {
  constructor(sink) { if (typeof sink !== 'function') throw new TypeError('sink'); this.sink = sink; }
  /**
   * Inspect API eligibility. Feature detect and inspect browser-provided availability without creating session. Avoid silently assuming browser or device support.
   * @param {string} optionsRef
   * @returns {Promise<string>}
   */
  async availability(optionsRef) {
    this.sink("{\"actual_effects\":\"sanitized structured log only; no provider invocation\",\"actual_outcome\":\"UNIMPLEMENTED\",\"contract_sha256\":\"4c1d37eb0c51f9d5df68a8e19139e35dd1d955a43f2aead0315529c191165855\",\"cost\":\"One local query; model state unknown\",\"effects\":\"Read capability only\",\"event\":\"M3_STUB_CALLED\",\"example\":\"options-demo\",\"how\":\"Feature detect and inspect browser-provided availability without creating session\",\"id\":\"m3.chrome.chromelanguagedetector.availability\",\"inputs\":\"String optionsRef\",\"method\":\"availability\",\"module\":\"chrome\",\"next\":\"pin SDK version, verify exact signature and rights; bind approved dependency; add independent positive/negative tests; run gates\",\"observed_effects\":\"LOG_ONLY\",\"observed_outcome\":\"UNIMPLEMENTED\",\"outputs\":\"String availabilityState\",\"parent\":\"m3.chrome.chromelanguagedetector\",\"provider\":\"ChromeLanguageDetector\",\"public_symbol\":\"LanguageDetector.availability\",\"raw_values_logged\":false,\"schema\":\"m3.sdk.scaffold.contract.v1\",\"source\":\"https://developer.chrome.com/docs/ai/built-in\",\"source_review\":\"PUBLIC_DOCUMENTATION_SYMBOL_REVIEW_REQUIRED_BEFORE_BINDING\",\"state\":\"DECLARED_STUB\",\"version\":\"documentation snapshot; API availability must be checked\",\"what\":\"Inspect API eligibility\",\"why\":\"Avoid silently assuming browser or device support\"}");
    throw new Error("m3.chrome.chromelanguagedetector.availability");
  }
  /**
   * Create an opt-in candidate session. Check API version and availability; require user action if model download or session is needed. Keep model lifecycle explicit and local.
   * @param {string} optionsRef
   * @returns {Promise<string>}
   */
  async createSession(optionsRef) {
    this.sink("{\"actual_effects\":\"sanitized structured log only; no provider invocation\",\"actual_outcome\":\"UNIMPLEMENTED\",\"contract_sha256\":\"c33a3f979a2eb5c27744130f064cd36f02e12efa9dd5b9c70564bb67e8659a3a\",\"cost\":\"One bounded session; hardware cost unknown\",\"effects\":\"Possible browser model download only after consent\",\"event\":\"M3_STUB_CALLED\",\"example\":\"options-demo\",\"how\":\"Check API version and availability; require user action if model download or session is needed\",\"id\":\"m3.chrome.chromelanguagedetector.createSession\",\"inputs\":\"String optionsRef\",\"method\":\"createSession\",\"module\":\"chrome\",\"next\":\"pin SDK version, verify exact signature and rights; bind approved dependency; add independent positive/negative tests; run gates\",\"observed_effects\":\"LOG_ONLY\",\"observed_outcome\":\"UNIMPLEMENTED\",\"outputs\":\"String sessionRef\",\"parent\":\"m3.chrome.chromelanguagedetector\",\"provider\":\"ChromeLanguageDetector\",\"public_symbol\":\"LanguageDetector.create\",\"raw_values_logged\":false,\"schema\":\"m3.sdk.scaffold.contract.v1\",\"source\":\"https://developer.chrome.com/docs/ai/built-in\",\"source_review\":\"PUBLIC_DOCUMENTATION_SYMBOL_REVIEW_REQUIRED_BEFORE_BINDING\",\"state\":\"DECLARED_STUB\",\"version\":\"documentation snapshot; API availability must be checked\",\"what\":\"Create an opt-in candidate session\",\"why\":\"Keep model lifecycle explicit and local\"}");
    throw new Error("m3.chrome.chromelanguagedetector.createSession");
  }
  /**
   * Execute languagedetector candidate operation. Resolve reviewed local input and session; bound context, cancellation and candidate output; never auto-promote. Represent task-specific candidate output without sending content to a remote fallback.
   * @param {string} sessionRef
   * @param {string} inputRef
   * @returns {Promise<string>}
   */
  async executeTask(sessionRef, inputRef) {
    this.sink("{\"actual_effects\":\"sanitized structured log only; no provider invocation\",\"actual_outcome\":\"UNIMPLEMENTED\",\"contract_sha256\":\"e0e8db130ff6b624b4e2af087830a571e0873769b98aa3b356549cfbbed1d48b\",\"cost\":\"Bound context and output; actual inference cost unmeasured\",\"effects\":\"Local inference only; never persist input\",\"event\":\"M3_STUB_CALLED\",\"example\":\"session-demo; input-demo\",\"how\":\"Resolve reviewed local input and session; bound context, cancellation and candidate output; never auto-promote\",\"id\":\"m3.chrome.chromelanguagedetector.executeTask\",\"inputs\":\"String sessionRef, String inputRef\",\"method\":\"executeTask\",\"module\":\"chrome\",\"next\":\"pin SDK version, verify exact signature and rights; bind approved dependency; add independent positive/negative tests; run gates\",\"observed_effects\":\"LOG_ONLY\",\"observed_outcome\":\"UNIMPLEMENTED\",\"outputs\":\"String candidateRef\",\"parent\":\"m3.chrome.chromelanguagedetector\",\"provider\":\"ChromeLanguageDetector\",\"public_symbol\":\"LanguageDetector.detect\",\"raw_values_logged\":false,\"schema\":\"m3.sdk.scaffold.contract.v1\",\"source\":\"https://developer.chrome.com/docs/ai/built-in\",\"source_review\":\"PUBLIC_DOCUMENTATION_SYMBOL_REVIEW_REQUIRED_BEFORE_BINDING\",\"state\":\"DECLARED_STUB\",\"version\":\"documentation snapshot; API availability must be checked\",\"what\":\"Execute languagedetector candidate operation\",\"why\":\"Represent task-specific candidate output without sending content to a remote fallback\"}");
    throw new Error("m3.chrome.chromelanguagedetector.executeTask");
  }
}
