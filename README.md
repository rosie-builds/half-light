# Half Light — film & commercials production house

A concept site for a fictional production house. Warm, quiet, cinematic: warm grey and cream paper, one brick-red accent, Cormorant Garamond for the display type, wide film-frame images and a lot of air. The counterpoint to SIGNAL 24 (black, lemon, condensed type).

**Live:** https://half-light-7777-c345.vercel.app

![Hero](readme-assets/desktop-01-hero.jpg)

## What is in it

- **Hero** — one sentence over a 2.35:1 cinematic frame, live 24 fps timecode, showreel button, slow push-in on the still.
- **Showreel** — opens in a modal: eight AI-generated frames with letterbox bars, Ken Burns drift, frame counter, play/pause, arrow-key and Escape control, progress ticks.
- **Selected work** — six films (commercials, branded films, social, short) in an asymmetric 12-column grid, with category filters. Every card opens a side panel with client, year, format, role, runtime, approach and credits.
- **Services** — development, direction, production, edit, colour, sound, with a thumbnail that comes forward on hover.
- **Studio** — stage and gear specs beside two overlapping frames (stage, grading suite).
- **Team** — four portraits that warm up on hover.
- **Clients** — categories only, no invented logos: "names withheld under NDA".
- **Brief form** — full project brief form, clearly labelled as a demo that sends nothing.
- **Dark / light mode**, saved to `localStorage`.
- **English first, full Arabic switch** — `dir="rtl"`, El Messiri throughout, all copy translated (not transliterated), Latin digits.
- Scroll-reveal, marquee, grain overlay, scroll progress line, and `prefers-reduced-motion` respected.

## Stack

Plain HTML, CSS and ES modules. No build step, no framework, no dependencies — the content lives in `content.js` as `{ en, ar }` pairs, and `app.js` renders the page from that data.

```
index.html
styles.css
app.js
content.js
img/            AI-generated stills (WebP-quality JPEGs, 1600 px wide)
screenshots/    full-resolution captures
```

Run locally: `python3 -m http.server 4173` and open http://localhost:4173

URL flags used for stills: `?still=1` (freezes motion), `?lang=ar`, `?theme=dark`.

## Notes

Half Light is fictional. Every film, client, person and address is invented, all images are AI-generated, and the email address uses the reserved `.demo` TLD so it cannot route. No client logos are shown.

## Screens

| Desktop, full page | Arabic + dark |
| --- | --- |
| ![Desktop](readme-assets/desktop-02-full.jpg) | ![Arabic dark](readme-assets/desktop-03-arabic-dark.jpg) |

| Mobile | Mobile, full page |
| --- | --- |
| ![Mobile](readme-assets/mobile-01-hero.jpg) | ![Mobile full](readme-assets/mobile-02-full.jpg) |
