# Independent judging assessment — `feat/competition-finale` candidate

This is a **subjective internal estimate**, not an official haX.baby score, and does not predict or guarantee a placement. I evaluated the built `feat/competition-finale` preview (`http://127.0.0.1:4173`) in Chromium across `360`, `390`, `430`, `768`, `1024`, and `1440px`, ran the Three-Visit Judging Test (`/galery`, `/letters/first-delivery`, `/an-original-invented-missing-address`), inspected before-and-after captures, and audited accessibility and performance against the [official 100-point rubric](https://hax.baby/hack404/problem).

| Criterion | Estimate | Evidence and remaining deductions |
| --- | ---: | --- |
| Weirdness and originality | **27/30** | Cohesive Cute postal world with Pip the postal spider, six-stop silk-thread map (including the attached First Delivery Archive reading wing), deterministic path postmarks, and Pip’s 6-card Lost Letter Collection revealing different notes & scalloped stamps across missing paths. Deduction (-3): no ambient sound toggle or deeper physical mini-puzzle (intentionally avoided to prevent bloat and noise). |
| Helpfulness while lost | **19/20** | Genuine `GET` & `HEAD` HTTP 404 responses on shallow and nested paths, immediate compact hero forwarding slip visible above the fold at `360×800` and `390×844` without scrolling, clear moved-page vs. uncertain typo distinction, honest no-match messaging, persistent Home button, no-JS escape, and searchable 6-route book. Deduction (-1): only one explicit moved alias is configured (`/letters/first-delivery`), though the route manifest matches fuzzy slugs cleanly. |
| Craft and code quality | **19/20** | Typed manifest-only recovery (`src/recovery.ts`), XSS-safe DOM updates, clean responsive composition at all 6 widths, all 6 map destinations illustrated and pinned cleanly without label occlusion, 16/16 Node tests, 20/20 Playwright tests, 33/33 preview smoke checks, and OG preview card. Deduction (-1): `feat/competition-finale` awaits PR review/merge and re-deployment to `workers.dev`. |
| Delight and interaction | **14/15** | Envelope opens cleanly to unveil the Lost Letter Collection, Pip travels along the silk thread to mend it, and delivery stamps a screenshot-worthy keepsake postcard (never shown early during transit) with a privacy-safe copyable note. Deduction (-1): walkthrough MP4 is currently silent from preview pending final owner narration + live Network panel clip. |
| Accessibility and performance | **14/15** | Zero axe violations across WCAG 2.0/2.1/2.2 A/AA rules, keyboard `Tab`/`Enter` focus verified, `aria-expanded` / `aria-pressed` / live announcements synced, `prefers-reduced-motion` path verified, no-JS Home escape works, and mobile Lighthouse scores **100 Performance / 100 Accessibility / 96 Best Practices / 92 SEO**. Deduction (-1): automated axe/Lighthouse checks cannot replace a full manual assistive-tech screen-reader session (NVDA/VoiceOver). |
| **Total internal estimate** | **93/100** | Significant improvement over the 84/100 baseline; purely subjective and not an official score. |

## Three-Visit Judging Test summary

1. **`/galery` (typo):** Visitor immediately sees `404`, `/galery`, the compact hero forwarding slip (`Did you mean Stamp Gallery /gallery/?` + `Open Stamp Gallery →`), and `Take the home route` above the fold at `360×800`. Envelope unlocks Lost Letter 03 (`SAFE HANDS`) + factual clue; delivery mints `TP-1QZZV88` keepsake postcard; link lands on real `/gallery/` (`200`).
2. **`/letters/first-delivery` (moved alias):** Sage-bordered hero slip states `PAGE MOVED · FORWARDING SLIP` → `The First Delivery /archive/first-delivery/`, map illustrates `04 · First Delivery` as the reading wing of `03 · Letter Archive`, and envelope reveals Lost Letter 02 (`FIRST SPOOL`).
3. **`/an-original-invented-missing-address` (invented route):** Hero slip honestly displays `NO MATCH IN ROUTE BOOK` with a quick jump to all 6 real stops; envelope reveals Lost Letter 04 (`LANTERN ALLEY`), and search filters cleanly without inventing routes.

## Measured facts kept separate from subjective judging

- `npm run test:all`: **16/16** Node unit/HTTP tests, TypeScript + Vite build, and **20/20** Playwright browser/a11y tests passed.
- Local preview smoke (`PRODUCTION_URL=http://127.0.0.1:4173 npm run smoke:production`): **33/33** passed.
- Preview mobile Lighthouse (`360×800`, `/galery`): Performance **100**, Accessibility **100**, Best Practices **96**, SEO **92** ([artifacts/lighthouse-404.json](../artifacts/lighthouse-404.json)).
- Live `workers.dev` currently still serves `ff68ce0` (app `fb56706`) until the `feat/competition-finale` PR is approved, merged, and deployed.
