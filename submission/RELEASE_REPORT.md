# THREADPOST final release report

## Production identity (LIVE & VERIFIED)

- **Final live website URL:** https://threadpost-404.rajpurohitmanthan5.workers.dev/
- **Primary broken URL for judging:** https://threadpost-404.rajpurohitmanthan5.workers.dev/galery
- **Public repository:** https://github.com/manthansingh26/threadpost-404
- **Merged PR:** [#6](https://github.com/manthansingh26/threadpost-404/pull/6) (`MERGED`, candidate commit `62b057d108b06fb12399b1523b644dd2501886ae`)
- **Final verified application-code commit on `main`:** `6adf5a05a8a1684397c814f98efea4ecbd2ec79b`
- **Cloudflare Workers deployment:** `Workers Builds: threadpost-404` (`SUCCESS`, Build ID `4c25bc8b-3723-4cfa-a0e9-eecd1980596a`, **Version ID `c484b9eb-6468-4bdd-87cc-6bdcef1d7014`**, short `c484b9eb`)
- **Documentation/evidence freeze note:** Subsequent updates strictly to `README.md`, `submission/*`, and `artifacts/*` are documentation/evidence-only freeze updates and make zero changes to application source or built UI behavior.

## Rollback references and instructions

Both verified rollback points remain preserved in Git:
- `rollback/verified-prod-source` → `ff68ce010e00583613f882d450731101f2968cb6` (prior production `main` baseline)
- `rollback/verified-app-release` → `fb56706fbd350cdaa2ee2251b3c2b839316353c2` (earlier verified app baseline)

If rollback is ever needed without rewriting history:
```bash
git checkout main && git revert -m 1 6adf5a05a8a1684397c814f98efea4ecbd2ec79b && git push origin main
# Or redeploy an earlier verified Worker version directly in the Cloudflare Workers dashboard.
```

## Observed live production verification (`https://threadpost-404.rajpurohitmanthan5.workers.dev`)

| Check | Result |
| --- | --- |
| `npm test` (source `6adf5a0`) | **16/16 pass**, 0 fail (`LOST_LETTERS`, recovery, preview `GET`/`HEAD`) |
| `npm run build` | **Pass** (`tsc --noEmit && vite build`) |
| `npm run test:e2e` | **20/20 pass**, 0 fail (Playwright + axe-core WCAG 2.0/2.1/2.2 A/AA) |
| Live `npm run smoke:production` | **33/33 pass**, 0 fail |
| Live deep browser & HTTP suite | **35/35 pass**, 0 fail (`GET`/`HEAD` `200` & `404`, `360×800` & `390×844` fold fit, OG `200 image/png`, Lost Letters, Postcard state hygiene, privacy-safe copy, keyboard, reduced motion, no-JS, zero console/asset errors) |
| Live mobile Lighthouse (`/galery` `360×800`) | **Performance 100 · Accessibility 100 · Best Practices 96 · SEO 92** ([summary](../artifacts/lighthouse-production-404-summary.json)) |

## Final screenshots and demo evidence

- **Live production captures (`artifacts/screenshots/final-production/`):**
  - [desktop-1440-hero.png](../artifacts/screenshots/final-production/desktop-1440-hero.png)
  - [desktop-6-stop-map.png](../artifacts/screenshots/final-production/desktop-6-stop-map.png)
  - [desktop-lost-letter-and-postcard.png](../artifacts/screenshots/final-production/desktop-lost-letter-and-postcard.png)
  - [mobile-360-fold.png](../artifacts/screenshots/final-production/mobile-360-fold.png)
  - [mobile-360-postcard.png](../artifacts/screenshots/final-production/mobile-360-postcard.png)
  - [mobile-390-fold.png](../artifacts/screenshots/final-production/mobile-390-fold.png)
  - [unknown-address-desktop.png](../artifacts/screenshots/final-production/unknown-address-desktop.png)
  - [unknown-address-mobile.png](../artifacts/screenshots/final-production/unknown-address-mobile.png)
- **Open Graph preview card (verified live `HTTP/2 200 image/png`):** [threadpost-og-preview.png](../public/images/threadpost-og-preview.png)
- **Final optional demo video:** [THREADPOST-captioned-demo.mp4](THREADPOST-captioned-demo.mp4) (`49.68s`, `1440×900`, `2.70 MB`, recorded directly from live `https://threadpost-404.rajpurohitmanthan5.workers.dev` with readable captions and genuine live `curl -sI` `HTTP/2 404` headers; silent/no audio track).
