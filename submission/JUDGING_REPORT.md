# Independent judging assessment — 29 November 2026

This is a **subjective internal estimate**, not an official haX.baby score. I opened the deployed `/galery` 404 in Chromium at 360, 390, 430, 768, 1024, and 1440px. I reviewed full-page captures before delivery and at desktop/mobile during and after a real Gallery delivery. The scoring follows the [official 100-point rubric](https://hax.baby/hack404/problem).

| Criterion | Estimate | Evidence and deductions |
| --- | ---: | --- |
| Weirdness and originality | **24/30** | A spider postal worker, lost-address envelope, silk route map, and path-derived postmark form one coherent world. The page is memorable, though the first visit stays closer to a polished illustrated story than a surprising discovery; Pip’s personality is mostly conveyed by static art and copy. |
| Helpfulness while lost | **18/20** | Genuine HTTP 404, persistent Home link, direct suggestion, six known routes, search, and honest no-match behavior. On mobile, the specific suggested destination sits below the first screen, so the fastest relevant recovery requires a scroll; Home is immediate. |
| Craft and code quality | **18/20** | Multi-page build, manifest-only suggestions, safe path rendering, deterministic tests, 33/33 public smoke checks, and no failed assets. The route desk drawing names four of six destinations, although the six interactive route cards and delivery targets are accurate. |
| Delight and interaction | **11/15** | Envelope clue, destination selection, animated thread, earned postmark, and replay work together. The completion is satisfying but visually modest, and the long mobile page can dilute the reveal. |
| Accessibility and performance | **13/15** | Keyboard/reduced-motion/no-JS paths worked in automated and browser checks. Mobile production Lighthouse scored 100/100 for Performance/Accessibility and axe found zero tested violations. Small text in the miniature illustration and the lack of a full manual screen-reader audit limit confidence. |
| **Total internal estimate** | **84/100** | Technically eligible and distinctive; this is not a predicted placing. |

## Release decision

The production app is safe to freeze. The most valuable remaining design corrections would be a first-screen link to the specific suggested route and two missing labels in the illustrated map. Neither is a release blocker: the suggestion is already a working direct link below the fold, all six route cards are accurate, and the interaction passed production checks. Changing the visual work tonight would require a fresh reviewed app deployment. This package makes no application design change.

## Measured facts kept separate from judging

- Actual public `/galery` and the tested arbitrary/nested routes returned HTTP 404; all six real routes returned HTTP 200 in the 33/33 production smoke run.
- After the PR #4 documentation deployment, the production browser interaction suite passed 39/39 and the route smoke suite passed 33/33.
- `npm run test:all` in the isolated source worktree passed 15 Node tests, TypeScript/build, and 17 Playwright tests.
- Fresh public `/galery` Lighthouse mobile (360×800): Performance 100, Accessibility 100, Best Practices 96, SEO 92. The genuine 404 causes the SEO status deduction and the browser’s expected 404 console notice affects Best Practices.
- None of these automated checks proves complete WCAG conformance or guarantees a competition result.
