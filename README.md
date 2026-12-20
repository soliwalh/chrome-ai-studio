# Chrome AI Studio

Independent static browser-AI playground, based on the supplied local Chrome AI
chat prototype. The original source was adapted into a dependency-free static
page. There is no server, Firebase, API key, CDN script, external font,
analytics or cloud inference fallback. Browser-controlled model downloads are
still possible. The site itself is public; entered text is held only in memory
and passed to the selected browser API. Each request uses a short-lived session;
this first release is a one-shot prompt studio, not a persistent multi-turn
chat. No model output is inserted as HTML.

## Run

Open the GitHub Pages site in an eligible browser, or serve this directory on
localhost with any static web server. Click **Check availability**, select an
API, and click **Run on device**. Downloadable models require explicit user
activation. The Prompt and Summarizer APIs may depend on desktop hardware and
browser version; Translator and Language Detector have their own language and
platform requirements. No model availability is guaranteed.

- Prompt: text and streaming when supported, optional system instruction
- Summarizer: key points
- Translator: selected language pair
- Language Detector: confidence output
- Cancellation, download progress and measured inference elapsed time
- Shell-only offline caching (browser storage and particular models permitting)

## Verify

```sh
node --check studio.js
node --check sw.js
node --test studio.test.cjs
```

The tests use mocked browser APIs: no live model hardware or inference is
qualified by these tests. Production use needs real browser and device testing.
No Node.js installation is required to serve the static website itself.

Chrome API documentation:
https://developer.chrome.com/docs/ai/prompt-api
https://developer.chrome.com/docs/ai/summarizer-api
https://developer.chrome.com/docs/ai/translator-api
https://developer.chrome.com/docs/ai/language-detection

## Hosting

Publish the root of the main branch via Settings → Pages. Enforce HTTPS.
This is a public experimental repository; do not copy private application
source, building data, credentials or diagnostic logs into it.
