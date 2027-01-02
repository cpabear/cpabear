# CPA Bear Design Reference

This file records the book's visual identity: the Glacier color palette, the logo and wordmark, and the typefaces. Use it for the website and for anything else that carries the CPA Bear name, such as videos, slides, and print.

The website's design rules (how chapters, the sidebar, admonitions, and other components use these colors and fonts) are in the Design Rules section of [AGENTS.md](AGENTS.md). Paths in this file start from the site's folder, `apps/web`. The color values themselves are defined once, as variables at the top of `src/css/custom.css`. When a color changes, change it in `custom.css`, in the other places listed under [Where the colors live](#where-the-colors-live), and in this file, in the same pull request.

## Color palette: Glacier

Glacier is a cool palette named for blue ice: an azure note, a teal info, green links, a bright lemon highlight, and one hue for each other role. Neutral grays carry the page; color marks meaning (a link, a kind of admonition, a right or wrong answer, an exam section), so the page stays calm.

### How it is built

Every color is set in OKLCH, a color space where equal steps in lightness look equal across hues. Each role has one hue, and that hue is the same in light and dark mode; only lightness and chroma change. A new color for an existing role should keep the role's hue and take the lightness of its level below.

| Hue | OKLCH hue | Used for |
|---|---:|---|
| Green | 150 | Links, home page accent, Tip, right answer, FAR, the good diagram fill |
| Azure | 245 | Note, AUD |
| Ice cyan | 218 | The `glacier` pattern band only |
| Teal | 185 | Info, ISC |
| Orange | 58 | Warning and Caution, TCP |
| Red | 27 | Danger, wrong answer, REG, the bad diagram fill |
| Purple | 318 | BAR only (no admonition uses it) |
| Lemon | 108 | Highlights |

| Level | Light mode (OKLCH L) | Dark mode (OKLCH L) |
|---|---|---|
| Titles and colored text | 0.53 to 0.57, as deep as the hue needs for 4.5:1 on its own fill | 0.70 to 0.75 |
| Accents (shapes, not text) | 0.65 to 0.69, as bright as 3:1 on the page allows, at the hue's full chroma | Same as the titles |
| Admonition bars | 0.68 | 0.70 |
| Admonition fills | 0.975, chroma up to about 0.03 | 0.235, chroma about 0.045 |
| Answer fills (practice questions) | 0.96 | 0.255 |
| Diagram fills | 0.90 (lemon 0.955) | Same as light |

### Values

Light mode is the page on white; dark mode is the page on `#1b1b1d`. Outside the website, use the light values on white or light backgrounds and the dark values on dark ones.

#### Base

| Role | Light | Dark | Variable |
|---|---|---|---|
| Page background | `#ffffff` | `#1b1b1d` | Infima defaults |
| Body text | `#1c1e21` | `#f0f0f0` | Infima's default in light mode; `--ifm-color-content` in dark mode |
| Links (green) | `#008940` | `#30c162` | `--ifm-color-primary` |
| Links on a tinted fill | `#007b3a` | `#30c162` | `--cpab-link-on-fill` |
| Hairline (1px: the slid-out sidebar, the home page's popups) | `#ebedf0` | `#2c2d30` | `--cpab-hairline` |
| Highlight (lemon) | `#fef925` | `#f1eb00` | `--cpab-highlight` |
| Text on a highlight | `#1c1e21` | `#1c1e21` | `--cpab-highlight-text` |

The light-mode link color is the brightest green at the link accent's hue (`#00ab4f`) that keeps 4.5:1 on white. `#00ab4f` itself is 3.0:1 on white, too pale for text, so it draws the link's underline and other shapes instead (see Accents). On a tinted fill, such as an admonition or a collapsible block, links take the `-dark` step through `--cpab-link-on-fill`, which keeps 4.5:1 there; in dark mode they keep the link color. In dark mode the link color is the right answer's green.

The link color has Infima's six-step scale around it, used for hover and pressed states:

| Step | Light | Dark |
|---|---|---|
| `-darkest` | `#00602d` | `#228745` |
| `-darker` | `#007436` | `#29a453` |
| `-dark` | `#007b3a` | `#2bae58` |
| Base | `#008940` | `#30c162` |
| `-light` | `#009746` | `#3bce6e` |
| `-lighter` | `#009e4a` | `#45d175` |
| `-lightest` | `#00b253` | `#61d88a` |

#### Admonitions

Each admonition has a title (and icon) color, a faint fill, and a 5px bar on the left. Body text inside stays the normal text color.

| Type | Light: title, fill, bar | Dark: title, fill, bar | Variables |
|---|---|---|---|
| Note (azure) | `#0075ba`, `#f0f8ff`, `#009ff9` | `#2ea9ff`, `#092032`, `#1da6ff` | `--cpab-note*` |
| Tip (green) | `#00823a`, `#e9fdec`, `#00b754` | `#28bc5e`, `#0c2412`, `#0fbd59` | `--cpab-tip*` |
| Info (teal) | `#007f74`, `#e7fcf9`, `#00b0a2` | `#00beaf`, `#002421`, `#00b7a8` | `--cpab-info*` |
| Warning and Caution (orange) | `#ab5b00`, `#fff5ed`, `#e07a00` | `#fd8a00`, `#2e1806`, `#e97f00` | `--cpab-warning*` |
| Danger (red) | `#df071a`, `#fff4f2`, `#f75e54` | `#ff786d`, `#301512`, `#ff655a` | `--cpab-danger*` |

#### Practice questions

| Role | Light: text, fill, solid | Dark: text, fill | Variables |
|---|---|---|---|
| Right answer | `#007f38`, `#ddfbe2`, `#00843b` | `#30c162`, `#0b2a14` | `--cpab-right*` |
| Wrong answer | `#db0017`, `#ffedeb`, `#e3121e` | `#ff7f73`, `#391714` | `--cpab-wrong*` |

In a multiple-choice question, the fills tint the right and wrong choice rows; the accents (below) draw the bar beside their explanations and fill the circle, with a near-black check or x, that the picked choice's radio becomes; the solid colors are left for the dark-mode tints of the rows, explanation boxes, and code, and of the circle on a missed answer; and the text colors set the verdict line that opens the picked choice's explanation ("Correct!" or "Not quite"). The `MultipleChoice` stylesheet has its own copies of these values (see below).

#### Accents

Text in the link, right, and wrong hues has to be deep in light mode to keep 4.5:1, so it looks duller there than in dark mode. Shapes that carry those hues (underlines, beams, check marks, badges, rails, borders on hover) need only 3:1, so they take brighter accents, close to their dark-mode look. Text and icons on green backgrounds take `--cpab-on-green`, white in both modes; so does an x on the wrong accent, with `--cpab-on-red`. Text on the wrong accent takes `--cpab-on-accent`, a near black in both modes, since white there falls short of 4.5:1. In dark mode the accents are the text colors.

The home page and the book's components use them: the underline under a chapter link (in light mode; dark mode keeps half the link color, since the full accent there is as bright as the text), the active tab's underline, a practice question's label and end lines, its hovered ring, its picked mark, and its explanation bars, the reader settings slider and switches, Ask AI's send button, and the borders of the Mermaid and code block buttons on hover. Text in these hues and focus rings keep the deeper text colors, with one exception on purpose: the current section tab on the practice, flashcards, and blueprint pages (FAR, AUD, ...) is in the link accent, the same green as the line under it, which marks it too.

| Role | Light | Dark | Variable |
|---|---|---|---|
| Link accent (green) | `#00ab4f` | `#30c162` | `--cpab-link-accent` |
| Right accent (green) | `#00ab4f` | `#30c162` | `--cpab-right-accent` |
| Wrong accent (red) | `#ff5e55` | `#ff7f73` | `--cpab-wrong-accent` |
| Text and icons on green | `#ffffff` | `#ffffff` | `--cpab-on-green` |
| An x on the wrong accent | `#ffffff` | `#ffffff` | `--cpab-on-red` |
| Text on the wrong accent | `#1c1e21` | `#1b1b1d` | `--cpab-on-accent` |

Links and right answers share the green hue, so the link accent and the right accent are the same value. They keep separate variables, because they stand for different things.

Every practice question's ID, under its label, is a pale gray, `#b4b9c1` in light mode and `#575757` in dark (`--cpab-question-id`), so it stays out of the way of the label and the question.

#### Exam sections

The six exam sections have no colors of their own. A section goes by its code, its full name, and its 3D bear, whose kind also tells the lines of the exam apart: a brown bear for FAR and BAR, a polar bear for AUD and ISC, and a panda for REG and TCP.

#### Book covers

The six books on `/textbooks`, the home page, and the sections' own pages (`src/components/Bookshelf`) are bound in the page's own color, white in light mode and near-black in dark mode, so a book is drawn by a 1px line around its cover, the groove along its spine, and its shadow. The bear moves down, and then gets smaller, when a name takes three lines, so it always has room above it. Each cover has a pattern of its own (`CoverPattern.tsx`), quiet geometric tiles like the pattern bands', in the ink color: quarter discs for FAR, rings for AUD, half discs for REG, triangles for BAR, arcs for ISC, and leaves for TCP. The pattern also tells the core sections from the disciplines: a core section's shapes are filled, at 5.5% opacity, and a discipline's are 1px outlines, at 13%.

| | Light | Dark | Variable |
|---|---|---|---|
| Cover | `#ffffff`, the page | `#1b1b1d`, the page | `--cpab-cover` |
| Edge line | black at 12% | white at 17% | `--cpab-cover-edge` |
| Shade (the back cover) | `#e9ebee` | `#2b2c2f` | `--cpab-cover-shade` |
| Ink | `#1c1e21` | `#f7f7f5` | `--cpab-cover-ink` |

The clipboards on `/practice` and in the same other places (`src/components/Practice/Clipboard.tsx`) share these colors: the sheet takes the cover color inside its edge line, and the lettering the ink. The rest is quieter, so that the lettering and the bear stand out: the board is the shade at 65% over the cover color, empty bubbles the ink at 15% (20% in dark mode), filled ones the ink at 20% (28%), and the row numbers the ink at 38% (45%). Marked answers take the right accent with a white check. The clip is steel, drawn in gradients of four grays of its own, from its shine to its shadow: `#f6f7f9`, `#dde1e6`, `#bdc3cb`, and `#9aa1ab`, or `#a3a8b0`, `#7d828a`, `#5d6168`, and `#43464c` in dark mode (`--clip-*` in `clipboard.module.css`).

#### Diagram fills

Mermaid diagrams use transparent nodes with 1px borders in the text color, lines in `#666` (`#d3d3d3` in dark mode, `--cpab-diagram-line`), and the borders of groups in `#707070` (white at 25% in dark mode, `--cpab-diagram-group`). To mark a node, fill it with one of these, the same in both modes, with dark label text:

| Meaning | Fill |
|---|---|
| Good outcome | `#b4efbf` |
| Bad outcome | `#ffd2cc` |
| The step to notice | `#fef925` |
| Neutral category | `#c2e2ff` |

For example: `style X fill:#b4efbf,stroke:#333`.

#### Drawings in chapters

The charts and diagrams of `drawing` fences have the colors of the videos' slides on a light page and these on a dark one. The blocks and their stylesheet have the light values, `packages/core/src/drawing/still.ts` gives each its name, and `src/components/Drawing/drawing.css` gives the name its dark value.

| Use | Light | Dark |
|---|---|---|
| Lines that count | `#00ab4f` | the right accent |
| Arrows on a chart, never the color of the line beside them | `#1c1e21` | the text color |
| Areas and bars that count | `#d3ffd9` | `#17482a` |
| Behind words to notice | `#ccfdd3` | `#17482a` |
| Edge of a gray bar or step | `#8a919b` | `#8a919b` |
| Body of a gray bar | `#d5d9de` | `#44484d` |
| Quiet labels | `#606770` | `#a3a8af` |
| Rules and grid lines | `#dadde1` | `#3a3d41` |

#### SQL blocks

The code in a chapter's SQL block takes the palette's text colors, one for each kind of word, so it passes 4.5:1 on the page in both modes. Everything else in the code is the text color.

| In the code | Role | Variable |
|---|---|---|
| Keywords, such as `SELECT` | Note, azure | `--cpab-note` |
| Functions and types, such as `SUM` | Info, teal | `--cpab-info` |
| Text in quotes | Right answer, green | `--cpab-right` |
| Numbers | Warning, orange | `--cpab-warning` |
| Comments | A quiet gray | `#606770` light, `#a3a8af` dark, in `src/components/SqlBlock/styles.module.css` |

The panda on a bamboo stalk that floats while SQLite starts is the panda logo from the brand page, 160px wide (`static/img/sql/panda.webp`), with a light rim along its hat on the dark page (`panda-dark.webp`), as the logo bear has.

#### Home page

The home page reads its colors from `--land-*` tokens in `custom.css`. They follow the palette: neutral grays, and the link color for links. `--land-ink-4`, a step quieter than `--land-ink-3`, is for captions such as the beam diagram's chapter counts; it is the site's palest gray for text, `--cpab-faint`, which the line under an index page's title takes too. The page sits on the page background rather than `--land-bg` and draws its outline bears in the text color, or in `--land-art`, a quiet gray; its 3D bears are full-color images (see 3D bears, below). Its underlines, beams, check marks, and badges use the accents. Its striped shells use black at 6% (white at 10% in dark mode) for their stripes and the link accent on hover.

| Token | Light | Dark |
|---|---|---|
| `--land-bg` | `#f5f6f7` | `#1b1b1d` |
| `--land-surface` | `#ffffff` | `#242526` |
| `--land-ink` | `#1c1e21` | `#f0f0f0` |
| `--land-ink-2` | `#444950` | `#b4b9c1` |
| `--land-ink-3` | `#606770` | `#8d949e` |
| `--land-ink-4` | `#6e757e` | `#7d848e` |
| `--land-line` | `#dadde1` | `#3a3c40` |
| `--land-art` | `#bfc4cb` | `#50555d` |

#### Pattern bands

The bands of geometric tiles behind the home page's pricing table and above the footer (`src/components/PatternBand`) take one of four palettes of four colors each. `neutral`, used for the footer and behind the pricing table, is four grays with transparency, shown at 45% (40% in dark mode). The other three are pale tints of the palette's hues, set in OKLCH at a lightness of 0.92 to 0.965 in light mode and 0.26 to 0.335 in dark mode with little chroma, so they sit only 1.1 to 1.5:1 from the page. They are decoration and carry no meaning, so they have no contrast minimum.

| Palette | Hues | Light | Dark |
|---|---|---|---|
| `glacier` | Ice cyan, azure, teal, pale ice cyan | `#d1f0f9` `#dff1ff` `#c8eee8` `#e5f7fd` | `#16353e` `#1b2c3a` `#173e3a` `#16272c` |
| `meadow` | Green, lemon, teal, pale green | `#daf1dd` `#f7f8c1` `#c8eee8` `#ebf8ec` | `#213625` `#1c3329` `#173e3a` `#1b281e` |
| `dusk` | Purple, azure, red, pale purple | `#f4e3f9` `#dff1ff` `#fedbd6` `#f9f0fc` | `#392a3e` `#1b2c3a` `#4b2d2a` `#29202c` |
| `neutral` | Mid gray, pale gray, slate, stone | `rgb(128 128 128 / 28%)` `rgb(128 128 128 / 14%)` `rgb(112 122 136 / 24%)` `rgb(138 129 118 / 22%)` | The same |

In dark mode a lemon that dark turns olive, so `meadow` uses a green leaning to teal in its place.

#### Exam view

The exam view of a practice set or session (`src/components/Exam`) is light in both color modes and has two looks.

The book's look takes the palette's light values and a few grays of its own, at the top of `book.css`, so that the question's card stands out from the page:

| Color | Value | Used for |
|---|---|---|
| Ink | `#1f2937` | The current question number, Try again and Accept, and the bar's text and icons |
| Quiet gray | `#6b7280` | "of 40" and the letters and numbers around a response table |
| Page | `#f1f3f4` | Behind the question card |
| Hairline | `#e3e6e8` | Over the card and its foot on phones |
| Azure | `#009af1` | The bookmark of a question with a reminder: the azure of a note's bar, a step deeper so that it has 3:1 on the card |
| Small azure | `#0092e4` | The small bookmark on the number of a question with a reminder: a step deeper again, for 3:1 on the page's gray |
| Pale azure | `#d3ebff` | The square of that number, unless it is the current one, whose square stays ink |

The CPA exam's look, the default, copies that exam's screen, so it stays outside the Glacier palette. Its colors are the `--exam-*` variables at the top of `exam.css`. The calculator's keys keep them in both looks, and so does the spreadsheet, whose others are written out in `spreadsheet/ui/spreadsheet.css`.

| Color | Value | Used for |
|---|---|---|
| Teal | `#043a4e` | The ribbon, window title bars, icons, and links |
| Orange | `#d5440b` | Try Again, the current testlet and question number, and the card's left edge |
| Green | `#008040` | Close Practice Test |
| Red | `#b94a48` | A wrong response in a simulation's answers |
| Page | `#ececec` | Behind the question card |

What follows an answer to a multiple-choice question is the exception. The exam has nothing like it, so it looks as it does in the chapters, in the palette's right and wrong colors and Inter, and always with their light values: `custom.css` sets the light palette on `.exam-screen` as well as `:root`. `exam.css` writes out the grays and the tints for code that `src/components/MultipleChoice/styles.module.css` does.

### Contrast rules

Every pair below was measured with the WCAG 2 contrast formula. Keep these minimums when a value changes.

| Rule | Minimum | Current |
|---|---|---|
| Body text on the page | 4.5:1 | 16.7:1 light, 15.1:1 dark |
| Hairline on the page (kept faint on purpose) | None | 1.17:1 light, 1.25:1 dark |
| Question IDs on the page (kept pale on purpose) | None | 2.0:1 light, 2.4:1 dark |
| Links on the page | 4.5:1 light, 7:1 dark | 4.51:1 light, 7.3:1 dark |
| Links on admonition fills and `--land-bg` | 4.5:1 | 5.0:1 or more light, 7.0:1 or more dark |
| `--cpab-faint` (and `--land-ink-4`) text on the page | 4.5:1 | 4.66:1 light, 4.56:1 dark |
| Admonition titles on their own fill | 4.5:1 | 4.59 to 4.66:1 light, 6.5 to 7.1:1 dark |
| Body text on admonition fills | 13:1 light, 11:1 dark | 15.5:1 or more light, 14.4:1 or more dark |
| Right and wrong text on their fills | 4.5:1 | 4.6:1 light, 6.5:1 dark |
| Accents on the page (shapes, and the current section tab) | 3:1 | 3.0:1 light, 7.0:1 or more dark |
| Text and marks on an accent | 4.5:1 | 5.5:1 or more light, 7.0:1 or more dark |
| Text on the book covers | 4.5:1 | 15.0:1 light, 6.5:1 dark |
| Dark text on the highlight | 4.5:1 | 14.9:1 light, 13.2:1 dark |
| Dark text on diagram fills | 4.5:1 | 12.2:1 or more |

A few rules of use go with the numbers:

- Highlights always carry dark text (`#1c1e21`), never light, and stay bright in dark mode.
- Links in chapter text are underlined (in the link accent, or half the link color in dark mode, and in the link color on hover), so they never depend on color alone. Links are green, the hue of a right answer, so the underline also tells them apart. Links are never red.
- Notes are always blue or aqua, and warnings are orange.

### Where the colors live

`src/css/custom.css` defines every palette variable. A few values are also written out where a variable cannot reach:

- `docusaurus.config.ts`: the announcement bar, when there is one (lemon `#fef925` with `#1c1e21` text). The site has none for now.
- `src/theme/SearchBar/styles.module.css`: the dark page background.
- `src/components/PatternBand/styles.module.css`: the pattern band palettes.
- `src/components/Home/shared.tsx` (`usePalette`): the link and right accents and the line color in both modes, for the home page's canvas and SVG drawing, which cannot read a CSS variable.
- `packages/core/src/drawing` (`colors.ts` and `drawing.css`) and `src/components/Drawing/drawing.css`: the colors of the drawings in chapters.
- `worker/email.ts`: the light-mode link color, for the link in sign-in email.
- `src/pages/brand/index.tsx`: the main colors in both modes, which the brand guidelines (`/brand`) show side by side and copy. Its stylesheet repeats the page and text colors for the light and dark panels, and the link accent for the clear space lines.
- `apps/mobile/src/theme.ts`: the colors and typefaces of the mobile app, where CSS variables do not reach. Its right and wrong rows are the fills mixed as on the site, worked out ahead of time. The app's splash screen and Android icon repeat the page colors in `apps/mobile/app.json`.
- Mermaid `style` lines in `docs/`: the diagram fills.

The other way around, `custom.css` repeats the page colors of the exam view's two looks, and the teal and orange of the CPA exam's, in the bands it paints before that screen has loaded, and the practice pages' small pictures of the exam view (`src/components/Practice/thumbnails.tsx`) repeat several.

## Logo and wordmark

### The bear

The logo is a brown bear in a witch's hat riding a broomstick, flying to the right, with the broom's bristles trailing at the lower left. It is always the 3D bear in full color: there is no one-color version, and none should be made (`brand/bears/bear-213-broomstick.svg`, the drawing it came from, is one of the outline bears, not a logo). The website shows the beam diagram's logo bear, in the navbar, the footer, and the sign-in pages (`static/img/cpabear-logo-3d.webp`), and in the favicons (see the Logo rule in AGENTS.md). Its black hat would sit close to the page color in dark mode, so dark mode has a copy with a light rim on the hat (`cpabear-logo-3d-dark.webp`): the hat's pixels within 40 pixels of the background, in the 1024px render, are blended toward `#c9d2dc`, by up to 90% at the edge and less further in, so the rim follows the hat's outline and leaves its inside black. Remake it the same way if the logo is regenerated.

### Logo files

The brand guidelines page (`/brand`) shows these files and offers them for download, so what a visitor sees there is what they get.

| File | What it is |
|---|---|
| `static/img/brand/cpa-bear-logo-3d.svg` and `.webp` | The 3D brown bear, the primary logo, for light backgrounds |
| `static/img/brand/cpa-bear-logo-3d-dark.svg` and `.webp` | The same with the light rim on the hat, for dark backgrounds |
| `static/img/brand/cpa-bear-wordmark.svg` and `.webp`, and `-wordmark-dark` | The brown bear with the wordmark beside it (see Wordmark), for light and for dark backgrounds |
| `static/img/brand/cpa-bear-logo-polar-bear.svg` and `.webp` | A variation: a polar bear in a blue ski helmet and goggles, on blue skis. One file for light and dark backgrounds |
| `static/img/brand/cpa-bear-logo-panda.svg` and `.webp`, and `-panda-dark` | A variation: a panda in a green witch's hat, on a bamboo stalk with a few leaves. The dark file has the rim on its black fur |
| `static/img/brand/cpa-bear-logo-black-bear.svg` and `.webp`, and `-black-bear-dark` | A variation: a black bear in a red helmet, on a red hoverboard. The dark file has the rim on its fur |

The brown bear is the primary logo, and the only one the site shows outside `/brand`. The three variations share its angle, finish, and direction, each with its own ride and headwear.

Rebuild all of the brown bear's files, the wordmark's and the profile pictures included, when the logo changes.

The full-color WebP files are the largest renders in the repository, about 900px on the long side: they are masters and downloads, so they are kept at full size rather than at twice the size shown. Each is a 1024px render trimmed to its art, and the brown bear's is a redraw of `static/img/home/sections/bear-hub.webp`, whose own large render was not kept. The dark files follow the rule for the rim above, on the dark parts that touch the background. The full-color SVG files are traced from those renders: the fur's texture is smoothed away with the edges kept, the shading is reduced to 72 colors, each area of color becomes a path, and the bear's outline, traced on its own from the alpha channel, clips them all, so the edge stays clean at any size. They hold paths only, with no embedded image, at about 300 to 400 KB each, so pages show the WebP files instead.

Keep a quarter of the bear's height clear on every side, and show the bear at 32px tall or more; the favicons are the only exception.

### Wordmark

The wordmark is the name as it goes with the logo: `CPABEAR`, one word in capitals, in [Archivo](https://fonts.google.com/specimen/Archivo) at its normal width and weight 500, with open letter spacing. It is used with the logo and nowhere else: in a sentence, a title, or a label, the name is "CPA Bear".

- **On the site** (`src/components/Wordmark`), the letter spacing is 0.08rem at every size: 18px beside the bear in the navbar and on the sign-in pages, and 16px under it in the footer, 1rem below the bear.
- **Anywhere larger,** such as the brand page, the social card, or a slide, scale the navbar's pair as a whole: the type size is 45% of the bear's height, the letter spacing 7% of the type size, and the gap 20% of the bear's height, with the capitals centered on the bear's height.

The files are `static/img/brand/cpa-bear-wordmark.svg` and `.webp`, with the name in the text color (`#1c1e21`), and `cpa-bear-wordmark-dark`, with the rimmed hat and the name in `#f0f0f0`. They are for videos, slides, and other materials outside the website, and `/brand` offers them for download. The SVGs are the bear's traced files with the name added as outlines, so they need no fonts installed. All are tight to the artwork, with no margin. Leave clear space around them of a quarter of the bear's height, as around the logo.

### Profile picture

The profile picture is the logo bear alone, in full color, centered on a 1024px square for avatars such as the GitHub organization's. The bear spans 66% of the square's width. The ends of the broomstick reach into the corners of its outline, so at this size the farthest point sits at 86% of the way from the center to the edge of a circular crop, which keeps it clear of a circle and leaves a margin in a rounded square.

| File | Background | Use |
|---|---|---|
| `brand/cpa-bear-avatar.png` | Transparent | Light backgrounds only |
| `brand/cpa-bear-avatar-white.png` | White | Anywhere the background may be dark |

GitHub shows a transparent avatar on the page background, so in its dark theme the bear's black hat almost disappears. The white version reads in both themes.

### Images for other services

| File | Size | Where it goes |
|---|---|---|
| `brand/cpa-bear-avatar-white.png` | 1024px square, white | The GitHub organization's profile picture |
| `brand/cpa-bear-avatar.png` | 1024px square, transparent | The GitHub OAuth app's logo, with its badge background color set to `#ffffff` |
| `brand/cpa-bear-avatar-white-120.png` | 120px square, white | The app logo on Google Auth Platform's branding page, which asks for a 120px square |
| `brand/cpa-bear-social-preview.png` | 1280 by 640, white | The repository's social preview (GitHub, Settings, General) |
| `static/img/social-card.png` | 1200 by 630, white | The site's link preview image (`image` in `docusaurus.config.ts`) |

The repository's card sets the wordmark across 60% of its width, centered, so rebuild it whenever the wordmark changes.

The site's card says what the site is for, for a reader who sees a link to it: the 3D logo beside the wordmark, as in the navbar, then "100% free CPA exam prep", what is free, and "No paywall", in Inter, with two of the logo's variations at the right, the polar bear on skis and, overlapping it in front, the panda on its bamboo stalk. Its source is `brand/social-card.html`: open it in a window of 1200 by 630 and take a screenshot at a scale of 1.

## 3D bears

The full-color bears are generated images: on the home page, the hero's two rows (`static/img/home/marquee`), the six sections on the book covers and the logo bear in the beam diagram (`static/img/home/sections`), with two more sets of the six sections, for the practice pages (`static/img/practice`) and for the flashcards and the beam diagram (`static/img/flashcards`), and the bento grid, the pricing table, and the frequently asked questions (`static/img/home`); the 3D logo in the navbar (`static/img/cpabear-logo-3d.webp`, with its dark-mode copy); the bears on the sign-in pages' globe (`static/img/auth`); the three building a book on the About page (`static/img/about`); the three drafting a plan on the blueprint guide (`static/img/blueprint`); and Ask AI's polar bear with a crystal ball, in the empty panel (`static/img/ask-ai`). They share one look, and new ones should match it. The rules for generating them (Antigravity's built-in Nano Banana model with a transparent background when running in Antigravity with Gemini, or GPT Image 2.6 at low quality on a transparent background through the Batch API otherwise) are under Generated images in AGENTS.md.

- **Style.** A stylized 3D render, like a polished isometric game asset: smooth rounded forms, soft studio lighting, clean matte surfaces, and short fur suggested by shading rather than drawn strand by strand, seen from a little above and to one side.
- **Bears.** Brown bears (a tan muzzle and a dark nose), polar bears (creamy white with a black nose), and giant pandas, mixed so that bears side by side differ, except where the same bear is the point, as in the pricing table. A section's bear is always the same kind: brown for FAR and BAR, polar for AUD and ISC, and a panda for REG and TCP. The logo's variations add a black bear (charcoal with gray shading and a tan muzzle). They are grown bears, not cubs or teddy bears: small dark eyes, small rounded ears, a calm or quietly happy closed-mouth expression, and no blush or pink on the face.
- **Props.** Each prop is one solid piece in one bright color: blue `#2b8cff`, cyan `#00c8f0`, green `#2fbf6e`, lemon `#fef925`, or red `#ff5b4d`, the values the prompts give, with no blend between two colors. Pick objects with few parts: many small ones, such as an abacus's beads, come out wrong. No text, confetti, sparkles, motion lines, or steam.
- **Ground.** The bento grid's bears stand on a small isometric tile or slab, and the three over the frequently asked questions sit at a desk on one. The hero's bears stand on nothing, so they sit in the line of text.
- **The hero's bears** are the outline bears of `brand/bears` in the same poses, each with its prop: the bear on a bicycle, the bear taking a photo, and so on.
- **The book covers' bears** each show what their section is about: FAR writes in a ledger, AUD looks through a magnifying glass, REG holds a gavel, BAR points at a rising bar chart, ISC works at a laptop beside a padlock, and TCP holds a calculator beside a stack of forms. The same six are on the blueprint guide.
- **The practice pages' bears** are the same six bears at work: FAR hugs a lemon pencil as tall as it is, AUD presses a red rubber stamp on a sheet of paper, REG carries three law books, BAR fits the last slice into a pie chart, ISC holds a blue shield with a white check, and TCP drops a coin into a cyan piggy bank.
- **The flashcards' bears** each hold up thick picture cards: FAR a blue one with a stack of coins, AUD a green one with a magnifying glass, REG a red one with a balance scale, over its head, BAR a lemon one with three bars, ISC a fan of three with a key in front, and TCP a green one with a piggy bank and a plain cyan one. On the index they look out from behind the cards, so keep the cards in the top three quarters of the picture. In the home page's beam diagram they stand around the logo bear, which rides its broomstick in a witch's hat. Each image is padded to a square, so the beams' anchors stay at the edges of its box.
- **The pricing table's bears** are one brown bear twice, so that each column shows what it includes: the guest reads a blue book, and the member has the same book in its lap, plus the witch's hat and the crystal ball of Ask AI's art.
- **The sign-in globe's bears** are stickers after Dataslope's, nineteen bears with what a candidate studies with or wins: a textbook, a calculator, a bar chart on an easel, a pie chart, coins, a piggy bank, a light bulb, a graduation cap and diploma, a star, an hourglass, a laptop, a clipboard, a flag on a hill, a coffee mug, a balance scale, a stack of books, a desk globe, a rocket, and a trophy. About half stand on a small isometric tile of grass and soil with a pine tree or a rock at its corner, as Dataslope's marmots do.
- **The About page's bears** put together a giant book with a blue cover, since the book is still being written: a brown bear on a lemon stepladder smooths down a page, a giant panda sits with a green pencil, and a polar bear brings a loose page.
- **The blueprint guide's bears** plan together around a low table with a blue drawing on it: a brown bear with a green pencil, a polar bear with a green set square, and a panda on a lemon stool with a rolled-up plan.
- **The videos' pictures** (`videos/<section>/<video>/*.webp`) are scenes and things in the same style, with or without bears, in the videos' own few colors: green `#2fbf6e`, white, light gray, and charcoal, and natural brown for wood, cardboard, bread, and leather. Things stand on a small tile, green over brown, or on nothing. They are up to 960px along the longer side, since a video is 1920 wide. `videos/tools/pictures.py` holds the prompt that keeps them alike.
- **Ask AI's art.** The empty panel's polar bear gazes into a crystal ball in the palette's blue, on a gray stand. Beside it in `static/img/ask-ai`, the witch's hat before "Ask AI about Practice Question 3" is the logo bear's hat alone, in the same 3D style but in neutral grays, with no black, white, or color, so it reads on a question's green and red rows in both color modes.
- **Files.** A transparent background with no glow or ground shadow, trimmed to the art, at twice the largest size shown, saved as WebP with alpha. The hero's are 180px tall and shown 1.25em tall, 90px at most; the sections' are 160px squares (FAR, AUD, and REG) or 224px squares (BAR, ISC, and TCP) shown at 60 to 112px, and its logo bear a 180px square shown at 88px; the practice and flashcards sets are 224px squares, with the bear standing at the bottom, shown at 112px or less; the navbar's logo bear is 96px tall and shown at 40px; the globe's bears fit a 176px square and show in an 88px one; the About page's and the blueprint guide's pictures are 960px wide and shown at 448px or less; Ask AI's polar bear is 256px tall and shown at 128px, and its hat 64px wide and shown about 16px wide at the default text size.

## Typefaces

| Typeface | Used for |
|---|---|
| [Inter](https://rsms.me/inter/) | Headings and interface text on the website |
| [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4) | Chapter body text on the website, plus breadcrumbs and search excerpts |
| [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) | Monospace text (inline code, SQL queries, logs, and code blocks) in chapters, flashcards, Ask AI, drawings, and the book's look of practice |
| [Archivo](https://fonts.google.com/specimen/Archivo) | The wordmark, at the normal width, and in Archivo Expanded, the six exam sections' codes (FAR, AUD, REG, BAR, ISC, and TCP), wherever they stand on their own. Nothing else |
| [Roboto](https://fonts.google.com/specimen/Roboto), Roboto Condensed, and [Carlito](https://fonts.google.com/specimen/Carlito) | The exam view of practice sets and sessions only: the calculator, the spreadsheet and its cells, and the controls of the CPA exam's look (which keeps Courier New for code and Consolas for spreadsheet formulas) |

Headings and bold text use weight 600 and the wordmark 500; the website avoids weights above 600 unless strictly necessary. Labels use sentence case with normal letter spacing, not all capitals. The exam view in the CPA exam's look follows that screen instead. All of the typefaces are open source (SIL Open Font License). The full rules for type on the website are in the Typefaces, Font weight, and Letter spacing rules in AGENTS.md.
