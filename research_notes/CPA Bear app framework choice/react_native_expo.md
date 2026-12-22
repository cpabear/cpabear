# React Native and Expo for the CPA Bear app (state as of December 21, 2026)

> Update, December 22, 2026: these notes say Enriched Markdown's table support is unconfirmed. Its documentation confirms it: tables work with `flavor="github"`, with column alignment and horizontal scrolling ([TEXT.md](https://github.com/software-mansion/enriched-markdown/blob/main/docs-md/TEXT.md)). The docs describe no custom renderer for fenced code blocks. Version 1.2.0 lists support for React Native 0.83 to 0.88.

Scope: React Native (RN) with Expo as the framework for a CPA Bear Book study app on iOS, Android, Windows, macOS, and Linux, with the textbook, about 9,000 MCQs, simulations, and flashcards built as static files from the Docusaurus site, and progress tracked only by stable IDs. Research done December 21, 2026. Every claim is dated where the source gives a date. Claims older than 2025 are flagged as possibly stale.

## 1. Current versions, New Architecture, and major 2025 and 2026 changes

### Takeaway
As of December 21, 2026, React Native 0.89 (released December 9, 2026) is the newest stable release and Expo SDK 58 (October 15, 2026, on RN 0.88) is the newest stable Expo SDK, with SDK 59 (RN 0.89) in beta and due in early January 2027. The Legacy Architecture is gone (Expo dropped it in SDK 55, February 2026; RN removed its components in 0.84), Hermes V1 is the default engine, and React Native now belongs to the React Foundation under the Linux Foundation (launched February 24, 2026).

