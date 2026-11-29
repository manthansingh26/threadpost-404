# THREADPOST interaction polish QA

## Scope and production status

This report covers the delivery, envelope, destination search, and recovery changes on `feat/final-interaction-polish`. The verified source baseline is `5ecd885937589ecdbf69dd5279350965f504e319`.

The live site remains [THREADPOST on Cloudflare Workers](https://threadpost-404.rajpurohitmanthan5.workers.dev). The feature preview was available at [the Cloudflare branch preview](https://feat-final-interaction-polish-threadpost-404.rajpurohitmanthan5.workers.dev), with build status Ready. PR #2 has since merged as `8954cda9c583f4f51d0e951fdd400ad5936d4371`; Cloudflare reports production Worker version `c1f864cd` Ready at 100% traffic. A full production smoke rerun is still pending. The supplied production baseline passed 33/33 acceptance checks; this work does not change the Worker configuration, public URL, HTTP 404 handling, route set, HTML layout, illustrations, or CSS.

## Reproducible branch checks

From the repository root, run:

```sh
npm ci
npm run test:all
```

Latest review run: **15/15 Node tests passed, the production build passed, and 17/17 Playwright tests passed.** The sandbox could not download the lockfile-matched Chromium build because DNS was unavailable, so Playwright used the preinstalled headless Chromium binary. No browser or application dependency was added.

The unit tests cover canonical route paths, route titles and keywords, honest no-match search, and deterministic path-derived postmarks. The Playwright suite runs against the built preview server and covers these interactions:

1. Open `/galery` and confirm it returns HTTP 404 with the `/gallery/` suggestion. The direct suggestion and Home link are available before delivery.
2. Deliver to Gallery, then choose About Pip. The old result and map connection clear before another delivery can start. Deliver again and confirm the result and destination link now identify `/about/`.
3. Confirm the delivery card says the letter is in transit before completion, then switches to completed copy and the path-derived postmark. Repeat delivery for all six manifest destinations and confirm the route title, destination link, map target class, and completion status agree for each one.
4. Open and close the envelope. Check its button name, `aria-expanded`, clue visibility, and automatic opening on delivery and replay. Reset it and check that it closes.
5. Start a delivery and reset before its animation completes. Wait past the animation duration and confirm no completion appears; select another destination and deliver it.
6. Dispatch rapid start events, replay a completed delivery, and search all canonical paths plus titles and keywords. Confirm an unmatched query produces no route.
7. Run the existing reduced-motion, keyboard, axe, mobile-width, direct reload, asset, HTTP status, and JavaScript-disabled checks in the same suite.

The suite writes transient browser screenshots under the ignored `test-results/` directory so it does not replace the committed production QA screenshots.

## Findings and review priority

| Priority under the judging rubric | Change | Benefit |
| --- | --- | --- |
| 1 · Helpfulness | Search real paths, titles, notes, and declared keywords from the route manifest; keep direct recovery links available | Visitors can locate a real destination without playing the optional animation, and unknown queries remain honest |
| 2 · Craft and code quality | Clear stale outcomes when the selected destination changes; cancel and invalidate pending delivery completions | The selected route, map state, result copy, and destination link cannot drift apart during reset, replay, or rapid input |
| 3 · Accessibility and performance | Synchronize envelope text, `aria-expanded`, clue visibility, and automatic opening; announce successful delivery | Keyboard and assistive-technology users receive the same state as the visual interaction; reduced motion stays supported |
| 4 · Delight | Award a short postmark derived locally from the missing pathname after delivery completes | Each address gets a small commemorative mark without network requests, persistence, or added dependencies |

## Map coordination note

The interaction has six real route choices and six destination-specific Pip positions. The current static SVG explicitly labels four stops: the post office, stamp gallery, letter archive, and About Pip. The First Delivery and Project Notes choices are present in the route list and delivery logic but do not have their own labels in the drawing. The teammate-owned HTML and illustration were left unchanged; please align those two labels during the visual review.

## Privacy and evidence

The postmark is computed in the browser from the missing pathname, shown only after a completed delivery, and is not sent or stored. Cloudflare reports the merged source commit and active Worker version above; the public production smoke suite has not yet been rerun. Existing production QA files and screenshots remain untouched in the original QA worktree.
