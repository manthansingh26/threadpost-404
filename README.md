# THREADPOST

**Even broken links deserve a second delivery.**

THREADPOST is a tiny post office inside the web. When a visitor reaches an address that does not exist, Pip — a friendly spider postal worker — holds the undelivered letter, checks it against a real route book, and offers a way home. A visitor can inspect the envelope, choose a real destination, reconnect the silk thread, and open the completed delivery.

The project follows haX.baby’s **Cute — The Pocket Post Office** theme. Its visual language uses butter paper, strawberry ink, chocolate lettering, sage map details, scalloped stamps, and original SVG illustrations.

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

### Latest local results

Verified on 29 November 2026 against the production build:

- `npm test` — 12 passed, 0 failed.
- `npm run build` — TypeScript check passed; Vite emitted all six content pages and top-level `dist/404.html`.
- `npm run test:e2e` — 10 passed, 0 failed. Axe reported no WCAG 2.2 AA violations.
- Lighthouse mobile at 360 × 800 on `/galery` — Performance 100, Accessibility 100, Best Practices 96, SEO 91.

Lighthouse’s remaining deductions are visible in the JSON report. They include the intentionally real `404` status (and its browser-console notice), back/forward-cache behavior for the error response, and shared stylesheet rules unused on the 404 page. The HTTP status and missing-page handling were verified separately by Playwright; those deductions were not hidden.

Desktop and 360px mobile screenshots are captured at:

- `artifacts/screenshots/threadpost-404-desktop.png`
- `artifacts/screenshots/threadpost-404-mobile.png`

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

Pip, the postmark, the map, the stamps, and all postal illustrations are original inline SVG, SVG files, and CSS shapes created for this project. The site uses system font stacks and no external image or font service.

## AI assistance disclosure

Codex assisted with implementation, copy refinement, and verification based on the project brief. The source code and SVG illustrations were authored in this repository for THREADPOST. No third-party templates, generated remote assets, or paid resources are used.

## Submission description

**THREADPOST — Even broken links deserve a second delivery.** A pocket post office for the World Wide Web, run by Pip, an original illustrated spider. When a page is missing, visitors can see the returned address, inspect the letter for a clue, compare it with real site routes, and choose whether Pip should reconnect the thread. Unknown paths stay honest; Home and the directory always work. The custom document is served with HTTP 404, even on deeply nested routes.

## 60-second demonstration

1. Open `/galery` and point out the actual `404` response, returned address, and Pip’s counter.
2. Open the envelope and show the forwarding clue for the real `/gallery/` route.
3. Select **Reconnect the thread**. Show Pip moving across the map and the completion stamp appearing.
4. Open the delivered page from its real link.
5. Open `/random-invented-address` to show the honest no-match state, searchable directory, and always-visible Home route.
6. Open `/deeply/nested/missing/address` and reload to show root-relative assets and the real 404 response.
