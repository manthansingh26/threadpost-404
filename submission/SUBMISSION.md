# THREADPOST — submission copy

## Details to paste into the official form

- **Project title:** THREADPOST — The Pocket Post Office
- **Official world:** Cute — The Pocket Post Office
- **Tagline:** Even broken links deserve a second delivery.
- **Live site:** https://threadpost-404.rajpurohitmanthan5.workers.dev/
- **Broken link to judge:** https://threadpost-404.rajpurohitmanthan5.workers.dev/galery
- **Public source:** https://github.com/manthansingh26/threadpost-404
- **Other useful demonstrations:** `/letters/first-delivery` → moved-address forwarding slip to `/archive/first-delivery/`; `/aboutt` → typo suggestion to `/about/`; `/an-original-invented-missing-address` → honest no-match state; `/deeply/nested/missing/address` → same real HTTP 404 after direct reload.

## Short description

A broken link arrives at Pip’s pocket post office. This tiny spider reads the returned address, puts a compact forwarding slip right at the top of the screen when a real destination or moved page matches, shows all six working stops on an illustrated route map, hides a deterministic Lost Letter Collection inside the envelope, and stamps a collectible delivery postcard when you help reconnect the thread. Missing routes return a genuine HTTP 404; Home and the searchable route book are always open.

## Project story

The web is full of loose ends. At THREADPOST, each address is a delivery stop connected by a silk thread. When a route disappears, Pip holds the undelivered letter at Counter 04. If the address resembles a real destination or carries an explicit moved-page forwarding note, a compact slip appears immediately in the hero — even on a 360px phone screen — without ever auto-redirecting on a guess. Visitors curious enough to open the envelope uncover one of six original notes in **Pip’s Lost Letter Collection** (tied consistently to the pathname hash without tracking or storage), choose any of the six real stops on the map, and watch Pip mend the thread to stamp a collectible delivery postcard. When no real match exists, Pip says so honestly and keeps Home and the six-stop route book right at hand.

This is our interpretation of the **Cute** world: butter-yellow paper, strawberry-red postal ink, chocolate lettering, sage map hills, scalloped stamps, and a careful spider postal worker. The useful exits work immediately—even with JavaScript disabled—while the play rewards curiosity without blocking anyone from leaving.

## How it works

Vite builds a static multi-page site from semantic HTML, CSS, TypeScript, and original SVG/CSS illustrations. A single typed route manifest in `src/recovery.ts` supplies all six real destinations, conservative typo matching, explicit moved-address forwarding, search by path/title/keyword, and the six-card `LOST_LETTERS` collection derived locally from the FNV-1a pathname hash. `src/404.ts` renders the safe hero forwarding slip, manages the envelope/letter reveal and delivery state machine, generates the deterministic `TP-XXXXXXX` postmark and collectible postcard, and provides an explicit, privacy-safe keepsake copy button using a fixed harmless demo URL (`https://threadpost-404.rajpurohitmanthan5.workers.dev/galery`). Cloudflare Workers Static Assets serves `dist/404.html` with genuine **HTTP 404** while preserving the browser pathname. No backend, database, tracker, cookie, paid API, or live AI service is called.

## Accessibility and measured verification

Native links and buttons, a skip link, visible focus indicators, live status announcements, `aria-expanded` and `aria-pressed` states, reduced-motion timing, and a usable no-JavaScript route book are included. Automated axe checks reported zero violations across the tested WCAG 2.0/2.1/2.2 A/AA rules (this is not a claim of complete WCAG conformance).

Candidate verification on `feat/competition-finale` (pending PR review, merge, and Workers deployment; verify deployed Worker status before pasting into the final form):
- **16/16** Node unit and HTTP preview tests (`GET` and `HEAD` `404`/`200`)
- TypeScript check and Vite production build passed
- **20/20** Playwright browser & axe-core E2E tests (including `360×800` and `390×844` above-the-fold recovery checks and all six viewport widths `360`–`1440px`)
- **33/33** smoke checks against the built local preview server
- Mobile preview Lighthouse (`/galery` at `360×800`): **Performance 100, Accessibility 100, Best Practices 96, SEO 92** (genuine HTTP 404 causes the expected SEO status and console deductions)

## Credits and disclosure

The public repository and merged commits are under **[@manthansingh26](https://github.com/manthansingh26)**. Confirm the registered haX.baby team roster before submission and credit any teammate contribution accurately. Pip, the six-stop map, stamps, Open Graph preview card, and postal illustrations were made for THREADPOST in the repository; no external image, font, audio, or template asset is used. ChatGPT, Codex, and Antigravity (Gemini) assisted across ideation, implementation, visual refinement, testing, documentation, and QA. See [AI disclosure](AI_DISCLOSURE.md).

The official [problem statement](https://hax.baby/hack404/problem) opens submissions between **05:17 IST and 17:17 IST on 30 November 2026**. Adapt this copy to the dashboard fields and do not submit without the project owner’s explicit approval.
