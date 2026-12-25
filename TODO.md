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

## Finish the mobile app for a first release

`apps/mobile` has the textbook, practice questions, and flashcards, and is in neither store. "What it does not do yet" and "Before the first release" in [its README](apps/mobile/README.md) list what is left, in an order that works: the license and the price first, since they decide the rest; then the store accounts, updates over the air, and the privacy policy. Saved progress and sign-in come after that, and need changes to the Worker too.
