# THREADPOST — final copy-paste submission content

## Official form fields (ready to paste when dashboard unlocks at 05:17 IST)

- **Project title:** THREADPOST — The Pocket Post Office
- **Official world:** Cute — The Pocket Post Office
- **Tagline:** Even broken links deserve a second delivery.
- **Public live site URL:** https://threadpost-404.rajpurohitmanthan5.workers.dev/
- **Broken link to judge (HTTP 404):** https://threadpost-404.rajpurohitmanthan5.workers.dev/galery
- **Public repository:** https://github.com/manthansingh26/threadpost-404
- **Additional routes to test:** `/letters/first-delivery` (moved alias → `/archive/first-delivery/`), `/aboutt` (typo → `/about/`), `/an-original-invented-missing-address` (honest no-match), `/deeply/nested/missing/address` (nested 404 after reload).
- **Optional walkthrough video:** [submission/THREADPOST-captioned-demo.mp4](THREADPOST-captioned-demo.mp4) (`49.68s`, `1440×900`, captioned silent walkthrough of live `workers.dev`).

## Short description (pasteable summary)

A broken link arrives at Pip’s pocket post office. This tiny spider reads the returned address, shows an immediate forwarding slip above the fold when a real page or moved alias matches, maps all six working destinations, hides a deterministic Lost Letter Collection inside the envelope, and stamps a collectible delivery postcard when you help reconnect the thread. Missing routes return a genuine HTTP 404; Home and the searchable route book stay open without requiring any interaction.

## Project story (world, idea, and how we built it)

We chose haX.baby’s **Cute — The Pocket Post Office** world and invented THREADPOST, where every URL is a delivery stop joined by a silk thread. When a visitor hits a missing route, Pip — an original illustrated spider postal worker — holds the returned letter at Counter 04. If the pathname resembles a real page or matches an explicit moved-address forwarding note, a compact slip appears immediately in the hero (verified visible above the fold at `360×800` and `390×844`) without auto-redirecting on a guess.

Curious visitors can open the envelope to uncover one of six original notes in **Pip’s Lost Letter Collection** (tied deterministically to the pathname hash with zero cookies, storage, or tracking), choose any of the six real stops on the illustrated route map, and watch Pip mend the silk thread to mint a collectible delivery postcard with a path-derived postmark (`TP-XXXXXXX`) and a privacy-safe copyable keepsake note. When no real match exists, Pip says so honestly and keeps Home and the six-route directory one click away.

**Technical stack & 404 architecture:** Built with Vite, TypeScript, semantic HTML, CSS, and original SVG/PNG illustrations. `src/recovery.ts` owns the six-route manifest, conservative edit-distance matching, explicit alias map, search, and six `LOST_LETTERS`. `src/404.ts` renders the hero forwarding slip, letter drawer, map sync, delivery state machine, and postcard safely via `textContent`. Cloudflare Workers Static Assets (`wrangler.jsonc`) serves `dist/404.html` with genuine **HTTP 404** (`GET` and `HEAD`) on shallow and deeply nested missing paths while preserving the original pathname for recovery. Zero backend, database, tracker, cookie, or live AI API is used.

## Verified release & accessibility summary

Live production commit **`6adf5a05a8a1684397c814f98efea4ecbd2ec79b`** (PR #6 merge of candidate `62b057d108b06fb12399b1523b644dd2501886ae`), Worker **`c484b9eb-6468-4bdd-87cc-6bdcef1d7014`**:
- **16/16** Node unit & preview HTTP tests passed; TypeScript & Vite build passed; **20/20** Playwright & axe-core tests passed (zero violations on tested WCAG 2.0/2.1/2.2 A/AA rules; not a full WCAG conformance claim).
- **33/33** production smoke checks + **35/35** deep browser/HTTP checks passed against live `https://threadpost-404.rajpurohitmanthan5.workers.dev` (including `GET`/`HEAD` `404` & `200`, `200 image/png` on `/images/threadpost-og-preview.png`, `360×800` & `390×844` fold fit, no-JS recovery, reduced motion, and keyboard navigation).
- Live production mobile Lighthouse (`/galery`, `360×800`): **Performance 100, Accessibility 100, Best Practices 96, SEO 92** (genuine 404 triggers expected SEO status and console deductions).

## AI assistance & asset disclosure (paste into official disclosure field)

- **ChatGPT** assisted with early concept ideation and planning prompts.
- **Codex** assisted with initial TypeScript/CSS implementation, Cloudflare Workers routing, baseline regression tests, documentation, and initial QA.
- **Antigravity (Gemini models)** assisted with the final competition release (`PR #6`): mobile hero forwarding slip, six-stop map alignment, Lost Letter Collection, collectible delivery postcard, 1200×630 Open Graph preview image, expanded regression tests, production verification, and final captioned walkthrough.
- All code, SVG illustrations, and copy were authored for THREADPOST in this repository and verified with automated and live-browser checks. The deployed website makes **no live AI API calls** and uses **zero third-party images, remote fonts, audio, templates, trackers, or paid APIs**. Open-source build/test tooling (`vite`, `typescript`, `@playwright/test`, `@axe-core/playwright`, `lighthouse`, `chrome-launcher`) is locked in `package-lock.json`.
- **Team authorship note:** Public Git commits in `manthansingh26/threadpost-404` are authored under **@manthansingh26**. Verify the registered haX.baby team roster before submission and credit any teammate only for verified contributions rather than unverified participation.
