# To do

Work put off on purpose, for people and coding agents to pick up. Each item says enough to start from nothing. Take an item out in the pull request that finishes it.

## Load the small Archivo font

The site loads all of Archivo (every width and weight, upright and italic) so that it could be tried on other text in the browser's tools. That is about 90 KB for every reader. Only two things use the font, the wordmark (`CPABEAR`) and the exam sections' codes, and they need 8 KB.

1. In `docusaurus.config.ts`, under `stylesheets`, replace the Archivo link with this one, and shorten the comment above it:

   ```
   https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100,500;125,400..600&display=swap&text=%20ABCDEFGIPRSTU
   ```

   Keep the `%20`: without a space in the font, browsers take the line height from the fallback font, and the text sits 1px lower.
2. In `AGENTS.md`, under Section codes, take out "once the trial of the whole font ends (see `TODO.md`)", and take the link to `TODO.md` out of Development Status if this was the last item.
3. Run `npm run build`, and look at the navbar, the footer, `/sign-in`, `/textbook`, and a chapter that names a section code. Nothing should look different. On December 25, 2026, the wordmark at four sizes and the codes at four weights came out pixel for pixel the same with either link.

If Archivo is used for anything else by then, add its letters, widths, and weights to the link first.

## Turn on Sign in with Apple

The code is in place (`worker/apple.ts`), but the Apple button shows only once production has its four secrets. Setting them needs an Apple Developer Program membership ($99 a year).

1. In [Certificates, Identifiers & Profiles](https://developer.apple.com/account/resources/identifiers/list), register an App ID with Sign in with Apple on, the one the iOS app will use (such as `com.cpabear.app`). Then register a Services ID (such as `com.cpabear.web`), turn on Sign in with Apple for it, and configure it with that App ID as the primary one, the domain `cpabear.com`, and the return URL `https://cpabear.com/api/auth/callback/apple`. Under Keys, make a key with Sign in with Apple for the same App ID and download its `.p8` file, which Apple offers only once.
2. Under Services, Sign in with Apple for Email Communication, register `cpabear.com` and `cf-bounce.cpabear.com`, or emails to readers who hide their address will not arrive.
3. Set the secrets in production, and again with `npx wrangler preview base-config secret put` for previews: `npx wrangler secret put APPLE_CLIENT_ID` (the Services ID), `APPLE_TEAM_ID`, `APPLE_KEY_ID`, and `npx wrangler secret put APPLE_PRIVATE_KEY < AuthKey_XXXXXXXXXX.p8`. Set them in production first: a preview's Apple sign-in finishes there.
4. On cpabear.com, sign in with Apple twice (the second time, Apple sends no name), once with the email hidden, and connect and disconnect Apple on the account page. None of this can be tried on `localhost`.
5. Change "With Google, GitHub, or an email address" to "With Google, Apple, GitHub, or an email address" in `src/components/Home/Pricing.tsx` and `src/components/Home/Faq.tsx`, and add an entry to the changelog. The privacy policy already covers it.

## Finish the mobile app for a first release

`apps/mobile` has the textbook, practice questions, and flashcards, and is in neither store. "What it does not do yet" and "Before the first release" in [its README](apps/mobile/README.md) list what is left, in an order that works: the license and the price first, since they decide the rest; then the store accounts, updates over the air, and the privacy policy. Saved progress and sign-in come after that, and need changes to the Worker too.

## Show the drawings of explanations in the mobile app

On the site, many questions' explanations end with a drawing (see Drawings in explanations in `AGENTS.md`). The app shows the explanation without it, because it draws everything with native views and a drawing is HTML and SVG.

1. In `apps/web/scripts/write-app-content.ts`, put each drawing's HTML for a phone (`drawingOf` in `plugins/remark-drawings.ts` makes it) into the content, as a new kind of block in `packages/core/src/rich-text.ts`, with its title and its words for a screen reader. Once the app is in a store, a new kind of block needs a new number in `APP_CONTENT_DIR`.
2. In `apps/mobile/src/components/rich`, show the block in a web view of its own, as tall as its content, with the drawings' stylesheet and Inter, in the phone's color mode and text size.
3. Take out `withoutDrawings`, and the notes in `AGENTS.md` and `apps/mobile/README.md` that the app leaves the drawings out.

## Voice the videos

All 810 scripts are written and proofread, the 246 lessons that [the plan](reports/CPA%20Bear%20video%20plan.md) asked for among them ([the list](research_notes/CPA%20Bear%20video%20plan/video_list.md) has the number that each one got). Most have no voice yet, and the ones that were voiced first need some passages again.

1. **Do not record any voice** until the project's owner says so.
2. `videos/PROGRESS.md` lists what waits, which passages to record again, what it costs, which real cases to look up once more, and how to do it.
3. What the chapters have and the videos do not, such as learning curves, decision trees, and Monte Carlo simulation in BAR, could be new lessons. Ask the owner first. A new one is written as `videos/WRITING.md` says, with a second reader, a place in its section's `list.json`, and a row in its `plan.md`.
