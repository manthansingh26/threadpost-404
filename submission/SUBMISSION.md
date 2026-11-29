# THREADPOST — submission copy

## Details to paste into the official form

- **Project title:** THREADPOST — The Pocket Post Office
- **Official world:** Cute — The Pocket Post Office
- **Tagline:** Even broken links deserve a second delivery.
- **Live site:** https://threadpost-404.rajpurohitmanthan5.workers.dev/
- **Broken link to judge:** https://threadpost-404.rajpurohitmanthan5.workers.dev/galery
- **Public source:** https://github.com/manthansingh26/threadpost-404
- **Other useful demonstrations:** `/aboutt` → `/about/`; `/letters/first-delivery` → `/archive/first-delivery/`; `/random-invented-address` → an honest no-match state; `/deeply/nested/missing/address` → the same real 404 after reload.

## Short description

A broken link arrives at Pip’s pocket post office. This tiny spider reads the returned address, suggests only real pages, and lets the visitor choose where to reconnect the thread. The missing route remains a genuine HTTP 404; Home, search, and the route book are always open.

## Project story

The web is full of loose ends. At THREADPOST, each address is a delivery stop joined by a silk thread. When a route disappears, Pip finds the undelivered letter at the counter. A close spelling may point to a real room, but Pip will not move the letter on a guess. The visitor can inspect its envelope, choose one of six working destinations, and watch the thread reconnect. Only a completed delivery earns a small postmark made from the missing pathname. If no route fits, the site says so and keeps every real door visible.

This is our interpretation of the **Cute** world: butter-yellow paper, strawberry-red postal ink, a handwritten route desk, and a spider who treats a failed URL with care. The useful path out is available before the interaction starts. The animation adds a moment of play; it is never a toll to leave.

## How it works

Vite builds a static multi-page site from semantic HTML, CSS, TypeScript, and original SVG/CSS illustrations. A typed route manifest in `src/recovery.ts` supplies all six real destinations, conservative typo matching, one explicit moved-address alias, and search by path, title, and keyword. `src/404.ts` updates the page safely from the browser pathname, manages the envelope and delivery states, and computes the private postmark locally. Cloudflare Workers Static Assets serves `dist/404.html` for missing URLs with **HTTP 404** while preserving the requested pathname. No backend, tracking, account, paid API, or AI service is called by the visitor’s browser.

## Accessibility and measured verification

Native links and buttons, a skip link, visible focus, live status text, `aria-expanded`, reduced-motion timing, and a usable no-JavaScript route book are included. Automated axe checks reported no violations in the tested WCAG A/AA rules; this is not a claim of complete WCAG conformance.

On 29 November, the source at `fb56706fbd350cdaa2ee2251b3c2b839316353c2` passed **15 Node tests**, the production build, and **17 Playwright tests**. The live Worker passed **33/33 production smoke checks**. A focused production browser suite passed **39/39** interaction checks. A fresh mobile Lighthouse run against the public `/galery` page scored **100 Performance, 100 Accessibility, 96 Best Practices, 92 SEO**; the genuine 404 creates expected HTTP and console deductions. Recheck the final deployed commit before pasting these figures as current.

## Credits and disclosure

The public repository and merged commits are under **[@manthansingh26](https://github.com/manthansingh26)**. Confirm the registered haX.baby team roster before submission. No independently attributable teammate commit was visible on `main` in the review; credit any later contribution by its actual work. Pip, the map, stamps, and site illustrations were made for THREADPOST in the repository; no external image, font, audio, or template asset is used. ChatGPT assisted with ideation, concept refinement, and prompts. Codex assisted with implementation, tests, copy, documentation, and production QA. See [AI disclosure](AI_DISCLOSURE.md).

The official [problem statement](https://hax.baby/hack404/problem) asks for a live 404, a clear route home, one chosen world, a discoverable interaction, original sprint work, and honest AI/asset credits. The actual submission form opens at **05:17 IST on 30 November 2026**; its exact field limits were not public at review time. Adapt this copy to the fields shown in the dashboard. Do not submit until the project owner explicitly approves.
