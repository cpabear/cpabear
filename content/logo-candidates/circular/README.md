# Circular Logo Candidates

Twenty circular bear marks for CPA Bear, made to hold up at small sizes such as favicons, app icons, and social avatars. In each one the circle is the outer shape of the mark, and everything outside the circle is transparent. They were generated the same way as the candidates in the parent folder: OpenAI's GPT Image 2.6 Images API, PNG output, transparent background, low quality, no text, and no existing logo or image from this repository as a reference.

Open [contact-sheet.png](contact-sheet.png) to compare them. Each card shows the mark cropped to its edges on a checkerboard (the transparent area), then the same mark at 64, 32, and 16 px on white and on dark gray, which is roughly how it would look as a favicon in a light or dark browser tab.

## How They Were Made

- **Endpoint:** `POST /v1/images/generations` with `output_format: "png"`, `background: "transparent"`, `quality: "low"`, and `size: "1024x1024"`.
- **Models:** odd-numbered candidates used `gpt-image-2.6-flare` and even-numbered ones used `gpt-image-2.6-sunburst`, as in the earlier round.
- **File size:** the API's PNGs were compressed with pngquant at quality 85 to 99, which keeps the alpha channel. Regenerate a candidate at a higher `quality` before using it as the final logo, and draw the final favicon sizes by hand or from a vector redraw, since a downscaled 1024 px image loses its edges at 16 px.
- **Regenerating:** `OPENAI_API_KEY=... python3 generate.py OUTPUT_DIR [1,4,...]` regenerates all twenty, or only the numbered ones. Results vary from run to run.

Every prompt ends with the same constraints:

> The circle is the outer shape of the whole mark: everything sits inside or on one circle, and the area outside the circle is fully transparent. The subject is a bear only: no books, no props, no scenery, and no other objects. Logo mark only: no text, no letters, no numbers, no words, no initials, no watermark. Flat bold shapes, at most two colors, no gradients, no fine detail, no thin lines, no texture. It must stay recognizable as a bear at 16 to 32 pixels, like a favicon or app icon. The circle fills the canvas with a small even margin.

## Candidates

