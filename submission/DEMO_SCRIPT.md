# 60-second live demonstration script

Use the **deployed public site** after merging and deploying `feat/competition-finale`. Set browser zoom to 90–100% on a 1920×1080 capture. Prepare tabs cleanly, reload on camera so the address is legible, and keep the pointer calm.

Note: [THREADPOST-silent-demo.mp4](THREADPOST-silent-demo.mp4) (47.32 seconds, 1440×900) is a **silent real-browser walkthrough** captured from the `feat/competition-finale` local preview (`http://127.0.0.1:4173`). It has **no spoken audio** and **no browser DevTools chrome**. Use the script below and [the recording guide](RECORDING_GUIDE.md) to record the final narrated 60-second video against the deployed `workers.dev` URL with visible Network → Doc `404` status.

| Time | On screen and exact action | Voiceover |
| --- | --- | --- |
| 0–6s | Reload `https://threadpost-404.rajpurohitmanthan5.workers.dev/galery`. Frame the `404`, immediate hero forwarding slip (`Stamp Gallery /gallery/`), `Take the home route`, and Pip’s 6-stop map. | “A link breaks. In THREADPOST, Pip holds the returned letter and puts a real forwarding slip right on the first screen—alongside Home.” |
| 6–15s | Scroll gently to the envelope and click **Open the envelope**. Pause on **Lost Letter 03** (`SAFE HANDS`) and the forwarding clue. | “Opening the envelope reveals one of six original notes in Pip’s Lost Letter Collection, tied deterministically to this missing address.” |
| 15–26s | Click **Reconnect the thread**. Keep the map and completion postcard in frame as Pip carries the letter, mends the silk thread, and stamps `TP-1QZZV88`. | “Choose a real stop and Pip mends the thread—stamping a collectible delivery postcard with Pip’s portrait and a path-derived postmark.” |
| 26–33s | Click **Copy keepsake note**, then click **Open Stamp Gallery** to land on the real `/gallery/` (`200 OK`) page. | “Visitors can copy a privacy-safe keepsake note or jump straight to Stamp Gallery.” |
| 33–42s | Open `/letters/first-delivery` (moved-address forwarding slip + Lost Letter 02), then `/an-original-invented-missing-address` (honest no-match + Lost Letter 04). Type `stamps` into the route book. | “Moved pages show forwarding notes; invented URLs stay honest with zero fake matches while search keeps all six real doors open.” |
| 42–51s | Press `Tab` to show the visible focus outline and select a stop with `Enter`. Quickly visit `/deeply/nested/missing/address` and reload. | “Every control works by keyboard, respects reduced motion, and handles deeply nested missing paths cleanly.” |
| 51–57s | Show browser DevTools **Network → Doc** on `/galery` reload, pointing out status **404**. | “And in DevTools Network, every missing path returns a genuine HTTP 404—never a 200 fallback.” |
| 57–60s | Return cleanly to `/galery` hero. | “THREADPOST. Even broken links deserve a second delivery.” |
