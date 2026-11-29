# 60-second live demonstration script

[THREADPOST-captioned-demo.mp4](THREADPOST-captioned-demo.mp4) (`49.68s`, `1440×900`) is a **captioned silent walkthrough** recorded directly from live `https://threadpost-404.rajpurohitmanthan5.workers.dev`, including genuine live `curl -sI` `HTTP/2 404` headers. If you want to record an optional **spoken-voice** cut in OBS Studio on Ubuntu, use this script against the live site:

| Time | On screen and exact action | Voiceover |
| --- | --- | --- |
| 0–6s | Reload `https://threadpost-404.rajpurohitmanthan5.workers.dev/galery`. Frame the `404`, immediate hero forwarding slip (`Stamp Gallery /gallery/`), `Take the home route`, and Pip’s 6-stop map. | “A link breaks. In THREADPOST, Pip holds the returned letter and puts a real forwarding slip right on the first screen—alongside Home.” |
| 6–15s | Scroll gently to the envelope and click **Open the envelope**. Pause on **Lost Letter 03** (`SAFE HANDS`) and the forwarding clue. | “Opening the envelope reveals one of six original notes in Pip’s Lost Letter Collection, tied deterministically to this missing address.” |
| 15–26s | Click **Reconnect the thread**. Keep the map and completion postcard in frame as Pip carries the letter, mends the silk thread, and stamps `TP-1Q2ZV08`. | “Choose a real stop and Pip mends the thread—stamping a collectible delivery postcard with Pip’s portrait and a path-derived postmark.” |
| 26–33s | Click **Copy keepsake note**, then click **Open Stamp Gallery** to land on the real `/gallery/` (`200 OK`) page. | “Visitors can copy a privacy-safe keepsake note or jump straight to Stamp Gallery.” |
| 33–42s | Open `/letters/first-delivery` (moved-address forwarding slip + Lost Letter 02), then `/an-original-invented-missing-address` (honest no-match + Lost Letter 04). Type `stamps` into the route book. | “Moved pages show forwarding notes; invented URLs stay honest with zero fake matches while search keeps all six real doors open.” |
| 42–51s | Press `Tab` to show visible focus and select a stop with `Enter`. Visit `/deeply/nested/missing/address` and reload. | “Every control works by keyboard, respects reduced motion, and handles deeply nested missing paths cleanly.” |
| 51–57s | Show browser DevTools **Network → Doc** on `/galery` reload, pointing out status **404**. | “And in DevTools Network, every missing path returns a genuine HTTP 404—never a 200 fallback.” |
| 57–60s | Return cleanly to `/galery` hero. | “THREADPOST. Even broken links deserve a second delivery.” |
