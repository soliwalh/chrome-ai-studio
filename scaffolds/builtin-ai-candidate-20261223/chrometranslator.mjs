/** Candidate-only ChromeTranslator port. No provider calls. */
export class ChromeTranslatorLoggedStub {
  constructor(sink) { if (typeof sink !== 'function') throw new TypeError('sink'); this.sink = sink; }
  /**
   * Inspect API eligibility. Feature detect and inspect browser-provided availability without creating session. Avoid silently assuming browser or device support.
   * @param {string} optionsRef
   * @returns {Promise<string>}
   */
  async availability(optionsRef) {
    this.sink("{\"actual_effects\":\"sanitized structured log only; no provider invocation\",\"actual_outcome\":\"UNIMPLEMENTED\",\"contract_sha256\":\"41eb2ffbc82bbf43f6f57e23944484b7eeb6448633685a15a33078407f98fb54\",\"cost\":\"One local query; model state unknown\",\"effects\":\"Read capability only\",\"event\":\"M3_STUB_CALLED\",\"example\":\"options-demo\",\"how\":\"Feature detect and inspect browser-provided availability without creating session\",\"id\":\"m3.chrome.chrometranslator.availability\",\"inputs\":\"String optionsRef\",\"method\":\"availability\",\"module\":\"chrome\",\"next\":\"pin SDK version, verify exact signature and rights; bind approved dependency; add independent positive/negative tests; run gates\",\"observed_effects\":\"LOG_ONLY\",\"observed_outcome\":\"UNIMPLEMENTED\",\"outputs\":\"String availabilityState\",\"parent\":\"m3.chrome.chrometranslator\",\"provider\":\"ChromeTranslator\",\"public_symbol\":\"Translator.availability\",\"raw_values_logged\":false,\"schema\":\"m3.sdk.scaffold.contract.v1\",\"source\":\"https://developer.chrome.com/docs/ai/built-in\",\"source_review\":\"PUBLIC_DOCUMENTATION_SYMBOL_REVIEW_REQUIRED_BEFORE_BINDING\",\"state\":\"DECLARED_STUB\",\"version\":\"documentation snapshot; API availability must be checked\",\"what\":\"Inspect API eligibility\",\"why\":\"Avoid silently assuming browser or device support\"}");
    throw new Error("m3.chrome.chrometranslator.availability");
  }
  /**
   * Create an opt-in candidate session. Check API version and availability; require user action if model download or session is needed. Keep model lifecycle explicit and local.
   * @param {string} optionsRef
   * @returns {Promise<string>}
   */
  async createSession(optionsRef) {
    this.sink("{\"actual_effects\":\"sanitized structured log only; no provider invocation\",\"actual_outcome\":\"UNIMPLEMENTED\",\"contract_sha256\":\"9a1855c2a62dd657236734c34b1079a34242d0c49c66d9e59aa48a23ac3eea2c\",\"cost\":\"One bounded session; hardware cost unknown\",\"effects\":\"Possible browser model download only after consent\",\"event\":\"M3_STUB_CALLED\",\"example\":\"options-demo\",\"how\":\"Check API version and availability; require user action if model download or session is needed\",\"id\":\"m3.chrome.chrometranslator.createSession\",\"inputs\":\"String optionsRef\",\"method\":\"createSession\",\"module\":\"chrome\",\"next\":\"pin SDK version, verify exact signature and rights; bind approved dependency; add independent positive/negative tests; run gates\",\"observed_effects\":\"LOG_ONLY\",\"observed_outcome\":\"UNIMPLEMENTED\",\"outputs\":\"String sessionRef\",\"parent\":\"m3.chrome.chrometranslator\",\"provider\":\"ChromeTranslator\",\"public_symbol\":\"Translator.create\",\"raw_values_logged\":false,\"schema\":\"m3.sdk.scaffold.contract.v1\",\"source\":\"https://developer.chrome.com/docs/ai/built-in\",\"source_review\":\"PUBLIC_DOCUMENTATION_SYMBOL_REVIEW_REQUIRED_BEFORE_BINDING\",\"state\":\"DECLARED_STUB\",\"version\":\"documentation snapshot; API availability must be checked\",\"what\":\"Create an opt-in candidate session\",\"why\":\"Keep model lifecycle explicit and local\"}");
    throw new Error("m3.chrome.chrometranslator.createSession");
  }
  /**
   * Execute translator candidate operation. Resolve reviewed local input and session; bound context, cancellation and candidate output; never auto-promote. Represent task-specific candidate output without sending content to a remote fallback.
   * @param {string} sessionRef
   * @param {string} inputRef
   * @returns {Promise<string>}
   */
  async executeTask(sessionRef, inputRef) {
    this.sink("{\"actual_effects\":\"sanitized structured log only; no provider invocation\",\"actual_outcome\":\"UNIMPLEMENTED\",\"contract_sha256\":\"84e9c2fd6d0c51c0c1da251f41d188e75e7b2aedd5e3a5fb715c059cb58d2dd0\",\"cost\":\"Bound context and output; actual inference cost unmeasured\",\"effects\":\"Local inference only; never persist input\",\"event\":\"M3_STUB_CALLED\",\"example\":\"session-demo; input-demo\",\"how\":\"Resolve reviewed local input and session; bound context, cancellation and candidate output; never auto-promote\",\"id\":\"m3.chrome.chrometranslator.executeTask\",\"inputs\":\"String sessionRef, String inputRef\",\"method\":\"executeTask\",\"module\":\"chrome\",\"next\":\"pin SDK version, verify exact signature and rights; bind approved dependency; add independent positive/negative tests; run gates\",\"observed_effects\":\"LOG_ONLY\",\"observed_outcome\":\"UNIMPLEMENTED\",\"outputs\":\"String candidateRef\",\"parent\":\"m3.chrome.chrometranslator\",\"provider\":\"ChromeTranslator\",\"public_symbol\":\"Translator.translate\",\"raw_values_logged\":false,\"schema\":\"m3.sdk.scaffold.contract.v1\",\"source\":\"https://developer.chrome.com/docs/ai/built-in\",\"source_review\":\"PUBLIC_DOCUMENTATION_SYMBOL_REVIEW_REQUIRED_BEFORE_BINDING\",\"state\":\"DECLARED_STUB\",\"version\":\"documentation snapshot; API availability must be checked\",\"what\":\"Execute translator candidate operation\",\"why\":\"Represent task-specific candidate output without sending content to a remote fallback\"}");
    throw new Error("m3.chrome.chrometranslator.executeTask");
  }
}
