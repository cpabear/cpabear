# Build the CPA Bear phone apps with Expo, and keep desktop on the web

Updated December 22, 2026. The first version of this report recommended Tauri 2 for five platforms. Two decisions since then changed the answer: the apps are now for iOS and Android only, with the website serving desktop readers, and the flashcards should have native animations. The research behind the first version, including desktop, is still in [research_notes](../research_notes/CPA%20Bear%20app%20framework%20choice/).

## Recommendation

**Use React Native with Expo for iOS and Android.** Draw flashcards and question drills as native views, and show chapters and simulations in a webview inside the app, using the site's own components. Desktop readers use cpabear.com.

- **Expo** gives native gestures and animations, runs the site's React components in a webview where that is the better choice, has an official better-auth plugin, and keeps everything in TypeScript.
- **Flutter** is the runner-up. Dropping desktop removes its biggest gap, since its official webview covers iOS and Android ([webview_flutter](https://pub.dev/packages/webview_flutter)). It animates just as well, but the scheduler, the journal entry parser, and the Ask AI client would be rewritten in Dart, and its better-auth clients are community packages ([better_auth_client](https://pub.dev/packages/better_auth_client)).
- **Tauri 2** no longer fits. Its advantage was reaching desktop and phones from one codebase, and it draws everything in a webview, so it cannot give native cards.

## What is native and what is web

| Screen | How it is drawn | Why |
|---|---|---|
| Flashcards | Native | Swipes, flips, springs, and haptics |
| Question drills | Native | Short text, long lists, same gestures |
| Navigation, progress, settings, sign-in, reminders | Native | Expected to feel like the phone |
| Chapters | Web, one webview per chapter | 914 journal entries, about 2,900 tables, 463 display formulas, and 67 diagrams already render correctly |
| Simulations | Web | Wide exhibits and tables; build them once for the site and reuse them |

The web screens use Expo's DOM components, which run React DOM code and CSS in a webview ([Expo DOM components](https://docs.expo.dev/guides/dom-components/)).

**Native questions are realistic.** A count of all 9,019 multiple-choice questions in `docs/` and `practice/` shows what a native renderer has to handle:

| Formatting in the question | Questions | Share |
|---|---:|---:|
| Text, bold, and links only | 7,473 | 82.9% |
| Has a table | 1,259 | 14.0% |
| Has a journal entry | 304 | 3.4% |
| Has math | 18 | 0.2% |

(Some questions have more than one, so the shares add up to more than 100%.) Software Mansion's Enriched Markdown draws text, tables, and math natively, with tables turned on by `flavor="github"` ([text docs](https://github.com/software-mansion/enriched-markdown/blob/main/docs-md/TEXT.md), [math docs](https://docs.swmansion.com/enriched-markdown/rich-text-formatting/latex-math/)). That covers all but the 304 questions with journal entries. Its docs describe no custom renderer for code fences, so the app would split the text at each `journal` fence and draw the entry with its own native component. That component is also needed for flashcards, which may hold journal entries. Flashcards may hold `statement` fences too; those can fall back to a webview until they are common enough to justify a native version.

## Try the web flashcards first

The website already has a flashcards prototype, at [cpabear.com/flashcards/far/assets/inventory](https://cpabear.com/flashcards/far/assets/inventory). It has a 3D flip and touch swipes, right for Good and left for Again. Open it on a phone before building anything: it is the best available test of how much native animation is worth.

What to look for is the swipe rather than the flip. The flip is a CSS transition. The swipe updates React state on every finger movement ([DeckPage.tsx](../src/components/Flashcards/DeckPage.tsx)), so it can stutter when the page is busy, and a released card always leaves in the same fraction of a second, however hard it was thrown. In React Native, Reanimated and Gesture Handler run that work on the UI thread, with springs, throw velocity, and haptics. If the web version already feels good enough, the case for a native app rests on offline use, reminders, and being in the stores.

## What the repository already has

| Needed by the app | Status |
|---|---|
| Stable IDs | Done: page uids, heading IDs, question IDs, and flashcard keys (`far-inventory/fob-destination`) |
| Question text as static JSON | Done: `/ask-ai-context/questions/<shard>.json` has each stem, choices, notes, explanation, and hash. The web flashcards read it already |
| Scheduling | Mostly done: `schedule()`, `preview()`, and `isDue()` in [schedule.ts](../src/components/Flashcards/schedule.ts) are plain TypeScript. Only loading and saving use the browser |
| Key idea cards as static JSON | Missing: [flashcards.ts](../plugins/flashcards.ts) puts them in the page's props. Every FAR chapter has a deck; the other sections have none yet |
| Chapters as static HTML | Missing |
| A manifest of file hashes | Missing. `refs.json` has source hashes but is 3.6 MB, too large to check on every launch |
| Saved attempts and card progress on the server | Missing: flashcard progress is only in `localStorage`, and answers in chapters are not saved. Reading history is saved, but only 60 days and 1,000 entries |
| Simulations | Three samples for the home page, without IDs |

## How content reaches the apps

The apps get content from this repository through the build, never from GitHub directly.

1. Every push to `main` already builds and deploys the site. A `postBuild` step beside [book-refs.ts](../plugins/book-refs.ts) adds the missing files: chapter HTML, key idea cards as JSON, and a small manifest with a hash for each file.
2. Each app release includes a copy of the content, so it works offline from the first launch.
3. The app checks the manifest, downloads only the files that changed, verifies their hashes, and switches to the new set in one step. The old set stays until the switch succeeds.
4. The manifest carries a format number, so an old app can decline content it cannot draw and ask for an app update.

Content updates need no store review, because they are data. Apple bars downloading code that "introduces or changes features or functionality" ([guideline 2.5.2](https://developer.apple.com/app-store/review/guidelines/)), so keep JavaScript, including compiled MDX, out of the bundle. Fixes to the app's own JavaScript can go through EAS Update within the same rule; native changes need a store release.

Download the content as files and pass it into the chapter webview from the native side. Expo's docs say public assets of DOM components are not supported in its update service, and requests from the native side avoid cross-origin rules.

## Progress has to sync, because readers will use both

With desktop on the web and phones on the app, one reader studies in two places. Shared progress is now a requirement, and it is the main server work.

- **Record events, not just the current state.** Save each review and each answer as a row: a unique ID made on the device, the card key or question ID, the grade or choice, the question's hash, and the time. The prototype keeps only each card's latest state, which cannot be merged between two devices or replayed under a different scheduler.
- **Work out due dates from the events.** Both clients run the same `schedule()` over the same rows and agree. This also leaves room to move from SM-2 to FSRS later ([ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs)).
- **Store the choice by its text hash or a correct flag,** not its position, since choices can be reordered.
- **Do it on the website first.** The endpoint can follow [history.ts](../worker/history.ts), and the web flashcards can use it before an app exists.

There is a second reason to do this soon. Safari deletes a site's `localStorage` after 7 days without interaction with the site; sites saved to the Home Screen are exempt ([WebKit tracking prevention](https://webkit.org/tracking-prevention/)). A Safari reader who takes more than a week off can lose their flashcard progress today.

## Sign-in

- better-auth's Expo plugin supports email and password, and Google and GitHub through the system browser, returning by deep link. It keeps the session in the phone's secure storage ([better-auth Expo integration](https://www.better-auth.com/docs/integrations/expo)).
- The Worker needs `expo()` in its plugins, the app's scheme in `trustedOrigins`, and a way past `fromOwnSite` in [http.ts](../worker/http.ts), which refuses any request without the site's `Origin`.
- An iOS app that offers Google or GitHub sign-in must also offer Sign in with Apple or an equivalent (guideline 4.8), and must let readers delete their account in the app (guideline 5.1.1). Account deletion already exists on the server.

## Risks

- **Apple's "simply a book" rule** (guideline 4.2). A textbook in a webview could be rejected. Native flashcards, drills, offline use, and progress are what set the app apart, so the first release should lead with them.
- **Long chapters in a webview.** Not measured. The largest chapter file is 160 KB of source with 55 questions; test it on an older iPhone and a mid-range Android phone.
- **Enriched Markdown is young.** Version 1.2.0 lists support for React Native 0.83 to 0.88, which matches Expo SDK 58 (0.88) but not yet SDK 59 (0.89). How it handles the book's escaped dollar signs (`\$`) beside math is untested.
- **Two versions of the cards and questions.** The website and the app will each draw them. Keep the scheduler, parsers, and data shapes in shared TypeScript, so only the drawing is written twice.
- **Upgrades.** Expo ships about three SDK versions a year.

## Order of work

1. Try the web flashcards on a phone.
2. Add saved reviews and answers to the Worker, and use them on the website.
3. Add the chapter HTML, card JSON, and manifest to the build.
4. Prototype in Expo: the Inventory deck as native cards, and the largest chapter in a webview.
5. If both feel right, add sign-in, sync, drills, and reminders, then submit to the stores.

Steps 2 and 3 are useful whether or not the app goes ahead.
