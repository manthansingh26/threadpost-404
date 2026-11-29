# Submission morning checklist

The official [submission window](https://hax.baby/hack404/problem) is **30 November 2026, 05:17–17:17 IST**. The owner must review/merge `feat/competition-finale`, verify the Cloudflare Worker deployment, and approve submission.

- [ ] Review and merge the `feat/competition-finale` pull request into `main` on GitHub (`manthansingh26/threadpost-404`).
- [ ] Confirm Cloudflare Workers deploys `dist/` to `https://threadpost-404.rajpurohitmanthan5.workers.dev` (or run `npm ci && npm run build && npx --yes wrangler@4 deploy`).
- [ ] Run `npm run smoke:production` against `https://threadpost-404.rajpurohitmanthan5.workers.dev` after deployment and confirm 33/33 pass.
- [ ] In DevTools **Network → Doc**, reload `/galery` and `/an-original-invented-missing-address` and confirm genuine **HTTP 404** plus working Home and forwarding-slip links on mobile (`360px`/`390px`) and desktop.
- [ ] Confirm the actual registered team roster in the haX.baby workspace; credit only verified contributions.
- [ ] Record the final narrated 60-second video against the live `workers.dev` URL following [DEMO_SCRIPT.md](DEMO_SCRIPT.md) and [RECORDING_GUIDE.md](RECORDING_GUIDE.md) (replacing the preview-captured silent draft [THREADPOST-silent-demo.mp4](THREADPOST-silent-demo.mp4) if submitting video).
- [ ] Paste and adapt [submission copy](SUBMISSION.md) + [AI disclosure](AI_DISCLOSURE.md) into the official haX.baby form, verify all fields, and submit before **17:17 IST**.
