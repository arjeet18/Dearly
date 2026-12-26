# Dearly

**[Open Dearly](https://arjeet18.github.io/Dearly/)** · [Start creating a gift](https://arjeet18.github.io/Dearly/#studio)

Dearly is a free, privacy-first studio for making a personal gift website. It is a static browser app, with no account system, application server, paid AI API, or required AI service.

## Create a keepsake

Choose one of seven experiences: a cinematic letter, memory museum, soundtrack postcard, little reasons, a surprise, Open When letters, or a shared timeline. Shape the words, add a photo or short voice note, preview on desktop or phone, then download, print, or share a private link.

- The guided studio walks through the story, recipient details, and visual world.
- Instant writing works offline and uses local templates.
- Drafts and media stay in this browser unless you export them.
- Private links encode gift text in the URL fragment. Dearly's host never receives that fragment; anyone with the link can read it. Photos and voice recordings are omitted.
- Voice typing uses the browser's speech recognition service. Some browsers may send audio to their provider and may require an internet connection.
- An optional on-device writer can download a WebLLM runtime and model from public hosts (about 900 MB). It runs locally in supported browsers and is not required to use Dearly.
- Dearly can be installed as a web app and its shell can open offline after the first visit.

## Run locally

Install Node.js 24 or newer, then run:

```sh
npm install
npm run dev
```

To build the static site locally:

```sh
npm run typecheck
npm run build
npm run preview
```

The deploy workflow builds the static site and publishes the `dist` folder to GitHub Pages.

## Deploy

The GitHub Actions workflow in `.github/workflows/pages.yml` builds and publishes Dearly to GitHub Pages whenever `main` changes.
