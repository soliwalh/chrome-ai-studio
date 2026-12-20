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

## Candidate-only export

After running a successful model request, choose an original local file
(maximum 4 MiB), a relative target label (portable ASCII path), and a candidate
type. Download the JSON. The original file and prompt are not bundled; the
response itself **is** bundled. A model may repeat parts of the prompt; inspect
the JSON before sharing. No external AI services, file uploads, automatic
patch application, repository tokens, Android bridge or loopback calls.

```sh
python3 tools/verify_candidate.py model-candidate.json --preimage path/to/original
```

Optionally add `--input exact-input.txt --system exact-effective-system.txt` to
check those hashes. The system instruction is trimmed for prompt requests and
empty for other modes. Files are checked as exact UTF-8 bytes, not normalized
text. The original file is checked as raw bytes. The target label is never
opened by the verifier. It does not check the semantics of code or diffs,
authenticate the model, sign artifacts or establish a correspondence between a
candidate and a real repository. A MATCH receipt has promotion_allowed=false.

The local project (not this public UI) must independently review the diff,
lint, compile, test and check runtime behavior before promoting any material.
Hashes alone are not authorization.

```sh
node --check candidate-runner.js
node --test studio.test.cjs candidate-runner.test.cjs
python3 -m unittest discover -s tools -p 'test_*.py'
```

The read-only GitHub Actions workflow runs the checks and stages a static
fixture. The current Pages branch publication is independent of this workflow;
it is not a promotion gate. No real hardware model is tested by CI.

## Alternative static hosting (optional, not provisioned)

The existing Pages setup is main / root. No gh-pages branch or extra copy
is needed. The separate static bundle stage copies six explicitly allowlisted
assets, adding a SHA256SUMS.txt transfer-integrity manifest. It refuses to
overwrite an existing destination. Choose a fresh output directory on each
build. Never put credentials, exports or private source in public/.

**Firebase Hosting** (existing user-owned project): from a fresh checkout,
stage using:

```sh
python3 tools/stage_static.py --target firebase
firebase login
firebase deploy --only hosting --project YOUR_EXISTING_PROJECT_ID
```

The checked-in firebase.json sets the public directory and candidate-only
header. No wildcard SPA rewrite is needed: this site has one page and relative
static files. Firebase AI Logic is not initialized. This configuration has not
been deployed to a Firebase project.

**Cloudflare Pages** (existing user-owned project):

```sh
python3 tools/stage_static.py --target cloudflare
npx wrangler pages deploy public --project-name YOUR_EXISTING_PROJECT
```

The staged _headers supplies the candidate-only header. **Vercel** can instead
use the checked-in vercel.json (Python 3 build environment required) to stage
its output. Neither cloud provider is provisioned or tested here. Hosting
charges or quotas depend on the account. Read the providers' current
documentation before using any account or deploying externally.

- https://firebase.google.com/docs/hosting/full-config
- https://developers.cloudflare.com/pages/configuration/headers/
- https://vercel.com/docs/project-configuration/vercel-json

No hosting response header can establish the authority of generated output.

## MOP scope receipt

[Scope receipt workflow](docs/mop/SCOPE-RECEIPT-038.md) adds an optional
local-only bounded preimage manifest around a detached JSON candidate.
It shares the exact standard-library implementation with PlaceAtlas.
All scope receipts remain unverified and never promote or apply output.