| # | File | Model | Prompt |
|---:|---|---|---|
| 1 | [circle-01-knockout-disc.png](circle-01-knockout-disc.png) | flare | Circular logo: a solid charcoal disc with the silhouette of a bear walking in side profile cut out of it as negative space, so the bear shows through as transparent. |
| 2 | [circle-02-ring-walking-bear.png](circle-02-ring-walking-bear.png) | sunburst | Circular logo: a thick charcoal ring with a solid charcoal silhouette of a bear walking in side profile inside it, the bear's feet resting on the inner edge of the ring. |
| 3 | [circle-03-monoline-ring.png](circle-03-monoline-ring.png) | flare | Circular monoline logo: one even, heavy stroke weight throughout, charcoal on transparent, a simple bear walking in profile drawn with rounded line caps inside a circle drawn with the same stroke. |
| 4 | [circle-04-head-in-circle.png](circle-04-head-in-circle.png) | sunburst | Circular logo: a front-facing bear head whose round face fills the circle, the two round ears breaking just past the top of the circle, solid dark brown with small cream eyes and a cream muzzle. |
| 5 | [circle-05-rising-bear.png](circle-05-rising-bear.png) | flare | Circular logo: a solid navy disc with the head and shoulders of a bear in profile rising from the bottom edge, the bear in cream, as if the bear is coming over a hill. |
| 6 | [circle-06-curled-sleeper.png](circle-06-curled-sleeper.png) | sunburst | Circular logo: a bear curled up asleep so its body forms the circle itself, nose tucked against its back paw, solid warm brown silhouette with a few bold cream negative-space lines for the ear and eye. |
| 7 | [circle-07-navy-cream-profile.png](circle-07-navy-cream-profile.png) | flare | Circular badge logo: a navy disc with a cream bear head in side profile facing right, simple bold shapes, the ear, eye, and snout defined by clean silhouette edges. |
| 8 | [circle-08-geometric-circles.png](circle-08-geometric-circles.png) | sunburst | Circular geometric logo: a front-facing bear head built only from circles, a large circle for the face, two smaller circles for the ears, and a circle for the snout, solid black with one accent color, perfectly symmetric. |
| 9 | [circle-09-ring-path.png](circle-09-ring-path.png) | flare | Circular logo: a thick forest green ring with a small solid forest green bear walking along the inside of the bottom of the ring, as if the ring were a path, lots of open space above it. |
| 10 | [circle-10-two-color-badge.png](circle-10-two-color-badge.png) | sunburst | Circular two-color badge logo: a honey amber disc with a dark brown bear standing on all fours in side profile, centered, with a thin gap of transparency between a dark brown outer ring and the disc. |
| 11 | [circle-11-minimal-face.png](circle-11-minimal-face.png) | flare | Circular minimal logo: a solid dark brown disc showing only a bear's face: two round ears on top of the disc, two small round eyes, and an oval nose, in cream, nothing else. |
| 12 | [circle-12-seal-standing.png](circle-12-seal-standing.png) | sunburst | Circular seal logo: a solid black disc with a white bear standing upright on its hind legs in side profile, bold and heraldic but simple, no ornaments and no lettering band. |
| 13 | [circle-13-diagonal-split.png](circle-13-diagonal-split.png) | flare | Circular duotone logo: a disc split diagonally into navy and teal halves, with a bear head in profile whose silhouette crosses the split, the bear's color inverting across the line. |
| 14 | [circle-14-breakout-ring.png](circle-14-breakout-ring.png) | sunburst | Circular logo: an open charcoal ring with a gap at the top right, where the head of a bear in profile pushes out past the ring, the rest of the bear's body inside the ring. |
| 15 | [circle-15-concentric-head.png](circle-15-concentric-head.png) | flare | Circular logo: concentric circular bands of charcoal and transparency forming a front-facing bear head, the outermost band also forming two round ears, bold and simple like a target. |
| 16 | [circle-16-sticker-face.png](circle-16-sticker-face.png) | sunburst | Circular sticker logo: a friendly round bear face with a thick dark outline, light honey fill, small dark eyes, and a dark nose, the face itself being the circle with ears on top. |
| 17 | [circle-17-standing-front.png](circle-17-standing-front.png) | flare | Circular logo: a solid forest green disc with a cream bear standing upright facing the viewer, arms relaxed, a simple symmetric silhouette. |
| 18 | [circle-18-swiss-silhouette-disc.png](circle-18-swiss-silhouette-disc.png) | sunburst | Circular Swiss minimalist logo: a solid black silhouette of a bear standing on all fours in side profile, smooth simplified curves, placed inside a bold black ring with even space around it. |
| 19 | [circle-19-amber-profile.png](circle-19-amber-profile.png) | flare | Circular logo: a solid honey amber disc with the dark brown silhouette of a bear's head in profile whose neck forms a bold curve along the lower edge, minimal and warm. |
| 20 | [circle-20-monoline-head.png](circle-20-monoline-head.png) | sunburst | Circular monoline logo: a heavy, even stroke in charcoal drawing a front-facing bear head inside a circle of the same stroke weight, the ears sharing the circle's line, rounded caps, no fills. |

## What the Small Previews Show

- **Clearest at 16 px:** the front-facing faces (#4, #8, #11, #16) and the solid silhouettes on a contrasting disc (#1, #10, #18) still read as a bear in a browser tab. A round head with two ears is the easiest shape to recognize at that size.
- **Dark marks on dark backgrounds:** the charcoal and black marks (#1, #2, #3, #9, #14, #15, #18, #20) nearly disappear on a dark tab or dark mode page. Any of them would need a light version, or a light disc behind it, for dark backgrounds.
- **Too busy at small sizes:** the curled sleeper (#6), the diagonal split (#13), and the monoline drawings (#3, #20) turn into texture at 16 px. They work as larger badges.
- **Defect:** #17 has a stray light smudge at the upper left of the disc. Regenerate it before considering it.

`manifest.json` records each request's full prompt, model, and token usage.
