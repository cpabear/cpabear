# Logo Candidates

Two bear logo candidates for CPA Bear, meant to work across every CPA Bear page, not just the book. They are the two kept from a round of thirty, numbered as in that round. They were generated with OpenAI's GPT Image 2.6 Images API as PNG files with transparent backgrounds. Each prompt asks for the same subject, a bear and nothing else, in a different logo style. No existing logo or image from this repository was used as a reference, and every prompt rules out text, books, props, and backgrounds.

Open [contact-sheet.png](contact-sheet.png) to compare them side by side. The checkerboard behind each mark shows the transparent background.

A second round of twenty circular marks, made for favicons, app icons, and avatars, is in [circular/](circular/README.md), with previews at 64, 32, and 16 px.

## How They Were Made

- **Endpoint:** `POST /v1/images/generations` with `output_format: "png"`, `background: "transparent"`, `quality: "low"`, and `size: "1024x1024"`.
- **Models:** GPT Image 2.6 comes in two variants, `gpt-image-2.6-flare` (built for fast iteration) and `gpt-image-2.6-sunburst` (built for detailed work). Odd-numbered candidates used Flare and even-numbered ones used Sunburst, so #2 comes from Sunburst and #5 from Flare.
- **File size:** the API's PNGs were compressed with pngquant at quality 85 to 99, which keeps the alpha channel and is visually lossless. Regenerate a candidate at a higher `quality` before using it as the final logo.
- **Regenerating:** `OPENAI_API_KEY=... python3 generate.py OUTPUT_DIR [2,5]` regenerates both candidates, or only the numbered one. Results vary from run to run.

An earlier round asked for SVG output. In that mode the image model draws a reference image and a text model (`svg.model`) traces it into vector markup, and the traced files lost most of the detail, so that round was discarded.

Every prompt ends with the same constraints:

> The subject is a bear only: no books, no props, and no other objects. Logo mark only: no text, no letters, no numbers, no words, no initials, no watermark. Transparent background: no background color and no backdrop square, circle, or frame behind the mark. Centered with even padding, clean shapes that read well at small sizes.

## Candidates

| # | File | Model | Prompt |
|---:|---|---|---|
| 2 | [logo-02-monoline.png](logo-02-monoline.png) | sunburst | Minimal monoline logo: one continuous line of even weight drawing a bear walking in profile, rounded line caps, charcoal gray stroke only, no fills. |
| 5 | [logo-05-swiss-silhouette.png](logo-05-swiss-silhouette.png) | flare | Swiss minimalist logo: solid black silhouette of a bear standing on all fours in side profile, smooth simplified curves, perfectly balanced proportions. |

`manifest.json` records each request's full prompt, model, and token usage.
