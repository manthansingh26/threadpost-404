# Record a voiced cut on Ubuntu (optional)

A ready-to-submit **49.68-second captioned silent walkthrough** ([THREADPOST-captioned-demo.mp4](THREADPOST-captioned-demo.mp4), `1440×900`, `2.70 MB`) is already recorded directly from live `https://threadpost-404.rajpurohitmanthan5.workers.dev`, including burned-in readable captions and real live `curl -sI` `HTTP/2 404` headers.

If you prefer adding human voiceover + live browser DevTools chrome in OBS Studio (optional per official rules — do not delay submission for it):

1. Open OBS Studio and add **Window Capture** for a dedicated browser window on `https://threadpost-404.rajpurohitmanthan5.workers.dev/galery` (1920×1080, 30 fps, zoom 90–100%). Silence desktop notifications.
2. Add **Audio Input Capture** for your microphone and verify clear levels.
3. Follow [DEMO_SCRIPT.md](DEMO_SCRIPT.md) (~60s), opening DevTools → **Network → Doc** and reloading `/galery` at the end to show status **404**.
4. Remux MKV to MP4 (`File → Remux Recordings` or `ffmpeg -i input.mkv -c copy THREADPOST-demo.mp4`) and check playback before attaching.
