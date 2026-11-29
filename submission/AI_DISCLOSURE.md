# AI and asset disclosure

Use this wording in the submission and keep it aligned with the public README.

- **ChatGPT** assisted with early project ideation, refining the Pocket Post Office concept, and drafting planning prompts.
- **Codex** assisted with the initial TypeScript/CSS implementation, Cloudflare Workers configuration, baseline regression tests, copy refinement, documentation, and initial production QA.
- **Antigravity (using Gemini models)** assisted with the `feat/competition-finale` creative competition pass: the above-the-fold hero forwarding slip, the six-stop illustrated route map and mobile composition, Pip’s six-card Lost Letter Collection, the collectible delivery postcard and keepsake copy flow, the 1200×630 Open Graph preview image, expanded unit/Playwright regression tests, real-browser silent walkthrough capture, and documentation updates.

All AI-generated code, SVG art, and copy were inspected, edited, and verified with automated tests and real browser checks in this repository. **The deployed site itself makes no AI API calls.**

## Assets and dependencies

Pip (`pip-*.svg`), the postmark (`postmark-6568457e.svg`), the six-stop route map, scalloped stamps, and the 1200×630 Open Graph preview (`public/images/threadpost-og-preview.png`) were created specifically for THREADPOST in this repository. The site uses system font stacks and uses **no external images, remote fonts, audio files, templates, trackers, or paid APIs**. Build and verification devDependencies (`vite`, `typescript`, `@playwright/test`, `@axe-core/playwright`, `lighthouse`, `chrome-launcher`) are declared in `package.json` and locked in `package-lock.json`.

## Authorship note

The public merged Git history reviewed for this package records commits under the project owner, **[@manthansingh26](https://github.com/manthansingh26)**. Confirm the registered haX.baby team roster before submission and credit any teammate contributions accurately for verified work. Do not describe AI-assisted code or illustration as solely human-authored.

The official [problem statement](https://hax.baby/hack404/problem) makes honest AI and asset disclosure a pass/fail eligibility gate.
