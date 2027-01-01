# CPA Bear for Android and iOS

The textbook, practice questions, and flashcards of [cpabear.com](https://cpabear.com) as a phone app, in React Native with [Expo](https://expo.dev). It is in development and not in either store.

**License.** No license has been chosen for this folder yet. Until one is, the MIT License at the root of the repository does not cover it, and all rights are reserved.

## Run it

From the repository root, after `npm ci`:

```bash
npm run mobile
```

- **On your phone:** install Expo Go from the App Store or Google Play, and scan the code in the terminal. The phone and the computer need the same network. Add `-- --tunnel` when they cannot reach each other.
- **In a simulator or an emulator:** press `i` (needs a Mac with Xcode) or `a` (needs Android Studio).
- **In a browser:** press `w`. This is only for working on the app: chapters show in a frame, and their links do not open the app's screens.

The app downloads its content from cpabear.com, once the site has been deployed with `/app-content/`. To read another build of the site, such as a preview, or `npm run build && npx wrangler dev` on your computer, name it:

```bash
EXPO_PUBLIC_SITE_URL=http://192.168.1.20:8787 npm run mobile
```

`npm run typecheck` and `npm test` cover the app with the rest of the repository. `npm run bundle -w @cpabear/mobile` bundles it for both phones, as a release would.

## How it fits together

| Path | Contents |
|---|---|
| `app.json` | The app's name, icons, splash screen, and IDs. Expo makes the `ios/` and `android/` projects from it, so they are not in the repository |
| `src/app/` | The screens, one file each (Expo Router). Their paths are the site's |
| `src/components/` | What the screens are made of. `rich/` draws the text of cards and questions |
| `src/content/` | Downloads the cards and questions, and keeps them on the phone |
| `src/places.ts` | Which screen an address on the site opens, and new sessions |
| `src/settings.ts` | What the reader chose, kept on the phone |
| `src/theme.ts` | The palette and the typefaces, from DESIGN.md |
| `assets/` | Icons, bears, and the two small fonts |

What the app shares with the site (addresses, sessions, shuffling, and the shapes of the content) is in `packages/core`. "Mobile app" in [AGENTS.md](../../AGENTS.md) says how the content gets here and what to keep to.

## What it does not do yet

- **Chapters need a connection.** They are the site's own pages, in a web view.
- **No simulations.** Practice has the multiple-choice questions alone.
- **No drawings in explanations.** The site draws a chart or a diagram under many of them. The app shows the words alone (see `TODO.md` at the root).
- **No accounts, Ask AI, or history,** and a session is gone when the app closes.
- **Links to cpabear.com do not open the app.** That needs the app's signing keys (universal links and app links).

## Before the first release

1. Settle this folder's license, and whether the app is paid.
2. Try it on an iPhone and an Android phone. It has never run on iOS, and has run on Android only in an emulator whose web view could not show any page, so open a few chapters on each: one with diagrams, one with a statement, a link to a heading of another chapter, and light and dark mode.
3. Check the ID in `app.json`, `com.cpabear.app`. It can never change once the app is in a store.
4. Make an Expo account and run `npx eas-cli init` here, then `eas build` for each phone. Apple's developer program is $99 a year, and Google Play's fee is $25 once.
5. Add `expo-updates` (`npx eas-cli update:configure`), so that a fix in the JavaScript reaches phones without a store review.
6. Say in the privacy policy what the app does with readers' data, and fill in both stores' privacy forms to match. Today it collects nothing itself: its settings stay on the phone, and it downloads pages and files from cpabear.com.
