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

## Make the video series longer

The series is about 76 hours of lessons, and the project's owner wants more: 27 to 30 hours for each of FAR and AUD, and 22 to 25 for REG, with the new time given to what the exam weighs most. The plan is written, and its first step, 20 lessons in AUD, is done.

- **[The plan](reports/CPA%20Bear%20video%20plan.md)** says how long each section would be, how the time is shared, what not to add, and the order to work in.
- **[The video list](research_notes/CPA%20Bear%20video%20plan/video_list.md)** has all 246 lessons to add: a working title, the contents, the parts of the book each rests on, the video it goes on from, and a Yes beside the 61 to make first. The lessons that are written have their number after the title.

Left from the first 20 lessons, on December 29, 2026:

- **AUD 6.14 and 6.15** (the risk and control matrix) still need their second read, and 6.15 needs the fixes that `videos/tools/check.py` names. Then `risk-and-control-matrices.md` needs questions and flashcards for whatever the two videos added to it.
- **40 pictures** for AUD 2.8, 6.10, 6.11, 8.10, 8.12, 12.8, 15.2, and 15.4 were sent to OpenAI and have not come back. Each video's `pictures.json` describes them. If they are lost, send them again (`videos/tools/pictures.py send`), pick them, and look at the slides that show them, since the places of the names over people's heads are guesses until then.

Then, for the next step:

1. **Ask the owner before the next step.** The plan recommends the first 22 lessons in FAR and 19 in REG, then BAR, TCP, and ISC again in the longer format, and then the other 185.
2. **Write the textbook's part first.** The owner wants the textbook to be the more complete of the two, so what a new lesson teaches or shows goes into its chapter too, with its questions and flashcards (see The textbook and the videos in `AGENTS.md`).
3. **Write the scripts** as `videos/WRITING.md` says, in the format that FAR, AUD, and REG have, with a second reader for each. A new lesson needs a place in its section's `list.json`, a row in its `plan.md`, and a folder. Where it goes between two videos, the ones after it in the chapter take new numbers, as AUD 1.4 did when the two videos on assertions came in.
4. **Mark each lesson that is done** by putting its number after its title in the video list, such as "Cash receipts (AUD 4.7)", so that the next person sees where to go on.
5. **Do not record any voice** until the owner says so. `videos/PROGRESS.md` has what waits for a voice already, what it costs, and how to do it.
