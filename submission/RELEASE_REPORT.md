# THREADPOST release report — 29 November 2026

## Production identity

- **Public URL:** https://threadpost-404.rajpurohitmanthan5.workers.dev/
- **Primary judge URL:** https://threadpost-404.rajpurohitmanthan5.workers.dev/galery
- **Verified `main`/deployed source commit before the presentation PR:** `f387c9d8b7ff515404ebfbe326002430b718dc38` (documentation-only PR #4 merge)
- **Worker version at that verification:** `ae711659`, Ready, 100% traffic when checked in Cloudflare deployments. If the presentation PR merges, use the dashboard and smoke test to update the final submission record; this version label is time-specific.
- **Last verified application-code release and rollback reference:** `fb56706fbd350cdaa2ee2251b3c2b839316353c2` (Worker `a9f16709`). The subsequent PR #4 merge changed README only.
- **Hosting:** Existing Cloudflare Worker `threadpost-404`, static assets from `dist/`, native `404-page` routing. No URL or configuration change in this release package.

## Observed gates

| Check | Result |
| --- | --- |
| `npm ci` | Completed, 140 packages installed from lockfile |
| `npm run test:all` | 15/15 Node tests, TypeScript/Vite production build, 17/17 Playwright tests |
| Public `npm run smoke:production` after PR #4 deployment | 33/33 pass, 0 fail |
| Focused public browser interactions after PR #4 deployment | 39/39 pass, 0 fail |
| Public `/galery` | HTTP 404; Gallery suggestion; original pathname retained |
| All six real destinations | HTTP 200 in smoke suite |
| Invented and nested missing routes | Genuine HTTP 404 in smoke suite |
| Six viewport first-load captures | 360, 390, 430, 768, 1024, 1440px: HTTP 404 and no horizontal overflow |
| Production mobile Lighthouse `/galery` | Performance 100; Accessibility 100; Best Practices 96; SEO 92 |

Browser acceptance included transit/completion copy, postmark timing and fit, six destination targets, envelope state, reset and replay, cancellation, keyboard controls, reduced motion, and asset/console checks. Genuine 404 document notices in the browser console were expected; no unexpected console, page, request, or app asset errors were recorded. Axe’s tested WCAG A/AA rules reported zero violations; this does not establish complete WCAG conformance.

## Evidence and deliverables

- [Desktop before](../artifacts/screenshots/finale/desktop-before.png), [during](../artifacts/screenshots/finale/desktop-during.png), [after](../artifacts/screenshots/finale/desktop-after.png)
- [Mobile before](../artifacts/screenshots/finale/mobile-before.png), [during](../artifacts/screenshots/finale/mobile-during.png), [after](../artifacts/screenshots/finale/mobile-after.png)
- [Production Lighthouse summary](../artifacts/lighthouse-production-404-summary.json)
- Submission files: [copy](SUBMISSION.md), [demo script](DEMO_SCRIPT.md), [recording guide](RECORDING_GUIDE.md), [judging report](JUDGING_REPORT.md), [AI disclosure](AI_DISCLOSURE.md), [morning checklist](FINAL_CHECKLIST.md), [silent MP4 draft](THREADPOST-silent-demo.mp4)

## Video and release boundary

A **33.48-second silent MP4 draft** was recorded from the real production site. It is not a finished 60-second narrated submission video and does not visually show DevTools status; the script and Ubuntu recording guide cover those missing parts. The final presentation package is being prepared on a separate branch; it is not described as deployed until its PR is merged and the Worker is reverified. The owner must explicitly approve and submit the entry after the official form opens.

**Open issues:** The mobile first screen shows Home but places the specific suggested destination below the fold; the illustrated map labels four of six stops, while all six route cards and functional delivery targets are correct. These are judging deductions, not release-blocking failures. No application redesign or unreviewed code change was made.
