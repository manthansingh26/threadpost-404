# Record the real site on Ubuntu

OBS Studio is installed in this Ubuntu environment. The official event lists the 60-second walkthrough as **optional**. An updated [47.32-second silent browser capture](THREADPOST-silent-demo.mp4) was recorded at 1440×900 from the built `feat/competition-finale` local preview (`http://127.0.0.1:4173`). It shows `/galery`, the above-the-fold hero forwarding slip, the 6-stop map, opening the envelope to reveal Pip’s Lost Letter Collection, reconnecting the thread, the completed delivery postcard and keepsake note copy, `/gallery/` navigation, `/letters/first-delivery`, `/an-original-invented-missing-address` honest no-match + route search, keyboard Tab/Enter focus, and `/deeply/nested/missing/address`.

Because it is silent, captured from the local preview (prior to PR merge/deploy), and does not display the browser address bar or DevTools Network panel, follow these steps after merging & deploying to record the final submission cut:

1. In OBS, create a scene named `THREADPOST demo`. Add **Window Capture** for a clean Chromium/Firefox window open to `https://threadpost-404.rajpurohitmanthan5.workers.dev/galery`. Close unrelated tabs and silence notifications.
2. Set Base and Output Canvas to **1920×1080**, 30 fps. Keep browser zoom at 90–100% so both the address bar and page content are crisp.
3. Add **Audio Input Capture** for your microphone and test a 10-second check for clear voice levels.
4. Record in MKV container (`Settings → Output → Recording`), following [DEMO_SCRIPT.md](DEMO_SCRIPT.md) (~60s).
5. Open DevTools → **Network** → **Doc**, reload `/galery` on camera, and clearly show the **404** document status before closing DevTools.
6. Remux in OBS (**File → Remux Recordings**) or run `ffmpeg -i input.mkv -c copy THREADPOST-demo.mp4`. Verify playback before linking or uploading after owner approval.
