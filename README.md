# THREADPOST

**Even broken links deserve a second delivery.**

**[Try the live 404 experience](https://threadpost-404.rajpurohitmanthan5.workers.dev/galery)** · [Visit the post office](https://threadpost-404.rajpurohitmanthan5.workers.dev/) · [Submission story](submission/SUBMISSION.md)

![THREADPOST — The Pocket Post Office preview card](public/images/threadpost-og-preview.png)

*Live production (`https://threadpost-404.rajpurohitmanthan5.workers.dev/galery`): [Desktop hero](artifacts/screenshots/final-production/desktop-1440-hero.png) · [360px mobile fold](artifacts/screenshots/final-production/mobile-360-fold.png) · [Completed keepsake postcard](artifacts/screenshots/final-production/desktop-lost-letter-and-postcard.png).*

THREADPOST is a tiny post office inside the web. When a visitor reaches an address that does not exist, Pip — a friendly spider postal worker — holds the undelivered letter, surfaces a compact forwarding slip right in the hero when a real match or moved-address alias exists, and shows an illustrated six-stop route map. Curious visitors can open the envelope to uncover one of six original notes in **Pip’s Lost Letter Collection** (determined locally from the missing pathname), choose any of the six real destinations, watch Pip mend the silk thread, and receive a **collectible delivery postcard** with a path-derived postmark and copyable keepsake note.

The project follows haX.baby’s **Cute — The Pocket Post Office** theme. Its visual language uses butter paper, strawberry ink, chocolate lettering, sage map details, scalloped stamps, and original SVG illustrations.

Open `/galery` to see a genuine HTTP 404 with a hero forwarding slip to `/gallery/`. Open `/letters/first-delivery` to see an explicit moved-address forwarding slip to `/archive/first-delivery/`. Open `/an-original-invented-missing-address` or `/random-invented-address` to see the honest no-match state. Home and the route book remain available without using the optional delivery interaction.

## Run it locally

Use Node 22.12 or later and npm.

```bash
npm ci
npm run dev
```

The Vite development server uses a multi-page build and a custom missing-route middleware. For the production document and HTTP behavior, build and start the local preview server:

```bash
npm run build
npm run preview
```

The preview listens at `http://127.0.0.1:4173`. It serves known pages and assets normally, then serves `dist/404.html` with status `404` for missing paths, including nested paths and direct reloads.

## Routes

| Address | Page |
| --- | --- |
| `/` | The THREADPOST post office |
| `/gallery/` | Original postage art |
| `/archive/` | Pip’s letter archive |
| `/archive/first-delivery/` | The first delivery story |
| `/about/` | Pip and the project’s route rules |
| `/contact/` | Project, privacy, and making notes |
| `404.html` | Production error document for unmatched requests |

The recovery manifest lives in `src/recovery.ts`. It contains all real destinations and the explicit moved-address alias `/letters/first-delivery` → `/archive/first-delivery/`. Typo suggestions use normalized paths, a conservative edit-distance threshold, deterministic ranking, and manifest-only destinations. Unknown addresses remain unknown. The page never redirects automatically.

## Build and verify

```bash
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm run lighthouse
```

The unit tests cover normalization, aliases, typo suggestions, confidence filtering, deterministic output, and malformed or adversarial paths. HTTP tests check response status and custom 404 content. Playwright checks real routes, missing route status, reloads, keyboard delivery, reset/replay, JavaScript-disabled Home recovery, reduced motion, mobile overflow, browser errors, and automated accessibility rules. The Lighthouse script measures the 360 × 800 mobile 404 view at `/galery` and writes `artifacts/lighthouse-404.json`.

### Verified final production release

The public **threadpost-404** Cloudflare Worker at [threadpost-404.rajpurohitmanthan5.workers.dev](https://threadpost-404.rajpurohitmanthan5.workers.dev) is live and verified on **PR #6 merge commit `6adf5a05a8a1684397c814f98efea4ecbd2ec79b`** (from tested candidate `62b057d108b06fb12399b1523b644dd2501886ae`), built by Cloudflare Workers Builds (`4c25bc8b-3723-4cfa-a0e9-eecd1980596a`) as **Worker version `c484b9eb-6468-4bdd-87cc-6bdcef1d7014`** (`c484b9eb`). Any subsequent documentation/evidence freeze commit on `main` modifies only `README.md`, `submission/*`, and `artifacts/*` without changing application code.

Verification observed against the live public Worker (`https://threadpost-404.rajpurohitmanthan5.workers.dev`) and verified source (`62b057d` / `6adf5a0`):

- **npm test** — **16 passed**, 0 failed (unit tests including `LOST_LETTERS`, determinism, and HTTP `GET`/`HEAD` checks).
- **npm run build** — TypeScript (`tsc --noEmit`) and Vite production build passed.
- **npm run test:e2e** — **20 passed**, 0 failed across all 6 real routes, shallow/nested 404s, `360×800` & `390×844` above-the-fold hero checks, `360`–`1440px` responsive widths, Lost Letter Collection, Postcard state hygiene, keyboard, reduced motion, no-JS recovery, XSS safety, and zero axe violations across tested WCAG 2.0/2.1/2.2 A/AA rules (not a claim of complete WCAG conformance).
- **Live production smoke (`npm run smoke:production`)** — **33 passed**, 0 failed against `https://threadpost-404.rajpurohitmanthan5.workers.dev`.
- **Deep live production browser & HTTP verification** — **35/35 passed**: `GET` & `HEAD` `200` on all 6 real destinations; `HTTP/2 200 image/png` on `/images/threadpost-og-preview.png`; `GET` & `HEAD` `404` on `/galery`, `/aboutt`, `/letters/first-delivery`, `/an-original-invented-missing-address`, `/deeply/nested/missing/address`, and `/final-release-check-404/nested`; `360×800` & `390×844` first-screen hero forwarding slip + Home fit verified; Lost Letter variation & reload determinism; Postcard hidden during transit and stamped on completion (`TP-1Q2ZV08`); privacy-safe keepsake note copying; destination switch, reset, replay; keyboard `Tab`/`Enter`, reduced motion, no-JS recovery; zero unexpected console errors or failed assets.
- **Live production mobile Lighthouse** (`https://threadpost-404.rajpurohitmanthan5.workers.dev/galery`, `360×800`): Performance **100**, Accessibility **100**, Best Practices **96**, SEO **92** ([production summary](artifacts/lighthouse-production-404-summary.json); genuine 404 status causes expected SEO and console audit deductions).

Live production captures & before/after comparisons:

- **Final live production (`workers.dev`):** [Desktop hero](artifacts/screenshots/final-production/desktop-1440-hero.png) · [6-stop map](artifacts/screenshots/final-production/desktop-6-stop-map.png) · [Lost Letter & Postcard](artifacts/screenshots/final-production/desktop-lost-letter-and-postcard.png) · [360px fold](artifacts/screenshots/final-production/mobile-360-fold.png) · [360px postcard](artifacts/screenshots/final-production/mobile-360-postcard.png) · [390px fold](artifacts/screenshots/final-production/mobile-390-fold.png) · [Unknown desktop](artifacts/screenshots/final-production/unknown-address-desktop.png) · [Unknown mobile](artifacts/screenshots/final-production/unknown-address-mobile.png)
- **Before (`workers.dev` baseline `ff68ce0`):** [Desktop hero](artifacts/screenshots/competition-before/desktop-1440-hero.png) · [360px fold](artifacts/screenshots/competition-before/mobile-360-fold.png) · [390px fold](artifacts/screenshots/competition-before/mobile-390-fold.png)

## Deploy to Cloudflare Workers

THREADPOST is a static-assets Worker named `threadpost-404`. Its `wrangler.jsonc` deploys the Vite output in `dist/`, retains the existing `workers.dev` URL, and declares Cloudflare's native `404-page` and `auto-trailing-slash` handling. Unknown paths are served from `dist/404.html` with HTTP 404 while the browser keeps the original pathname for the recovery algorithm. There is no SPA fallback or redirect of missing paths to `/404`.

Build and deploy the existing Worker from the repository root:

```bash
npm ci
npm run build
npx --yes wrangler@4 login
npx --yes wrangler@4 whoami
npx --yes wrangler@4 deploy
```

The one-time login opens Cloudflare authentication in a browser. Select the Cloudflare account that owns the `rajpurohitmanthan5.workers.dev` subdomain before deploying; the configured Worker name must remain `threadpost-404` so the public URL stays unchanged. `wrangler deploy` uploads `dist/` as static assets and does not require a Worker entry-point script. If using a Cloudflare API token instead of interactive login, provide it through `CLOUDFLARE_API_TOKEN` without committing it.

`public/_headers` is copied into `dist/` and supplies the existing security headers. `public/robots.txt` is the plain-text crawler policy. These files are consumed by Workers Static Assets.

After deployment, run the browser-backed production smoke test against the public Worker:

```bash
npx --yes playwright install chromium
npm run smoke:production
```

Set `PRODUCTION_URL` to test another deployment. To capture desktop and mobile before/during/after screenshots during the same acceptance run, set `PRODUCTION_SMOKE_SCREENSHOTS=artifacts/production-smoke`. The smoke test checks the real routes, typo and alias suggestions, honest unknown routes, deep-path reload, assets, delivery, route search, Home recovery, robots.txt, and security headers. A successful local build or Wrangler configuration check is not a production acceptance pass; verify the public HTTP statuses after deployment.

Cloudflare configuration references: [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/), [custom 404 pages](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/), and [Wrangler configuration](https://developers.cloudflare.com/workers/wrangler/configuration/).

## Project story

Every web address is a delivery stop connected by a silk thread. When an address disappears, the thread breaks and Pip is left with a letter. THREADPOST turns the dead end into a small, useful story: show the missing address, offer a clear home link, suggest only pages in the route manifest, and let the visitor decide where a letter should go.

## Architecture

- Vite builds a static multi-page site with TypeScript and semantic HTML.
- `src/recovery.ts` normalizes and compares the requested pathname to the route manifest.
- `src/404.ts` renders the safe address text, search, accessible destination selection, animation, stamp, and reset/replay behavior.
- `src/styles.css` owns the responsive paper, postal counter, map, original stamp system, and reduced-motion rules.
- `scripts/preview.mjs` serves the production build and returns HTTP 404 for unmatched routes.
- `tests/` contains Node unit/HTTP checks and Playwright end-to-end and accessibility tests.
- `public/images/` contains original SVG artwork made for THREADPOST. No remote images, fonts, APIs, analytics, or tracking are used.

## Accessibility and privacy

The recovery controls are native links, buttons, and a labeled search input. The route book stays visible without JavaScript, the Home link always works, the delivery controls work by keyboard and touch, status changes are announced, focus remains visible, and `prefers-reduced-motion` shortens the animation. The missing pathname is read locally in the browser; it is not stored or sent to a service.

## Asset credits

Pip, the postmark, the map, the stamps, the 1200×630 Open Graph preview image (`public/images/threadpost-og-preview.png`), and all postal illustrations are original inline SVG, SVG files, PNG compositions of those assets, and CSS shapes created for this project. The site uses system font stacks and no external image or font service. Development/test dependencies (`vite`, `typescript`, `@playwright/test`, `@axe-core/playwright`, `lighthouse`, `chrome-launcher`) are listed in `package.json` and locked in `package-lock.json`.

## AI assistance disclosure

ChatGPT assisted with ideation, concept refinement, and prompts. Codex assisted with earlier implementation, regression tests, copy refinement, documentation, and production QA. Antigravity (using Gemini models) assisted with the `feat/competition-finale` UI/UX refinement (mobile hero forwarding slip, 6-stop illustrated map alignment, Pip’s Lost Letter Collection, collectible completion postcard, Open Graph card, regression tests, and presentation updates). The deployed site makes no AI service calls, and no third-party templates, external images, or paid resources are used. [Full disclosure](submission/AI_DISCLOSURE.md).

## Submission description

**THREADPOST — Even broken links deserve a second delivery.** A pocket post office for the World Wide Web, run by Pip, an original illustrated spider. When a page is missing, visitors see the returned address, an immediate hero forwarding slip when a real match or moved page exists (and honest no-match messaging when none exists), and an illustrated six-stop route map. Opening the envelope uncovers one of six original notes in Pip’s Lost Letter Collection, and choosing any real destination sends Pip across the silk thread to stamp a collectible delivery postcard. The custom document is served with genuine HTTP 404, even on deeply nested routes.

## 60-second demonstration

[Watch the captioned live-site silent walkthrough](submission/THREADPOST-captioned-demo.mp4) (`49.68s`, `1440×900`, `2.70 MB`, captured directly from live `https://threadpost-404.rajpurohitmanthan5.workers.dev` with readable lower-third captions and genuine live `curl -sI` `HTTP/2 404` header verification; no audio track). See [the voiceover script](submission/DEMO_SCRIPT.md), [Ubuntu recording guide](submission/RECORDING_GUIDE.md), and [launch posts](submission/LAUNCH_POSTS.md) if adding spoken narration before submitting.

1. Open `/galery` and point out the actual `404` response, returned address, immediate hero forwarding slip, and Pip’s six-stop map.
2. Open the envelope to reveal Pip’s deterministic Lost Letter card and forwarding clue for `/gallery/`.
3. Select **Reconnect the thread**. Show Pip moving across the map and the collectible delivery postcard with its path-derived postmark and keepsake copy button.
4. Open the delivered page (`/gallery/`) from its real link.
5. Open `/letters/first-delivery` and `/an-original-invented-missing-address` to show moved-address forwarding, honest no-match behavior, a different Lost Letter card, searchable route book, and keyboard navigation.
6. Open `/deeply/nested/missing/address` and reload while showing DevTools **Network → Doc** `404`.