### Cited Findings
- React Native release table: 0.89.x released 2026-12-09 (Active), 0.88.x 2026-10-15 (Active), 0.87.x 2026-08-11 (End of Cycle), 0.86.x 2026-06-09, 0.85.x 2026-04-06, 0.84.x 2026-02-09, 0.83.x 2025-12-10 (all Unsupported). 0.90.x is scheduled for 2027-02-08. A new minor ships about every two months, and the latest three minor series get fixes. Caveat: the page footer says "Last updated on Jul 27, 2026" while listing later releases, so statuses could lag. ([React Native releases overview](https://reactnative.dev/releases/overview))
- RN 0.84 (blog post February 11, 2026): Hermes V1 became the default JS engine on iOS and Android; precompiled iOS binaries on by default; Node.js 22.11 or later required; React 19.2.3 synced; legacy architecture components removed. ([React Native 0.84 blog](https://reactnative.dev/blog/2026/02/11/react-native-0.84))
- Expo changelog: SDK 56 on May 21, 2026; SDK 57 on June 30, 2026; SDK 58 on October 15, 2026; SDK 59 beta on December 16, 2026. Also: Expo Go requires login to run projects (September 3, 2026); EAS Observe generally available (August 20, 2026). ([Expo changelog](https://expo.dev/changelog))
- Expo SDK 55 (February 25, 2026): React Native 0.83 and React 19.2; Legacy Architecture support dropped; Hermes v1 opt-in; Hermes bytecode diffing for EAS Update; packages now share the SDK major version (55.x); expo-av removed from Expo Go. ([Expo SDK 55 changelog](https://expo.dev/changelog/sdk-55); [Expo SDK 55 page](https://expo.dev/sdk/55))
- Expo SDK 56 (May 21, 2026): React Native 0.85 and React 19.2; minimums Xcode 26.4, iOS 16.4, macOS 13.4; DOM components default to `@expo/dom-webview` ("you no longer need the `react-native-webview` dependency"); `expo/fetch` became the default `globalThis.fetch`; Expo Router no longer depends on `react-navigation` (codemod provided); EAS Update Hermes bytecode diffing on by default, with diffed bundles averaging 58% smaller in the first 24 hours. Known regression: Hermes v1 with `react-native-reanimated` or `react-native-worklets` could cause high memory use, fixed by upgrading to SDK 57. ([Expo SDK 56 changelog](https://expo.dev/changelog/sdk-56))
- Expo SDK 57 (announced June 30, 2026): React Native 0.86, described as "the easiest upgrade yet" with "no breaking changes at all"; Expo exploring optional non-breaking upgrades between SDKs. ([React Native Weekly #35, July 7, 2026](https://rnw.kazutoyo.jp/en/posts/react-native-weekly-35/))
- Expo SDK 58 (October 15, 2026): upgrades RN from 0.86 to 0.88; "built for iOS 27" and requires the scene-based life cycle; Expo Router data loaders, server-side rendering, middleware, native tabs, and toolbars are stable; expo-sqlite gains `interruptSync()` and `configureWeb()` (custom wa-sqlite build with full-text search on web) and drops libSQL; expo-notifications shows foreground notifications by default (breaking); expo-updates adds `maxUpdatesToKeep`; "SDK 58 does not support macOS yet" (returns when react-native-macos reaches RN 0.86). ([Expo SDK 58 changelog](https://expo.dev/changelog/sdk-58))
- Expo SDK 59 beta (December 16, 2026): React Native 0.89.1; stable planned "in early January"; React Native Web 0.22 is ESM-only and "requires React 19"; Swift Package Manager is the default for new projects; Expo Modules 2.0 in public beta; `expo-ai` on-device language models out of alpha; OkHttp 5 on Android. ([Expo SDK 59 beta changelog](https://expo.dev/changelog/sdk-59-beta))
- Governance: the Linux Foundation announced intent to form the React Foundation on October 7, 2025, and launched it February 24, 2026. React, React Native, and JSX "are no longer owned by Meta"; founding Platinum members include Amazon, Callstack, Expo, Huawei, Meta, Microsoft, Software Mansion, and Vercel; Meta pledged a five-year partnership with over $3 million and engineering support. ([React blog, February 24, 2026](https://react.dev/blog/2026/02/24/the-react-foundation); [Meta engineering, October 7, 2025](https://engineering.fb.com/2025/10/07/open-source/introducing-the-react-foundation/)) The New Stack notes Meta still employs most of the core team and the administrative transfer was still in progress. ([The New Stack](https://thenewstack.io/react-foundation-open-source-governance/))
- Adoption (possibly stale, survey run December 2024 to January 2025, 3,501 responses): EAS Build used by 71% of respondents; about 60% use Expo (up from 40% in 2023); better debugging was the top request (54%). ([DevClass, March 4, 2025](https://devclass.com/2025/03/04/react-native-survey-shows-rocky-path-for-new-architecture/); [InfoQ, April 2025](https://www.infoq.com/news/2025/04/state-react-native-survey-2024))

### Inferences
- A project started in January 2027 would begin on Expo SDK 59 (RN 0.89, React 19.2.x), New Architecture only, Hermes V1. Expo ships three SDKs a year (February, May or June, October in 2026), so a solo maintainer should budget an upgrade roughly every four months; SDK 57 shows upgrades can be painless, SDK 56 (Router decoupled from react-navigation) shows they sometimes are not.
- The move to the React Foundation, with Expo, Microsoft, and Software Mansion as founding members, lowers the risk that the platform loses its steward; it does not by itself change desktop priorities.

### Gaps
- I did not find the official State of React Native 2025 report (run around December 2025 to January 2026); figures above are from the 2024 edition.
- The React version that SDK 58 and SDK 59 pin is not stated in their changelogs (SDK 56 says React 19.2).

## 2. Rendering the website's existing web content (Expo DOM components and alternatives)

### Takeaway
Expo DOM components (`'use dom'`) let existing React DOM code, including its CSS, run inside a native app through a WebView on iOS and Android (and as plain DOM on web), and Expo's own docs name "rich text and Markdown" as a fitting use. They are the most direct way to reuse the site's chapter rendering (KaTeX output, wide tables, journal and statement components), but each one is a separate WebView with an async, serialize-only bridge, no children, slower non-Hermes JS, and no documented desktop support. Native math rendering now exists (Software Mansion's Enriched Markdown with the RaTeX engine), which suits short MCQ and flashcard text better than whole chapters.

### Cited Findings
- How DOM components work: add `'use dom'` to a web component file and import it from native code; it renders in a WebView on native iOS and Android as a single-page app (no SSR or SSG), and web code runs as-is on web. Each DOM component is standalone and does not share data with other instances. The docs do not mention desktop. ([Expo DOM components guide](https://docs.expo.dev/guides/dom-components/))
- WebView engine: SDK 56 and later use `@expo/dom-webview` by default; SDK 55 and earlier require `react-native-webview`; opt out with `dom={{ useExpoDOMWebView: false }}`. ([Expo DOM components guide](https://docs.expo.dev/guides/dom-components/); [Expo SDK 56 changelog](https://expo.dev/changelog/sdk-56))
- Limits, quoted from the docs: props must be serializable ("`number`, `string`, `boolean`, `null`, `undefined`, `Array`, `Object`"); props cross an asynchronous bridge and each change re-renders the whole React tree; "you cannot pass `children` to DOM components"; functions can only be top-level async props ("native actions") with serializable arguments; native views cannot be placed inside a DOM component; global state is not shared across JS engines. ([Expo DOM components guide](https://docs.expo.dev/guides/dom-components/))
- Performance: "DOM components only support standard JavaScript, which is slower to parse and start up than optimized Hermes bytecode"; Expo recommends native views where possible and DOM components for migration, rich text and Markdown, WebGL, and auxiliary screens (settings, help, blog posts). ([Expo DOM components guide](https://docs.expo.dev/guides/dom-components/))
- Sizing and layout: the `dom` prop passes WebView props such as `scrollEnabled: false`; `matchContents: true` measures the content and resizes the native view; a `ResizeObserver` plus a native action can report size changes. ([Expo DOM components guide](https://docs.expo.dev/guides/dom-components/))
- Offline and updates: public assets are copied into the native binary so they work offline, but the docs say they "aren't supported in Expo Update". Release builds are served over `file://` and count as secure contexts. ([Expo DOM components guide](https://docs.expo.dev/guides/dom-components/))
- Routing inside DOM components: Expo Router `<Link />` and `useRouter` work; synchronous hooks (`usePathname`, `useLocalSearchParams`, `useSegments`) must be read natively and passed as props; plain `<a>` tags can strand the user inside the WebView; layout routes must stay native. ([Expo DOM components guide](https://docs.expo.dev/guides/dom-components/))
- react-native-webview: compatible with iOS, Android, Windows, and macOS; New Architecture only; needs RN 0.80+ and, for macOS, react-native-macos 0.81+; Windows and macOS parts are managed by Microsoft; community-maintained in maintainers' free time, with 44 open issues and 86 open PRs when fetched (December 2026). ([react-native-webview on GitHub](https://github.com/react-native-webview/react-native-webview))
- Native math: Software Mansion's Enriched Markdown (`EnrichedMarkdownText`) renders LaTeX natively with RaTeX, "a KaTeX-compatible math engine" bundled on iOS and Android; web uses KaTeX; inline `$...$` and block `$$...$$` (block needs `flavor="github"` on iOS and Android); block math "is silently dropped on macOS in the React Native package"; failures fall back to raw source. The page does not mention tables. ([Enriched Markdown LaTeX docs](https://docs.swmansion.com/enriched-markdown/rich-text-formatting/latex-math/))
- Older WebView math wrappers look stale: `react-native-katex` (WebView-based) last updated January 31, 2025. A WebView-based LaTeX renderer on npm itself recommends react-native-enriched-markdown for Markdown plus math and react-native-nitro-markdown for streaming LLM output. ([react-native-katex](https://github.com/3axap4eHko/react-native-katex); [@adheil_gupta/react-native-latex-renderer](https://www.npmjs.com/package/@adheil_gupta/react-native-latex-renderer))
- Real-app pattern: the open-source Happy app added KaTeX to Markdown on native by rendering one KaTeX WebView per math run, because an RN `<Text>` cannot contain a WebView. ([slopus/happy PR #1494](https://github.com/slopus/happy/pull/1494))
- From this repository: the site renders math with KaTeX through `remark-math` and `rehype-katex`, diagrams with `@docusaurus/theme-mermaid` (pinned to Mermaid 11), and journal entries and statements through custom React components fed by `journal` and `statement` code fences. ([AGENTS.md, Tech Stack and Content Authoring](/home/user/cpabear/AGENTS.md))

### Inferences
- Because `rehype-katex` produces finished HTML at build time, a build step can emit each chapter as static HTML (KaTeX already typeset, tables, journal and statement markup) plus the site's CSS. A chapter screen can then be a single DOM component (or a react-native-webview pointing at a local file) that injects that HTML. This keeps the content static, as the user wants, and avoids shipping the MDX pipeline to the device.
- Mermaid is the heavy case: it renders in the browser at runtime on the site, and inside a DOM component it would run as plain (non-Hermes) JS on every chapter open. Pre-rendering each diagram to SVG at build time (one light and one dark variant) is the safer path; it also makes the diagrams work in any renderer.
- Put a whole chapter in one DOM component rather than many small ones: each DOM component is its own WebView and JS context, so dozens per screen (one per table or formula) would be slow and memory-heavy. In-chapter MCQs can stay inside that DOM component, recording attempts through a top-level async native action such as `recordAttempt(questionId, choice)`, which fits the "track by ID" design.
- The standalone MCQ bank (about 9,000 questions) and flashcards are short items. Rendering them natively (RN `Text` plus Enriched Markdown with RaTeX for inline math, or pre-rendered KaTeX HTML in a single DOM component per screen) is a judgment call; native gives better list performance and gestures, DOM gives exact visual parity with the site. Enriched Markdown's table support is unconfirmed, so items with tables or journal entries would still need a web view or custom native components.
- DOM-component content cannot be updated through EAS Update if it lives in public assets, so content that changes often should be downloaded at runtime as a static content pack (see section 5) rather than baked into DOM public assets.

### Gaps
- No measured benchmarks found for a long chapter (thousands of words, dozens of KaTeX formulas, several Mermaid SVGs) in a DOM component on mid-range Android; this needs a prototype.
- No source found confirming whether DOM components work on react-native-windows or react-native-macos.
- Did not verify react-native-render-html's 2026 maintenance status or whether it renders KaTeX output correctly (KaTeX HTML relies on CSS that such renderers only partly support).

## 3. Desktop support (Windows, macOS, Linux) and covering five platforms from one codebase

### Takeaway
Desktop is React Native's weakest area for this app. Microsoft's react-native-windows (0.85, October 2026) and react-native-macos (0.83, December 2026) are both New Architecture but trail core RN 0.89 by four to six minor versions, Expo has no official Windows support and SDK 58 states it "does not support macOS yet", and there is no Linux target from Microsoft or Expo. Desktop through RN today means either a community bridge (expo-desktop, best-effort) or shipping the Expo web build inside a desktop shell such as Tauri or Electron.

### Cited Findings
- react-native-windows: latest stable 0.85.0 (released October 20, 2026), built on RN 0.85.3; "New Architecture only", legacy architecture removed; Windows App SDK 1.8; Visual Studio 2026 required (for 0.84 and 0.85) and projects move to .NET 10. Earlier: 0.82.0 (March 17), 0.83.0 (June 4), 0.84.0 (June 30). ([react-native-windows releases](https://github.com/microsoft/react-native-windows/releases))
- react-native-macos: 0.83.2 and 0.81.13 released December 11 (2026), with 0.81.13 still marked "Latest"; 0.83.0 (September 30) was "the first 0.83 release" and syncs with RN 0.83.10; 0.83.1 notes include Fabric backports and Fabric accessibility fixes. ([react-native-macos releases](https://github.com/microsoft/react-native-macos/releases))
- Core RN is at 0.89 (December 9, 2026). ([React Native releases overview](https://reactnative.dev/releases/overview))
- Expo SDK 58 (October 15, 2026): "SDK 58 does not support macOS yet"; support returns once react-native-macos is updated to at least RN 0.86. ([Expo SDK 58 changelog](https://expo.dev/changelog/sdk-58))
- Expo's additional-platform docs (modified October 1, 2026): beyond iOS and Android, "only macOS and tvOS platforms are supported", via react-native-macos; Windows and Linux are not mentioned; nothing is said about prebuild, EAS Build, or EAS Update for macOS. ([Expo additional platform support](https://docs.expo.dev/modules/additional-platform-support/)) Microsoft's react-native-macos docs call Expo module support on macOS experimental. ([react-native-macos: Install Expo modules](https://microsoft.github.io/react-native-macos/docs/guides/installing-expo-modules))
- An Expo maintainer (2025, possibly stale) said that "as long as react-native-macos doesn't catch up with upgrades, we can't invest all our resources in this." ([expo/expo discussion #22273](https://github.com/expo/expo/discussions/22273))
- Community route: `expo-desktop` (shirakaba) gives "Best-effort support for using Expo with desktop platforms" react-native-macos and react-native-windows, with prebuild and `run macos` / `run windows` commands; 358 stars when fetched; no releases listed on the repo page. ([shirakaba/expo-desktop](https://github.com/shirakaba/expo-desktop)) In July 2026 its author (Jamie Birch) reported inline native module support on macOS and "Expo Prebuild for macOS and Windows", with the project "in the testing phase". ([React Native Weekly #35, July 7, 2026](https://rnw.kazutoyo.jp/en/posts/react-native-weekly-35/)) A release tag named `expo-desktop-template-bare-minimum@54.81.1-beta.6` exists. ([expo-desktop release](https://github.com/shirakaba/expo-desktop/releases/tag/expo-desktop-template-bare-minimum%4054.81.1-beta.6))
- Expo is adding an `@expo/platforms` package that records platform identity, including which platforms are out-of-tree, and maps macOS and Windows to their RN host packages (open PR, date not confirmed). ([expo/expo PR #49418](https://github.com/expo/expo/pull/49418))
- Web route: Expo SDK 59 ships React Native Web 0.22 (ESM-only, React 19, Chrome/Edge 96+, Firefox 94+, Safari 15.1+), and Expo Router's web output (SSR, loaders) became stable in SDK 58. ([Expo SDK 59 beta](https://expo.dev/changelog/sdk-59-beta); [Expo SDK 58](https://expo.dev/changelog/sdk-58))
- A solo developer's Expo education app shares one codebase between the phone app and a web teacher dashboard through react-native-web (2026). ([Expo blog: Samio case study](https://expo.dev/blog/samio-learning-solo-developer-expo-case-study))

### Inferences
- The template tag `54.81.1` suggests expo-desktop's bare template targets Expo SDK 54 and RN 0.81, about a year behind Expo's current SDK; treat this as an inference from the tag name.
- One RN codebase reaching all five platforms natively is not realistic for a solo author in early 2027: Windows and macOS each pin an older RN than the phone apps, Expo's tooling (prebuild, EAS Build, EAS Update) is not documented for them, and Linux has no target. The practical five-platform plan with an RN core is: Expo for iOS and Android (and web), plus the Expo web build (react-native-web plus DOM components rendered as plain DOM) wrapped in Tauri 2 or Electron for Windows, macOS, and Linux. That makes the desktop app a web app in a shell, which is close to what Tauri alone would give.
- If desktop must use native RN, pinning the whole codebase to the oldest platform's RN version (react-native-macos 0.83 in December 2026) would cost the phone apps a year of RN and Expo updates; running two RN versions in a monorepo is possible but heavy for one person.

### Gaps
- No primary source found on any maintained React Native Linux target in 2026 (community GTK or Qt efforts); I did not research these.
- Could not confirm whether expo-desktop supports Expo Router, EAS Build, or EAS Update, or which Expo SDK its current beta targets.
- Microsoft Store and Mac App Store packaging for RNW and react-native-macos apps was not researched (see section 8).

## 4. Code sharing with the existing React web components

### Takeaway
Components that only need React DOM, CSS, and serializable props (the chapter body, KaTeX output, tables, `JournalEntry`, `FinancialStatement`, `AuditReport`) can run inside a DOM component with little change, once they are cut loose from Docusaurus. Anything that needs native feel or shared state (navigation, progress screens, flashcard swiping, the MCQ bank list, sign-in, purchases, notifications) should be native RN, and the site's Base UI, Magic UI, and Motion-based pieces do not carry over to native views.

### Cited Findings
- "React, TypeScript, CSS, and all other Metro features are enabled in DOM components." ([Expo DOM components guide](https://docs.expo.dev/guides/dom-components/))
- DOM components cannot take `children`, cannot contain native views, cannot share global state with the native side, and call native code only through top-level async functions. ([Expo DOM components guide](https://docs.expo.dev/guides/dom-components/))
- The site's components are React and TypeScript, with custom fences handled by a swizzled Docusaurus `CodeBlock`, MCQs parsed at build time by a remark plugin, and UI primitives from Base UI and Motion. ([AGENTS.md](/home/user/cpabear/AGENTS.md))
- Reanimated and Hermes v1 had a memory regression in SDK 56, fixed in SDK 57, which matters for gesture-heavy screens such as flashcards. ([Expo SDK 56 changelog](https://expo.dev/changelog/sdk-56))

### Inferences
- Reusable in a DOM component with small changes: `JournalEntry`, `FinancialStatement`, `AuditReport`, chapter tables and `tableLayout` logic, and the MCQ card's markup and styles, provided Docusaurus imports (`@docusaurus/*` hooks, theme context, `useColorMode`) are replaced by props passed from native (color mode, text scale). Simplest of all: render them to static HTML at build time, so the app only needs the CSS.
- Must be rewritten natively: navigation and the sidebar (Expo Router), the practice-bank list (virtualized native list over thousands of IDs), flashcards (Gesture Handler plus Reanimated), progress and review dashboards, settings, sign-in (better-auth Expo client), purchases, and notifications. The site's Base UI drawers and popovers have no RN equivalent and would be replaced by native sheets.
- The data model is shared: the same question IDs, page uids, `refs.json`, and per-question JSON the site already emits can drive both the site and the app.

### Gaps
- No source measured how much of a typical Docusaurus component tree runs unchanged in a DOM component; this is an inference from the documented limits.

## 5. Local storage by ID, offline content, large static bundles, and EAS Update rules

### Takeaway
Progress keyed by IDs fits expo-sqlite (Expo-native, with web support and FTS on web via a custom wa-sqlite build) or op-sqlite (faster, needs a development build), with MMKV for small settings. Static content of tens of MB can be bundled or downloaded with expo-file-system; EAS Update is for JS and assets of a compatible runtime, not for native changes, and Apple and Google allow OTA changes that do not change the app's purpose.

### Cited Findings
- expo-sqlite in SDK 58: adds `interruptSync()` and `configureWeb()` for a custom wa-sqlite build with full-text search on web; libSQL support removed (`syncLibSQL()` and `libSQLOptions` gone). ([Expo SDK 58 changelog](https://expo.dev/changelog/sdk-58)) SDK 56 moved blob columns to native `ArrayBuffer`. ([Expo SDK 56 changelog](https://expo.dev/changelog/sdk-56))
- op-sqlite cannot run in Expo Go and needs a development build; a PowerSync benchmark (last updated July 2024, possibly stale) found similar SQLite library performance on iOS and device-dependent results on Android. ([PowerSync: React Native local database options](https://www.powersync.com/blog/react-native-local-database-options); [PowerSync benchmarks repo](https://github.com/powersync-ja/react-native-database-benchmarks))
- MMKV is a fast, synchronous key-value store over JSI, not a database: no queries, indexes, or sync. ([DEV: Choosing the right storage solution](https://dev.to/cathylai/choosing-the-right-storage-solution-3log))
- A 2026 Expo education app keeps exercises working offline with react-native-mmkv for persistence and expo-file-system for assets. ([Expo blog: Samio case study](https://expo.dev/blog/samio-learning-solo-developer-expo-case-study))
- EAS Update uses runtime version policies so updates reach only builds with compatible native code; native code or dependency changes, permission changes, and SDK upgrades need a new build. ([Expo: EAS Update introduction](https://docs.expo.dev/eas/update/introduction/); [Expo: EAS Update FAQ](https://docs.expo.dev/eas-update/faq/)) Expo says store rules still apply to EAS Update users. ([Expo: EAS Update FAQ](https://docs.expo.dev/eas-update/faq/))
- Store rules (secondary sources): Apple's Developer Program License Agreement section 3.3.1(B) is commonly cited as allowing downloaded interpreted code that does not change the app's primary purpose or bypass security, and App Review Guideline 2.5.2 bars downloaded code that changes features or functionality. ([Bitrise: What app stores allow with OTA updates](https://bitrise.io/blog/post/what-app-stores-allow-with-ota-updates-apple-and-google-policy-explained); [Capgo: Apple remote code execution](https://capgo.app/blog/apple-remote-code-execution-capgo-live-updates/)) These are vendor sources, not Apple rulings.
- EAS Update efficiency: Hermes bytecode diffing on by default from SDK 56 (diffs averaged 58% smaller); `maxUpdatesToKeep` added to expo-updates in SDK 58; SDK 59 gives every expo-updates warning and error a stable code. ([SDK 56](https://expo.dev/changelog/sdk-56); [SDK 58](https://expo.dev/changelog/sdk-58); [SDK 59 beta](https://expo.dev/changelog/sdk-59-beta))
- DOM component public assets are not supported in Expo Update. ([Expo DOM components guide](https://docs.expo.dev/guides/dom-components/))

### Inferences
- Static content (chapter HTML, question JSON, simulation JSON) is data, not code, so downloading a versioned content pack from cpabear.com (for example a zip or a set of hashed JSON files per section, keyed by `refs.json` hashes) sits clearly inside store rules and needs no EAS Update. EAS Update would carry only app code fixes. This matches the user's "content stays static, track by IDs" design: SQLite tables such as `attempts(question_id, choice, correct, at)` and `progress(page_uid, section_id, read_at)` never store content.
- Bundling a baseline content pack in the binary (so the app works offline on first launch) and then downloading deltas is the usual pattern; tens of MB is acceptable for store binaries.
- Offline sync to the Worker can be a simple append-only attempts log uploaded by ID when online; no sync engine is needed for this data shape.

### Gaps
- Did not find EAS Update's current asset size limits or per-update quotas for large asset sets; did not verify current expo-file-system download and unzip APIs in SDK 58 or 59.
- No 2026 benchmark comparing expo-sqlite and op-sqlite.

## 6. Sign-in with better-auth and Ask AI streaming

### Takeaway
better-auth has an official Expo integration (`@better-auth/expo`) that covers email and password, social OAuth through the browser with a deep-link return, and cookies stored in SecureStore, so the existing Worker can serve the app with a server plugin and the app scheme added to `trustedOrigins`. Since SDK 56, `expo/fetch` is the global fetch on iOS and Android and supports streaming response bodies with `getReader()`, so the existing SSE endpoint can be read without a polyfill.

### Cited Findings
- `@better-auth/expo` is installed with `better-auth` on server and client; the client also needs `expo-secure-store` and `expo-network`; social sign-in may use `expo-linking`, `expo-web-browser`, and `expo-constants`. ([better-auth Expo integration](https://www.better-auth.com/docs/integrations/expo))
- Supported: email and password; `signIn.social` opens the provider in the browser and returns through a deep link (a relative `callbackURL` becomes a deep link); cookies stored securely and added to auth requests; session cached in SecureStore on native (`disableCache` to turn off); native ID-token sign-in for Google, Apple, and Facebook only. ([better-auth Expo integration](https://www.better-auth.com/docs/integrations/expo))
- Server: add `expo()` to plugins and the app scheme (for example `"myapp://"`) to `trustedOrigins`; `exp://` wildcards only for development. Client: `createAuthClient` with `expoClient({ scheme, storagePrefix, storage: SecureStore })`. Non-auth requests: pass `await authClient.getCookie()` as the `Cookie` header with `credentials: "omit"`. No Metro config needed on SDK 53+. ([better-auth Expo integration](https://www.better-auth.com/docs/integrations/expo))
- `expo/fetch` is "WinterCG-compliant", shows `resp.body.getReader()` streaming, and is installed as the global `fetch` on Android and iOS; global `ReadableStream`, `TextDecoderStream`, and `TextEncoderStream` are available; `TextDecoder` is provided by Hermes from SDK 58 and RN 0.88. The page lists Android, iOS, tvOS, web, and Expo Go, not macOS. ([Expo `expo` package reference, SDK 58](https://docs.expo.dev/versions/latest/sdk/expo/)) SDK 56 made it the default global fetch and added `AbortSignal.timeout` and `AbortSignal.any`. ([Expo SDK 56 changelog](https://expo.dev/changelog/sdk-56))
- Alternatives: `react-native-sse` is an EventSource implementation for iOS and Android; TanStack AI's React Native docs suggest an XHR-based stream transport for Expo and RN. ([react-native-sse on npm](https://www.npmjs.com/package/react-native-sse); [TanStack AI React Native transport](https://tanstack.com/ai/latest/docs/transports/react-native))

### Inferences
- The site's sign-in pages (Google, GitHub, email and password) map directly to the Expo client; GitHub would use the browser OAuth path since ID-token sign-in covers only Google, Apple, and Facebook. Apple's rules usually require Sign in with Apple when other social logins are offered on iOS (not researched here; see gaps).
- The Worker's OAuth proxy for previews and its cookie settings would need a check against the `expo()` plugin's origin handling; the app is a new trusted origin (`cpabear://`).
- Ask AI's SSE client code can likely be shared between web and app because both now have a standard streaming `fetch`.

### Gaps
- Did not confirm Apple's current Sign in with Apple requirement (App Review Guideline 4.8) as of December 2026.
- Did not find whether `@better-auth/expo` works on react-native-windows or react-native-macos (SecureStore and the browser flow are iOS and Android modules).

## 7. In-app purchases and notifications

### Takeaway
Expo's current guide names two paths for purchases: RevenueCat's `react-native-purchases` (managed entitlements and paywalls) and `expo-iap` (low-level StoreKit and Play Billing); both need a development build, and the old `expo-in-app-purchases` is deprecated. Notifications for flashcard reminders go through expo-notifications, which SDK 58 changed (foreground display by default).

### Cited Findings
- Expo's in-app purchase guide points to RevenueCat (`react-native-purchases`) and `expo-iap` ("works with development builds"). ([Expo in-app purchases guide](https://docs.expo.dev/guides/in-app-purchases/))
- RevenueCat's Expo setup: start with a development build and install `react-native-purchases` and `react-native-purchases-ui` (paywalls, Customer Center); in Expo Go the SDK runs in a mock "Preview API Mode" and real purchases need a development build. ([RevenueCat Expo installation](https://www.revenuecat.com/docs/getting-started/installation/expo))
- `expo-in-app-purchases` is deprecated; `expo-iap` is the OpenIAP-compliant low-level wrapper for teams writing their own backend (vendor guide updated April 2026, with a commercial interest). ([Adapty: Expo in-app purchases tutorial](https://adapty.io/blog/expo-in-app-purchases-tutorial/))
- expo-notifications in SDK 58: foreground notifications display by default unless the handler says otherwise (breaking); iOS grouping by `threadIdentifier`; an Android alarm-clock delivery option; delegate forwarding to other libraries on iOS. ([Expo SDK 58 changelog](https://expo.dev/changelog/sdk-58)) Since SDK 55, push notifications in Expo Go on Android throw an error, so testing needs a development build. ([Expo SDK 55 changelog](https://expo.dev/changelog/sdk-55))

### Inferences
- Flashcard reminders are local scheduled notifications, which need no push server; a nightly reminder computed from due-card counts in SQLite is enough.
- For a solo author, RevenueCat is the lower-effort choice for subscriptions across iOS and Android, and its entitlements can be mirrored into the Worker's `plan` column via RevenueCat webhooks (not researched). Web and desktop purchases would go through a web checkout instead.

### Gaps
- Did not verify RevenueCat or expo-iap support for macOS (Mac App Store) or Windows (Microsoft Store) through react-native-macos or react-native-windows.
- Did not verify expo-notifications on macOS or Windows; the Expo docs list only iOS, Android, and web for most modules.

## 8. App store distribution and build tooling

### Takeaway
For iOS and Android, Expo's EAS Build, Submit, Update, Workflows, and Observe form a mature hosted pipeline that a solo developer can run from CI. For the Mac App Store and Microsoft Store there is no Expo-hosted path; desktop builds would be done with Xcode and Visual Studio 2026 locally or in GitHub Actions, or with Tauri or Electron tooling if the desktop app is the web build in a shell.

### Cited Findings
- EAS Build was used by 71% of survey respondents (survey December 2024 to January 2025, possibly stale). ([DevClass, March 2025](https://devclass.com/2025/03/04/react-native-survey-shows-rocky-path-for-new-architecture/))
- 2026 EAS additions: automated iOS device registration in Workflows (June 15), EAS Observe generally available (August 20), native crash reporting in EAS Observe (October 7, needs SDK 57.0.21+), concurrency groups and hooks for Workflows (November 9); Expo Go requires login (September 3). ([Expo changelog](https://expo.dev/changelog))
- SDK 58 is "built for iOS 27" and requires the UIScene life cycle; SDK 59 makes Swift Package Manager the default for new projects. ([Expo SDK 58](https://expo.dev/changelog/sdk-58); [Expo SDK 59 beta](https://expo.dev/changelog/sdk-59-beta))
- react-native-windows 0.84 and 0.85 require Visual Studio 2026 and .NET 10. ([react-native-windows releases](https://github.com/microsoft/react-native-windows/releases))
- A solo Expo developer builds with `eas build --local` and tests with Jest (jest-expo) and Maestro end-to-end. ([Expo blog: Samio case study](https://expo.dev/blog/samio-learning-solo-developer-expo-case-study))

### Inferences
- The free EAS tier plus `eas build --local` in GitHub Actions keeps cost near zero for one developer; paid tiers matter only for faster hosted builds.
- Desktop store listings would add two separate toolchains (Xcode notarization and Mac App Store, MSIX and Microsoft Store) that Expo does not automate.

### Gaps
- Did not research Microsoft Store or Mac App Store requirements for RN desktop apps, or EAS pricing in December 2026.
- Search results mention an Apple requirement to build with the iOS 27 SDK from April 2027; I did not open the source to confirm it.

## 9. Performance, app size, and accessibility for a text-heavy app

### Takeaway
Native RN text gets Hermes V1, precompiled iOS binaries, and native list virtualization; WebView content (DOM components) runs standard JS that Expo itself calls slower to parse and start. For a reading app the bottleneck is chapter open time and memory in the WebView, which needs measuring. I found no 2026 source on accessibility differences between native RN text and DOM-component content.

### Cited Findings
- Hermes V1 is the default engine (RN 0.84, February 2026) and iOS ships precompiled RN binaries by default. ([React Native 0.84 blog](https://reactnative.dev/blog/2026/02/11/react-native-0.84))
- DOM components run standard JS that is "slower to parse and start up than optimized Hermes bytecode", and each prop change re-renders the whole tree. ([Expo DOM components guide](https://docs.expo.dev/guides/dom-components/))
- Enriched Markdown renders math natively on iOS and Android (RaTeX), avoiding a WebView for short math. ([Enriched Markdown LaTeX docs](https://docs.swmansion.com/enriched-markdown/rich-text-formatting/latex-math/))
- react-native-macos 0.83.1 includes Fabric accessibility role and state fixes, a sign that desktop accessibility on the New Architecture was still being completed in late 2026. ([react-native-macos releases](https://github.com/microsoft/react-native-macos/releases))

### Inferences
- Keep chapter HTML small per screen (one chapter per DOM component, pre-rendered KaTeX and Mermaid SVG, no client-side MDX), and pass props rarely (color mode, text size, and the attempts map once on open), since every prop change re-renders the whole DOM tree.
- WebView content is generally readable by VoiceOver and TalkBack because WKWebView and Android WebView expose the HTML accessibility tree, but RN's Dynamic Type scaling does not reach it automatically; the text-size setting would have to be passed in as a prop and applied through the site's existing `--cpab-text-scale` variable. This is an inference, not a sourced finding.

### Gaps
- No 2026 measurements found for Expo app binary size, cold start, or WebView memory for a long chapter.
- No source found on Dynamic Type or screen reader behavior inside Expo DOM components.

## 10. Notable education or study apps built with React Native or Expo

### Takeaway
I found one well-documented 2026 Expo education app (Samio, a solo developer's kids' learning app) that uses the same patterns this project would: offline exercises with MMKV and expo-file-system, and react-native-web for a web dashboard from the same code. I found no 2026 primary sources on how large study apps built with RN render rich math or tables.

### Cited Findings
- Samio: built by one developer on Expo SDK 55, RN 0.83, React 19; reached number 2 in paid Education on the Dutch App Store; web teacher dashboard from the same codebase via react-native-web; react-native-mmkv for fast local persistence and expo-file-system for assets so exercises work offline. ([Expo blog: Samio case study](https://expo.dev/blog/samio-learning-solo-developer-expo-case-study)) The same story notes `eas build --local`, Jest with jest-expo, and Maestro tests. ([daily.dev repost](https://daily.dev/posts/how-a-solo-dev-hit-2-in-the-dutch-app-store-with-this-education-app-built-on-expo-o4jd4vrcc))
- Happy (open source, RN) renders inline KaTeX with one WebView per math run, a pattern born of RN's `<Text>` limits. ([slopus/happy PR #1494](https://github.com/slopus/happy/pull/1494))
- Smaller 2026 examples (self-reported): a student planner app on Expo, Fastify, and Postgres (October 2026); a school app in Bucharest built with RN and Expo (November 2026). ([Momentum case study](https://github.com/Guillermo8a/momentum-case-study); [Liceul Luca](https://infowebplus.com/projects/liceul-luca-school-mobile-app))

### Inferences
- The absence of documented large RN study apps rendering KaTeX and wide tables natively suggests most use a WebView for rich content; this matches Expo's own advice to use DOM components for rich text.

### Gaps
- Searches did not surface current (2025 to 2026) primary sources on major study apps (Quizlet, Khan Academy, Anki clients, CPA review vendors) and their RN use; I did not include unverified claims about them.
