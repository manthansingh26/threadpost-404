# THREADPOST

**Even broken links deserve a second delivery.**

**[Try the live 404 experience](https://threadpost-404.rajpurohitmanthan5.workers.dev/galery)** · [Visit the post office](https://threadpost-404.rajpurohitmanthan5.workers.dev/) · [Submission story](submission/SUBMISSION.md)

![The real production 404 and Pip’s illustrated route desk](artifacts/screenshots/finale/hero-desktop.png)

*A real missing route, a careful guess, and a delivery the visitor chooses. [See the 390px mobile capture](artifacts/screenshots/finale/mobile-after.png).*

THREADPOST is a tiny post office inside the web. When a visitor reaches an address that does not exist, Pip — a friendly spider postal worker — holds the undelivered letter, checks it against a real route book, and offers a way home. A visitor can inspect the envelope, choose a real destination, reconnect the silk thread, and open the completed delivery.

The project follows haX.baby’s **Cute — The Pocket Post Office** theme. Its visual language uses butter paper, strawberry ink, chocolate lettering, sage map details, scalloped stamps, and original SVG illustrations.

Open `/galery` to see a genuine HTTP 404 with a suggested route to `/gallery/`. Open `/random-invented-address` to see the honest no-match state. Home and the route book remain available without using the optional delivery interaction.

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

### Verified release results

Production verification on 29 November 2026, before this presentation package: the existing **threadpost-404** Worker at [threadpost-404.rajpurohitmanthan5.workers.dev](https://threadpost-404.rajpurohitmanthan5.workers.dev) served main commit **f387c9d8b7ff515404ebfbe326002430b718dc38** as active Worker version **ae711659** with 100% traffic. The application code in that documentation-only merge came from verified app release **fb56706fbd350cdaa2ee2251b3c2b839316353c2**. A later documentation merge may receive a new Worker version without changing the application.

- Pre-merge verification of source commit **6faa25823fc5712c774f9ff1f79764e1b8cd6086**: **npm test** — 15 passed; **npm run build** — TypeScript check and Vite production build passed; **npm run test:e2e** — 17 passed.
- **npm run smoke:production** against the deployed Worker version above — 33 passed, 0 failed. All six real destinations returned HTTP 200. **/galery**, **/aboutt**, **/letters/first-delivery**, an invented address, and a deeply nested missing address returned genuine HTTP 404 responses. Typo and archive recovery, the honest no-match state, **/robots.txt** plain text, and required security headers passed.
- Focused production browser acceptance against that version — 39 passed, 0 failed. All six selected destinations matched the delivery; in-transit and completed messages were correct; the earned path-derived postmark appeared only on completion; destination changes, reset cancellation, replay, and re-delivery passed.
- Responsive and accessibility checks passed at 360, 390, 430, 1024, and 1440 pixels. Keyboard operation, envelope **aria-expanded**, reduced motion, and axe WCAG 2.0 A/AA, 2.1 A/AA, and 2.2 AA checks passed with no violations.
- The browser logged only expected notices for genuine 404 documents. There were no unexpected console errors, uncaught page errors, failed requests, or failed stylesheet, script, image, or font responses.
- A fresh Lighthouse audit of the **public** `/galery` 404 at 360 × 800 on 29 November recorded Performance **100**, Accessibility **100**, Best Practices **96**, SEO **92**. [Production summary](artifacts/lighthouse-production-404-summary.json). A score of 100 in an automated audit does not establish full WCAG compliance.

The earlier tracked [artifacts/lighthouse-404.json](artifacts/lighthouse-404.json) is a local preview run at http://127.0.0.1:4173/galery (360 × 800 mobile). It records Performance 100, Accessibility 100, Best Practices 96, and SEO 91; the fresh public-site run is summarized above.

The final production screenshots show before, during, and after Gallery delivery at 1440px desktop and 390px mobile. The earlier baseline captures are retained for history.

- [Desktop before](artifacts/screenshots/finale/desktop-before.png) · [during](artifacts/screenshots/finale/desktop-during.png) · [after](artifacts/screenshots/finale/desktop-after.png)
- [Mobile before](artifacts/screenshots/finale/mobile-before.png) · [during](artifacts/screenshots/finale/mobile-during.png) · [after](artifacts/screenshots/finale/mobile-after.png)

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

ChatGPT assisted with ideation, concept refinement, and prompts. Codex assisted with code implementation, regression tests, copy refinement, documentation, and production QA. The code and original SVG artwork were created for THREADPOST in this repository with AI assistance. The public Git history currently records contributions under the project owner’s account; confirm the registered team roster before submission and credit any teammate work only when its contribution is verified. The deployed site makes no AI service calls. No third-party templates, remote generated assets, or paid resources are used. [Full disclosure](submission/AI_DISCLOSURE.md).

## Submission description

**THREADPOST — Even broken links deserve a second delivery.** A pocket post office for the World Wide Web, run by Pip, an original illustrated spider. When a page is missing, visitors can see the returned address, inspect the letter for a clue, compare it with real site routes, and choose whether Pip should reconnect the thread. Unknown paths stay honest; Home and the directory always work. The custom document is served with HTTP 404, even on deeply nested routes.

## 60-second demonstration

[Watch the real-site silent draft](submission/THREADPOST-silent-demo.mp4) (33 seconds; add narration and visible HTTP evidence for submission). The [timed script](submission/DEMO_SCRIPT.md) and [Ubuntu recording guide](submission/RECORDING_GUIDE.md) cover the final optional video.

1. Open `/galery` and point out the actual `404` response, returned address, and Pip’s counter.
2. Open the envelope and show the forwarding clue for the real `/gallery/` route.
3. Select **Reconnect the thread**. Show Pip moving across the map and the completion stamp appearing.
4. Open the delivered page from its real link.
5. Open `/random-invented-address` to show the honest no-match state, searchable directory, and always-visible Home route.
6. Open `/deeply/nested/missing/address` and reload to show root-relative assets and the real 404 response.
