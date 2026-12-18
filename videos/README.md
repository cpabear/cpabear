# Lecture videos

Narrated lecture videos built from chapters of the book. Each video is a
[Hyperframes](https://hyperframes.heygen.com) project: HTML scenes animated with
GSAP and rendered to MP4 in headless Chrome. This folder holds the pilot,
built from the FAR chapter
[Adjusting journal entries](../docs/far/accounting-basics/adjusting-journal-entries.md).

Nothing here is part of the Docusaurus site. `npm run build` ignores this
folder, and rendered videos are not committed.

```
videos/
├── scripts/                     # Shared pipeline
│   ├── narrate.mjs              # ElevenLabs narration, word timings, cue times
│   ├── images.mjs               # GPT Image illustrations (transparent WebP)
│   ├── patterns.mjs             # Tabbied background patterns (SVG)
│   └── build.mjs                # Scene layout, shared CSS, cues, index.html
└── far/adjusting-journal-entries/
    ├── script.json              # Narration by scene, voice, cue phrases
    ├── images.json              # Image prompts and shared style
    ├── patterns.json            # Pattern palettes and designs
    ├── styles/shared.css        # Shared scene styles (injected by build.mjs)
    ├── compositions/<scene>.html
    ├── index.html               # Root composition (generated)
    ├── hyperframes.json
    └── assets/                  # Narration, images, patterns, fonts
```

## Requirements

- Node.js 22 or later, and `ffmpeg` and `ffprobe` on the `PATH`.
- The Hyperframes CLI: `npm i -g hyperframes@0.10.15` (or prefix the commands
  below with `npx`). Run `hyperframes telemetry disable` to opt out of its
  usage reporting.
- Chromium with Playwright, for Tabbied and for rendering.
- `ELEVENLABS_API_KEY` for narration and `OPENAI_API_KEY` for images. Neither is
  needed to re-render: the generated narration and images are committed.

## Making a video

Run each step from the repository root, with the project folder as the
argument. Steps 2 to 4 cache their results: they only call the paid APIs for
scenes or images whose text or settings changed, or when given `--force`.

1. **Write `script.json`.** One entry per scene, each with its narration text
   and a `cues` map naming the words that animations should land on. A cue is a
   phrase from that scene's text, with `#n` for its nth occurrence
   (`"twelve#2"`). Write amounts and dates the way they should be spoken.
2. **Narrate:** `node videos/scripts/narrate.mjs videos/far/adjusting-journal-entries`.
   Calls ElevenLabs text-to-speech with timestamps, normalizes each clip to
   -16 LUFS, and writes `assets/narration/<scene>.mp3` and `timings.json`
   (durations, word timings, cue times).
3. **Illustrate:** `node videos/scripts/images.mjs videos/far/adjusting-journal-entries`.
   Generates each image in `images.json` at low quality with a transparent
   background, crops it to its visible pixels, and saves WebP files with a lock
   file recording the prompt hash and token usage. `--only desk,cub` limits the
   run; `--recrop` re-crops without calling the API.
4. **Patterns:** `node videos/scripts/patterns.mjs videos/far/adjusting-journal-entries`.
   Renders the Tabbied designs in `patterns.json` to SVG, either full frame
   (1920x1080) or half panel (960x1080).
5. **Write the scenes** in `compositions/` (see the conventions below).
6. **Build:** `node videos/scripts/build.mjs videos/far/adjusting-journal-entries`.
   Lays the scenes end to end, writes `index.html`, and refreshes each scene's
   shared CSS and `CUE` times. Run it again after any change to the script,
   narration, or `styles/shared.css`.
7. **Check and render**, from the project folder:

   ```bash
   hyperframes lint
   ```

   ```bash
   hyperframes check
   ```

   ```bash
   hyperframes snapshot --review
   ```

   ```bash
   hyperframes render --quality delivery -o renders/adjusting-journal-entries.mp4
   ```

   `hyperframes preview` opens a live player for scrubbing.

## Scene conventions

- Each scene file wraps everything in `<template>`. Its root is
  `<div id="root" data-composition-id="<scene>">`, and its script registers a
  paused GSAP timeline as `window.__timelines["<scene>"]`.
- Element ids carry a short scene prefix (`ar-`, `de-`, ...), so selectors in one
  scene never match another.
- Time every reveal from `CUE` (`CUE.debit - 0.1`), never from a typed number,
  so a re-recorded narration moves the animation with it. `DUR` is the scene's
  length; exits start a little before it.
- Use `fromTo` for every tween. Exit tweens set `immediateRender: false`.
  Do not put a CSS `transform` on an element that GSAP moves.
- Scenes hand off to each other: a panel that two scenes share stays in place
  across the cut, and the next scene starts where the last one ended.
- Keep the book's look: Inter for headings and labels, Source Serif 4 for
  explanatory lines, weights of 600 or less, sentence case, and journal entries
  drawn like `src/components/JournalEntry`. Green marks performance (revenue
  earned, expense incurred) and honey marks cash.
- Patterns fill the frame or exactly half of it (full height, half width).
- Follow the character rules in `AGENTS.md`, on screen and in narration.

## Fonts

Inter and Source Serif 4 (Latin subsets) are bundled in
`assets/fonts/` so renders do not depend on the network. Both are licensed
under the SIL Open Font License; the license texts sit beside the fonts.
