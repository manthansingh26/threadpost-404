# Launch & community copy (drafted — do not publish automatically)

Review and edit before posting publicly; nothing has been published.

## Short project pitch (30 seconds)

THREADPOST turns broken URLs into **The Pocket Post Office**. When you mistype an address on our site, you still receive a real HTTP 404—but instead of a cold dead end, Pip the postal spider greets you with an immediate forwarding slip above the fold, an illustrated six-stop map of real pages, a drawer of six original Lost Letters hidden inside the envelope, and a silk-thread delivery that stamps a collectible keepsake postcard. No tracking, no auto-redirects, works keyboard-only and without JS.

## LinkedIn launch post

A broken link doesn’t have to feel like a slammed door.

For the **haX.baby 404 Hackathon** (Cute — The Pocket Post Office theme), we built **THREADPOST**: a tiny postal counter run by Pip, an original illustrated spider who looks after undelivered URLs.

What happens when you visit a missing address like `/galery`:
- Returns a genuine **HTTP 404** (never masked as 200 OK or auto-redirected).
- Shows an immediate, compact forwarding slip above the fold on both desktop and mobile (`360px`+) when a close match or moved-address alias exists—while staying strictly honest when an invented address has no match.
- Lets curious visitors open the envelope to uncover **Pip’s Lost Letter Collection** (six original short notes with matching scalloped stamps, derived locally from the URL hash with zero storage or tracking).
- Lets you help Pip mend the silk thread along a six-stop map and mint a collectible delivery postcard with a path-derived postmark.
- Built static-first with TypeScript, Vite, semantic HTML/SVG/CSS, keyboard & reduced-motion support, and a full no-JS route book on Cloudflare Workers Static Assets.

Try breaking a link: https://threadpost-404.rajpurohitmanthan5.workers.dev/galery  
Source code: https://github.com/manthansingh26/threadpost-404

#webdev #accessibility #designengineering #hackathon #404page

## Concise X launch post

Built **THREADPOST** for the @haxdotbaby 404 Hackathon: a pocket post office for broken links 🕷️✉️

• Real HTTP 404s (shallow + nested)
• Above-the-fold forwarding slips on mobile
• 6-stop illustrated map & Lost Letter drawer
• Collectible delivery postcard

Break a link: https://threadpost-404.rajpurohitmanthan5.workers.dev/galery

## Community feedback message

Hey everyone! Would love candid feedback on **THREADPOST**, our Cute-world entry for Hack404 (`The Pocket Post Office`):

Live demo (broken URL): https://threadpost-404.rajpurohitmanthan5.workers.dev/galery  
Source: https://github.com/manthansingh26/threadpost-404

Specifically curious what you think about:
1. Clarity on a phone screen (`360px`) — can you immediately tell why it 404’d and where to go next?
2. The optional envelope / Lost Letter Collection + delivery postcard flow — try `/galery`, `/letters/first-delivery`, and a random invented URL to see different letters and honest no-match behavior.
3. Keyboard-only navigation (`Tab` / `Enter`) and reduced-motion feel.

Any rough edges or suggestions are hugely appreciated!
