# Dearly

Dearly is a free, privacy-first studio for making a small, personal website as a gift. It runs as a static site, with no account system, application server, paid AI API, or required AI service.

## Create a keepsake

Choose a cinematic letter, memory museum, soundtrack postcard, little reasons, or a surprise. Shape the words and details, add a photo or a short voice note, preview it on desktop or phone, then download or print the finished page.

- Instant writing works offline and uses local templates.
- Drafts and media are saved in this browser unless you choose to export or share them.
- Voice typing uses the browser's speech recognition service. Some browsers may send audio to their provider and may require an internet connection.
- An optional on-device writer can download a WebLLM runtime and model from public hosts (about 900 MB). It runs locally in supported browsers and is not required to use Dearly.
- Dearly can be installed as a web app and its shell can open offline after the first visit.

## Run locally

Serve this folder with any static web server and open its root page. No build step is required.

## Deploy

The GitHub Actions workflow in `.github/workflows/pages.yml` publishes the repository root to GitHub Pages on each push to `main`.
