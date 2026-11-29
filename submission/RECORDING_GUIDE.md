# Record the real site on Ubuntu

OBS Studio is installed in the current Ubuntu environment. The official event says a 60-second recording is **optional**. A [33-second silent draft](THREADPOST-silent-demo.mp4) was captured from the real public Worker and exported as MP4. It shows the genuine page, envelope, Gallery delivery, and honest unknown-route state. It has **no narration, browser address bar, or visible Network-panel status**, so use this guide to record the submission-quality version.

1. In OBS, create a scene named `THREADPOST demo`. Add **Window Capture** for a dedicated browser window containing only the public site. Avoid Display Capture if it would show private tabs, notifications, desktop files, or credentials. Close unrelated tabs and enable Do Not Disturb.
2. In **Settings → Video**, set Base and Output Canvas to **1920×1080**, 30 fps. Resize the captured browser to fill the canvas without cropping the address bar or main 404 content. If text is small, increase browser zoom modestly or record a short readable close-up of the delivery section.
3. Add **Audio Input Capture** for your microphone. Test a 10-second clip and listen for clipping, room noise, or a quiet voice. A wired headset helps. No soundtrack is needed; the site begins silent.
4. In **Settings → Output → Recording**, choose an MKV container while recording to protect against interrupted files. Record the real `workers.dev` site following [the script](DEMO_SCRIPT.md). Use deliberate, slow cursor moves and at most two simple cuts. Do not add fake status overlays or mock application footage.
5. For HTTP evidence, open browser DevTools, choose **Network**, filter to **Doc**, reload `/galery`, and show the document response **404**. Keep the URL visible. Close DevTools for the main interaction so the site remains large.
6. Review the recording from start to finish: route, narration, delivered link, honest no-match, mobile glimpse, and status evidence. Check the final file contains no private tabs or account details.
7. In OBS use **File → Remux Recordings** to produce MP4. If using `ffmpeg` instead, run `ffmpeg -i input.mkv -c copy THREADPOST-demo.mp4` in a local folder. Verify the MP4 opens and that spoken words remain understandable. Upload it only after the owner approves the official submission.

An unattended browser capture could show the site, but it cannot supply genuine human narration or verify the final composition. This guide keeps the demonstration truthful and easy to reproduce.
