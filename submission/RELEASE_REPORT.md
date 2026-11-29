# THREADPOST release report — competition finale candidate

## Production and branch status

- **Public URL (preserved):** https://threadpost-404.rajpurohitmanthan5.workers.dev/
- **Primary judge URL:** https://threadpost-404.rajpurohitmanthan5.workers.dev/galery
- **Current live `main` / deployed source commit (untouched):** `ff68ce010e00583613f882d450731101f2968cb6` (with verified application release `fb56706fbd350cdaa2ee2251b3c2b839316353c2`, rollback refs `rollback/verified-prod-source` and `rollback/verified-app-release`)
- **Candidate branch (awaiting owner approval & merge):** `feat/competition-finale`
- **Hosting:** Existing Cloudflare Worker `threadpost-404`, static assets from `dist/`, native `404-page` routing (`wrangler.jsonc` unchanged).

## Observed candidate verification (`feat/competition-finale`)

| Check | Result |
| --- | --- |
| `npm test` (unit + preview HTTP `GET`/`HEAD`) | **16/16 pass**, 0 fail |
| `npm run build` (`tsc --noEmit && vite build`) | **Pass** (`dist/` built cleanly, includes `dist/images/threadpost-og-preview.png`) |
| `npm run test:e2e` (Playwright + axe-core) | **20/20 pass**, 0 fail |
| Preview `npm run smoke:production` (`http://127.0.0.1:4173`) | **33/33 pass**, 0 fail |
| Mobile above-the-fold recovery (`360×800`, `390×844`) | Hero forwarding slip + link + `Take the home route` verified within initial viewport |
| Responsive layout (`360, 390, 430, 768, 1024, 1440px`) | HTTP 404, all 6 map destinations visible, zero horizontal overflow |
| Preview mobile Lighthouse (`/galery` `360×800`) | Performance **100**, Accessibility **100**, Best Practices **96**, SEO **92** |

All automated axe checks passed with zero violations on tested WCAG 2.0/2.1/2.2 A/AA rules (not a substitute for manual screen-reader evaluation). Genuine HTTP 404 document notices in the browser console are expected; zero unexpected console, page, request, or asset errors occurred.

## Before-and-after evidence and submission deliverables

- **Before (`workers.dev` live baseline):** [Desktop hero](../artifacts/screenshots/competition-before/desktop-1440-hero.png) · [360px fold](../artifacts/screenshots/competition-before/mobile-360-fold.png) · [390px fold](../artifacts/screenshots/competition-before/mobile-390-fold.png)
- **After (`feat/competition-finale` preview):** [Desktop hero](../artifacts/screenshots/competition-after/desktop-1440-hero.png) · [Postcard & Lost Letter](../artifacts/screenshots/competition-after/desktop-1440-postcard.png) · [360px fold](../artifacts/screenshots/competition-after/mobile-360-fold.png) · [360px postcard](../artifacts/screenshots/competition-after/mobile-360-postcard.png) · [390px alias fold](../artifacts/screenshots/competition-after/mobile-390-alias-fold.png) · [390px unknown fold](../artifacts/screenshots/competition-after/mobile-390-unknown-fold.png)
- **1200×630 Open Graph preview card:** [threadpost-og-preview.png](../public/images/threadpost-og-preview.png)
- **Lighthouse JSON:** [artifacts/lighthouse-404.json](../artifacts/lighthouse-404.json)
- **Submission suite:** [SUBMISSION.md](SUBMISSION.md), [DEMO_SCRIPT.md](DEMO_SCRIPT.md), [RECORDING_GUIDE.md](RECORDING_GUIDE.md), [JUDGING_REPORT.md](JUDGING_REPORT.md), [AI_DISCLOSURE.md](AI_DISCLOSURE.md), [LAUNCH_POSTS.md](LAUNCH_POSTS.md), [FINAL_CHECKLIST.md](FINAL_CHECKLIST.md), [THREADPOST-silent-demo.mp4](THREADPOST-silent-demo.mp4)

## Remaining release and demo boundaries

- `feat/competition-finale` has **not** been merged to `main` or deployed to `workers.dev`; live production continues serving the verified `ff68ce0` release until owner approval.
- `submission/THREADPOST-silent-demo.mp4` (47.32s, 1440×900) is a silent browser capture from the local `127.0.0.1:4173` candidate preview without DevTools chrome. After merging and deploying, record narration and DevTools **Network → Doc** `404` status against the live `workers.dev` URL if submitting a video.
