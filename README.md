# NY2027 — Romantic New Year 2027 Wishes Website

A dreamy, cinematic, full-screen **New Year 2027 Romantic Wishes Website** built with React and Vite, designed to deploy automatically to GitHub Pages.

## Features

- **3D Couture Gift Box Opening (`GiftBox`)**: Royal plum-violet & indigo 3D keepsake box with woven champagne-gold & blush-rose-gold satin ribbons, the `PB` heart monogram, a matching `Open Pannu Prachu Bhuvana...<emoji>` button, an untying/hinged-lid animation, and a rising `Surprise for you Bhuvaneswari...<emoji>` keepsake card.
- **Romantic Midnight Atmosphere**: Deep midnight-blue, royal indigo-violet, and magenta gradient sky with twinkling stars, aurora lighting, drifting crimson & blush rose petals, golden bokeh orbs, and glowing floating hearts — using offscreen glow sprites for smooth performance.
- **Live Animated Fireworks**: Dual-layer HTML5 Canvas physics fireworks engine with curved launching trails, fading smoke, and 7 distinct shell patterns framing both outer flanks without crossing the couple's faces or typography. Tap/click anywhere in the sky to launch custom fireworks.
- **Photorealistic Couple Showcase**: Responsive landscape (`16:9`) and portrait (`9:16`) romantic couple scenes seamlessly integrated beneath the `"HAPPY NEW YEAR" / "2027" / "Bhuvaneswari...<emoji>"` liquid rose-gold shimmer title.
- **Looping Romantic Emojis**: Uses `localStorage` cycling (`src/utils/romanticEmojis.js`) so each visit displays fresh non-repeating romantic emojis.
- **Procedural Web Audio Soundtrack & SFX**: Built-in Web Audio API emotional felt-piano & string pad score, synchronized stereo-panned fireworks audio, magical chimes, and subtle night ambience (unlocked cleanly on user interaction).

## Personalize the Name

Edit `LOVED_ONE_NAME` at the top of `src/App.jsx`:

```js
const LOVED_ONE_NAME = 'Bhuvaneswari';
```

## Local Development

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Build production bundle to dist/
npm run preview  # Preview dist/ locally
```

## Deployment (GitHub Pages)

Configured with `base: '/NY2027/'` in `vite.config.js` and automatic deployment on push to `main` via `.github/workflows/deploy.yml`.

Live URL: `https://pirachanna.github.io/NY2027/`
