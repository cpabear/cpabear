# Flutter for the CPA Bear app (desktop and mobile), as of December 21, 2026

Scope: Flutter as the framework for one app on Windows, macOS, Linux, iOS, and Android that holds the textbook (long MDX chapters with KaTeX math, Mermaid diagrams, wide tables, journal-entry and financial-statement components), about 9,000 multiple-choice questions, task-based simulations, and flashcards, with content kept as static files built from the website's source and progress tracked by stable IDs. Dates in parentheses are publish dates; "published N months ago" on pub.dev was read on December 21, 2026 and converted to an approximate month. Anything dated before 2025 is flagged as possibly stale.

## 1. Latest Flutter and Dart versions, platform stability, and major 2025 and 2026 changes

### Takeaway
Flutter is on a steady quarterly cadence and actively developed: the latest stable is Flutter 3.50.3 with Dart 3.14.3 (December 10, 2026), Impeller became the default renderer on all three desktops in 3.47 (August 2026), and Dart dropped macros in early 2025 but shipped primary constructors in 3.13 (August 2026). Multi-window desktop support is still experimental, and Google's 2024 layoffs and the Flock fork have not, as far as public reporting shows, slowed releases.

### Cited Findings
- Latest stable: Flutter 3.50.3 with Dart 3.14.3, released December 10, 2026; earlier 3.50.x patches on December 5 (3.50.2), November 20 (3.50.1), and November 11, 2026 (3.50.0). [flutterreleases.com, Flutter versions](https://flutterreleases.com/flutter-versions/) (third-party aggregator; corroborated by [Shorebird's Flutter versions page as returned in search](https://docs.shorebird.dev/getting-started/flutter-version/)). The official release notes index lists 3.50.0 as the newest stable major, without dates. [docs.flutter.dev release notes](https://docs.flutter.dev/release/release-notes)
- Beta channel: one aggregator lists Flutter 3.52.0-0.2.pre with Dart 3.15.0 on December 19, 2026; an older snapshot (December 6) listed beta 3.51.0-0.3.pre with Dart 3.15.0-118.1.beta. The two beta numbers conflict and neither is official. [flutterreleases.com via search](https://flutterreleases.com/release/main/); [DevOpen](https://devopen.io/flutter-3-50-release-date/)
- Stable cadence (major, Dart, date): 3.29 / Dart 3.7 (Feb 12, 2025); 3.32 / 3.8 (May 20, 2025); 3.35 / 3.9 (Aug 14, 2025); 3.38 / 3.10 (Nov 12, 2025); 3.41 / 3.11 (Feb 11, 2026); 3.44 / 3.12 (May 18, 2026); 3.47 / 3.13 (Aug 12, 2026); 3.50 / 3.14 (Nov 11, 2026). [flutterreleases.com](https://flutterreleases.com/flutter-versions/)
- Flutter 3.47 (August 12, 2026): "Impeller becomes the default renderer for macOS, Windows, and Linux"; per-platform opt-outs remain for now but "will be removed in a future release." Desktop text is sharper because Impeller uses signed distance field rendering on macOS, Linux, and Windows. Multi-window is still experimental (popup windows added on Linux and Windows, `windowHandle` exposed, sized-to-content windows). Android high-contrast and color-inversion settings are now exposed (`MediaQueryData.highContrast`, `invertColors`); nested `Text.rich` spans follow layout order in the semantics tree. Several `SelectableRegion` and selection-handle fixes. [What's new in Flutter 3.47](https://flutter.dev/blog/whats-new-in-flutter-3-47)
- Flutter 3.50 (November 11, 2026, with Dart 3.14): direct native interop is stable (FFIgen for C and Objective-C, JNIgen for Java and Kotlin; Pigeon's native interop mode in preview). Multi-window still experimental (`RegularWindow` renamed `Window`, `WindowControllerLinux` for custom title bars). New `Hyphens` enum for soft hyphens; selection fixes (top handle no longer makes the screen jump). Accessibility: `SemanticsRole.slider`, `MediaQueryData.reduceMotion`, Escape closes tooltips. Web: WebAssembly runs on Safari 26.2+ and Firefox 147+; `WebParagraph` uses browser text layout and cuts the CanvasKit download to about 3.75 MB from 5.46 MB. Platform: Flutter no longer tests on Intel Macs and "future releases will require Apple Silicon for iOS, macOS, and Android builds"; Swift Package Manager prioritized and CocoaPods trunk becomes read-only in December 2026; new Android projects target API 36 with minimum API 24. [What's new in Flutter 3.50](https://flutter.dev/blog/whats-new-in-flutter-3-50)
- Renderer by platform: Impeller is the only renderer on iOS (Skia removed), default on Android (Vulkan, with an OpenGL fallback on some PowerVR GPUs per the 3.50 notes), and default on desktop from 3.47; the web still uses Skia (CanvasKit). [Start Debugging, August 2026](https://startdebugging.net/2026/08/flutter-3-47-impeller-default-renderer-on-desktop/) (secondary); [What's new in Flutter 3.50](https://flutter.dev/blog/whats-new-in-flutter-3-50)
- Dart language: null-aware elements (Dart 3.8, May 20, 2025), dot shorthands (3.10, November 12, 2025), private named parameters (3.12, May 18, 2026), primary constructors and a concise constructor syntax (3.13, August 12, 2026); Dart 3.9, 3.11, and 3.14 added no language features; augmentations and macros are not on the language evolution page. [dart.dev language evolution](https://dart.dev/resources/language/evolution)
- Macros: the Dart team stopped work on macros in January 2025 because they slowed hot reload and the analyzer; code generation (build_runner) remains the way to generate serialization code. [Foresight Mobile, Flutter 3.38 and Dart 3.10](https://foresightmobile.com/blog/flutter-3-38-dart-3-10-november-2025-update) (secondary); [Universitas Scholarium essay](https://universitasscholarium.substack.com/p/keeping-hot-reload-hot-how-dart-gave) (secondary). Primary constructors no longer support augmentation. [dart-lang/language issue 4773](https://github.com/dart-lang/language/issues/4773)
- Google investment and team: Flutter's headcount was reportedly frozen around 2023 and cut in 2024 layoffs that reports put at about 200 people across Flutter, Dart, and Python (Google did not confirm numbers). [Surf, "Is Flutter dead"](https://surf.dev/is-flutter-dead/); [OpenTools](https://opentools.ai/news/googles-flutter-flutter-200-job-cuts-stir-developer-community) (2024, possibly stale)
- Flock: a former Flutter team member, Matt Carroll, forked Flutter as "Flock" in October 2024 ("Flutter+", tracking upstream and adding fixes the Google team was not prioritizing, not a community split). [Flock announcement](https://getflocked.dev/blog/posts/we-are-forking-flutter-this-is-why/); [DevClass, October 30, 2024](https://www.devclass.com/development/2024/10/30/flutter-forked-as-flock-developer-cites-company-wide-issues-at-google/1628290) (2024, possibly stale)
- Continued Google and industry use in 2026: the showcase added Knowunity (August 3, 2026, "8+ million monthly active users") and lists Google products including Google Classroom, NotebookLM, and Google Pay. [flutter.dev showcase](https://flutter.dev/showcase)

### Inferences
- Platform stability for this app: Android and iOS are Flutter's most mature targets; macOS, Windows, and Linux are stable but had their renderer switched only four months ago (3.47), so desktop rendering regressions are more likely than on mobile in early 2027. Linux has the weakest accessibility (see question 7).
- The single-window model is fine for a study app; the still-experimental multi-window API matters only if the desktop app wants a detached Ask AI or exhibit window for simulations.
- Releases have kept a quarterly rhythm through 2025 and 2026 despite the 2024 cuts, which is the best public signal that Google's investment continues.
- The Apple Silicon requirement for iOS, macOS, and Android builds (announced in 3.50) means the author needs an Apple Silicon Mac or a hosted macOS CI runner for all mobile builds, not only iOS.

### Gaps
- I found no official Flutter or Google statement in 2026 on team size or funding, and no 2026 reporting on Flock's activity (whether it still tracks upstream or has releases).
- Official per-release dates come from a third-party aggregator; the docs.flutter.dev index gives no dates.

## 2. Rendering the book's rich static content in Flutter (HTML, Markdown, math, tables, SVG, custom widgets, selection, search)

### Takeaway
Flutter cannot read MDX or reuse the React components, so the build would have to emit either HTML or a structured JSON form of each chapter, which Flutter then renders with community packages (flutter_widget_from_html is the best maintained) plus hand-written Dart widgets for journal entries, statements, and questions. Math is the weak point: the only KaTeX-like native renderer, flutter_math_fork, was last published around May 2025 and is tested only on Android, so pre-rendering math to SVG at build time may be safer. Text selection and in-chapter search must be built rather than inherited from a browser.

### Cited Findings
- HTML: flutter_widget_from_html 0.18.0 (about December 12, 2026), verified publisher, 1.14k likes, 150 pub points, requires Flutter 3.44+ and Dart 3.12+, supports Android, iOS, Linux, macOS, web, and Windows. It handles TABLE, CAPTION, THEAD, TBODY, TFOOT, TR, TD, and TH, and tables scroll horizontally when too wide; SVG in IMG via flutter_svg (fwfh_svg); IFRAME via webview_flutter (fwfh_webview); many inline CSS properties (borders, flex, fonts, margins, padding), but "all other tags will be parsed as text" and layout support is partial. It renders a `Column` by default and suggests `ListView` or `SliverList` "for better performance." Text selection and math are not mentioned. [pub.dev flutter_widget_from_html](https://pub.dev/packages/flutter_widget_from_html)
- HTML alternative: flutter_html 3.0.0 (about March 2025), 2.16k likes but only 90 pub points and an "incomplete package analysis" flag; add-ons for tables (flutter_html_table, rowspan and colspan), MathML via flutter_math_fork (converts MathML to TeX, partial support), inline SVG (flutter_html_svg), and iframes (webview_flutter). Selection not mentioned. [pub.dev flutter_html](https://pub.dev/packages/flutter_html)
- Markdown: Google's flutter_markdown is discontinued ("will not receive further updates"; last version 0.7.7+1, about May 2025) and replaced by flutter_markdown_plus. [pub.dev flutter_markdown](https://pub.dev/packages/flutter_markdown) flutter_markdown_plus continues it with GitHub Flavored Markdown tables, no inline HTML, and math only through a separate flutter_markdown_plus_latex package. [flutter_markdown_plus docs](https://pub.dev/documentation/flutter_markdown_plus/latest/) gpt_markdown renders streaming Markdown, LaTeX, code, tables (per-column alignment, Markdown in cells), and is made selectable by wrapping it in `SelectionArea`. [pub.dev gpt_markdown](https://pub.dev/packages/gpt_markdown)
- Math: flutter_math_fork 0.7.4 (about May 2025), simpleclub.com verified publisher, 172 likes. Its TeX parser is a Dart port of KaTeX's parser with "only a few unsupported features and parsing differences"; `SelectableMath` is experimental; breakable (line-wrapping) equations, MathML, and UnicodeMath are "not done"; on mobile "only Android has been tested"; on web it is "expected to break with CanvasKit backend." pub.dev lists all six platforms, but only Android and web (DomCanvas) are stated as tested. [pub.dev flutter_math_fork](https://pub.dev/packages/flutter_math_fork)
- SVG: flutter_widget_from_html and flutter_html both draw SVG through flutter_svg, so Mermaid diagrams pre-rendered to SVG at build time can be shown as images. [pub.dev flutter_widget_from_html](https://pub.dev/packages/flutter_widget_from_html); [pub.dev flutter_html](https://pub.dev/packages/flutter_html)
- Selection: "Flutter widgets are not selectable by default"; a screen is made selectable by wrapping it in `SelectionArea`. [SelectionArea API](https://api.flutter.dev/flutter/material/SelectionArea-class.html) Flutter's own tests drag-select across a 100-item `ListView.builder` inside `SelectionArea`. [scrollable_selection_test.dart](https://flutter.googlesource.com/mirrors/flutter.git/+/HEAD/packages/flutter/test/widgets/scrollable_selection_test.dart) Third-party selection packages note that select-all over a virtualized list needs a callback that knows about items not yet built. [selection_marquee docs](https://pub.dev/documentation/selection_marquee/latest/)
- Recent selection fixes: 3.47 fixed a `SelectableRegion` crash when selection began in an empty scrollable and stabilized mobile selection handles during scrolling; 3.50 fixed the screen jumping when dragging the top handle and accidental page flips in `PageView`. [Flutter 3.47](https://flutter.dev/blog/whats-new-in-flutter-3-47); [Flutter 3.50](https://flutter.dev/blog/whats-new-in-flutter-3-50)

### Inferences
- Pipeline choice. Three workable shapes, in order of fidelity for a TypeScript author:
  1. Build-time HTML per chapter (from the Docusaurus build or a dedicated MDX-to-HTML pass), rendered natively by flutter_widget_from_html with custom widget factories for the book's own elements (journal entries, statements, questions keyed by ID). Tables, headings, lists, and images work; KaTeX's HTML+CSS output and Mermaid would need replacing (TeX strings for flutter_math_fork, or SVG).
  2. Build-time JSON AST (mdast or hast emitted by the same remark and rehype plugins the site uses), rendered by a hand-written Dart renderer. Most control and best performance, most Dart code.
  3. A WebView showing the site's own HTML and CSS (question 3). Highest fidelity, least Dart, but then Flutter contributes little to the reading screen.
- The book's custom fences are already structured text (the `journal` and `statement` syntaxes), so the build can emit them as JSON that both the React components and Dart widgets read; only the drawing code would be written twice. Questions (`<MultipleChoice>`) are already split into stem, choices, and explanations at build time by `plugins/remark-multiple-choice.ts`, which suggests the build could emit one JSON file per question ID for the app.
- Math: given flutter_math_fork's age and narrow testing, a safer path is to pre-render every formula to SVG at build time (for example with MathJax's SVG output in Node, which I did not verify in this research) and show it with flutter_svg. That costs selectable and scalable-with-text math (SVG must be sized to the reader's text scale) and screen-reader text unless alt text is added.
- Long chapters: rendering a whole chapter as one `Column` builds everything at once; for chapters with hundreds of blocks, the content should be split into blocks in a `ListView`/`SliverList`, which in turn complicates jumping to a heading ID (lazy lists do not know offsets of unbuilt items) and select-all.
- Fidelity of the existing design (lemon highlights, journal hover labels, statement rules, the practice-question card) would be rebuilt by hand in Dart; Flutter can match it closely, but it is a second implementation of every component, not a port.

### Gaps
- I found no benchmark of flutter_widget_from_html or flutter_html on very long documents (thousands of blocks), and no measurement of selection performance across them.
- I found no Flutter built-in "find in page" for widget content; in-chapter search would be custom (search the chapter's text model, then scroll to and highlight matches). I did not find a maintained package for it.
- I did not research markdown_widget, flutter_math_fork's alternatives (for example any newer KaTeX-in-Dart project), or whether MathJax-to-SVG output covers every macro the book uses.

## 3. WebViews in Flutter on each platform

### Takeaway
A WebView-based reader is possible on all five platforms in December 2026, but only through a mix of packages: the official webview_flutter covers Android, iOS, and macOS; Windows and Linux need third-party packages (webview_all, flutter_inappwebview for Windows only, or webview_cef), none of them from Google, and the most popular one (flutter_inappwebview) has not had a stable release in about two years and has no Linux support.

### Cited Findings
- webview_flutter 4.14.1 (about July 2026) supports Android (SDK 24+), iOS (13.0+), and macOS (10.15+) only. [pub.dev webview_flutter](https://pub.dev/packages/webview_flutter)
- There is no official Windows implementation; an open feature request (issue 182137) proposes building one on Microsoft Edge WebView2, and the long-running request for all desktop platforms is issue 99597. [flutter/flutter issue 182137](https://github.com/flutter/flutter/issues/182137); [flutter/flutter issue 99597](https://github.com/flutter/flutter/issues/99597)
- flutter_inappwebview: latest stable 6.1.5 (about December 2024, possibly stale), prerelease 6.2.0-beta.3, about 2.85k likes; platforms Android, iOS, macOS, web, and Windows; Linux is not listed. [pub.dev flutter_inappwebview](https://pub.dev/packages/flutter_inappwebview)
- webview_all 1.5.5 (about December 5, 2026), verified publisher, 93 likes, 160 pub points; webview_flutter-compatible API; Windows through WebView2 (Windows 10 1809+), Linux through WebKitGTK (webkit2gtk-4.1); the page does not say whether Flutter widgets can draw over the web view. [pub.dev webview_all](https://pub.dev/packages/webview_all)
- webview_win_floating (Windows and Linux): Flutter widgets cannot render above the WebView. webview_cef renders Chromium off-screen on Windows, macOS, and Linux, with Linux still on a software rendering path. flutter_linux_webview targets the old webview_flutter 3.0.4 API. [search summary of pub.dev pages](https://pub.dev/packages/webview_win_floating); [webview_cef](https://pub.dev/packages/webview_cef); [flutter_linux_webview](https://pub.dev/packages/flutter_linux_webview)
- Android Hybrid Composition++ (platform views) requires Android 14 (API 34) and Impeller on Vulkan, as of 3.50. [Flutter 3.50](https://flutter.dev/blog/whats-new-in-flutter-3-50)

### Inferences
- A Flutter shell around a WebView reader would use three different web engines (WKWebView on Apple platforms, Android System WebView, WebView2 on Windows, WebKitGTK on Linux) through at least two packages with different maintainers; the web content would behave like the website, but bridge code (passing progress events from the page to Dart by question ID) would be written per package API.
- If most of the reading and question screens end up in a WebView, the main reasons to choose Flutter (one rendering engine, native widgets) mostly disappear for this app, and the comparison tilts toward web-first stacks; this is a point for the coordinator's cross-framework comparison.
- Overlay limits on Windows and Linux (some packages do not let Flutter draw over the web view) matter for an Ask AI sheet or a menu that should float over the chapter.

### Gaps
- I did not verify whether webview_all composites its view (so Flutter overlays work) or uses a native window on Windows and Linux.
- I found no first-hand 2026 report of a production Flutter app shipping a WebView reader on Linux.

## 4. What a Dart rewrite would mean, and what can be shared with the TypeScript codebase

### Takeaway
Choosing Flutter means writing every screen and component again in Dart, a language the author does not use, while the website stays in React; nothing from `src/components` carries over. What can be shared is data: the build can emit JSON with a schema, and tools such as quicktype generate matching Dart and TypeScript types from it, so the content format and the attempt records (keyed by question IDs and page uids) can be defined once.

### Cited Findings
- quicktype generates types and serializers for about 21 languages, including Dart and TypeScript, from JSON samples, JSON Schema, TypeScript (experimental), or GraphQL. [glideapps/quicktype on GitHub](https://github.com/glideapps/quicktype)
- Dart dropped macros (January 2025), so JSON serialization in Dart is still done with code generation (build_runner-based packages) or by hand. [Foresight Mobile](https://foresightmobile.com/blog/flutter-3-38-dart-3-10-november-2025-update) (secondary)
- Dart's recent language additions (dot shorthands in 3.10, private named parameters in 3.12, primary constructors in 3.13) reduce boilerplate for data classes. [dart.dev language evolution](https://dart.dev/resources/language/evolution)
- Flutter 3.50 deprecates Dart's older JS-only libraries (`dart:html`, `dart:js`, `dart:js_util`, `package:js`) in favor of `dart:js_interop` and `package:web`. [Flutter 3.50 via search summary](https://flutter.dev/blog/whats-new-in-flutter-3-50)

### Inferences
- Rewrite surface: the reader (headings, lists, tables, admonitions, figures), `MultipleChoice` (with its marks, explanations, and Ask AI entry), `PracticeQuestion`, `JournalEntry` (with account-type labels), `FinancialStatement` (column widths, rules, hanging dollar signs), `AuditReport`/`SampleLetter`, Mermaid display, the Ask AI panel and its saved-answer playback, reader settings, sign-in screens, and the new simulation and flashcard screens. On the web these exist once; with Flutter they exist twice and must be kept in step by hand as the design rules in AGENTS.md change.
- Logic that is not data (spaced-repetition scheduling for flashcards, scoring of simulations, the Ask AI `readView` focus rules, saved-answer `marks`) would be written twice, or moved to the build (precompute) or to the Worker (server-side), or kept in one place by running TypeScript inside the app (an embedded JS engine), which I did not research.
- Shared contract worth defining regardless of framework: a versioned content manifest (chapter uid, file path, hash from `refs.json`), one JSON file per question ID (already close to what `/questions/mcq-reg-00.json` and `ask-ai-context` produce), and an attempts schema keyed by question ID and page uid. quicktype or JSON Schema keeps the Dart and TypeScript sides in step.
- Cost to a solo TypeScript developer: learning Dart and Flutter's widget, layout, and state-management model (no CSS; every style in Dart), a second toolchain (Flutter SDK, Xcode, Android Studio, platform build files), and Dart-specific packages for every concern. AI coding assistants help, but the review burden stays with the author.

### Gaps
- I did not research JS engines embeddable in Flutter (for example QuickJS bindings) or their maturity on all five platforms in 2026.
- No source quantified the time for a TypeScript developer to reach productivity in Flutter.

## 5. Local storage by ID, bundling or downloading large static content, and code push vs content updates

### Takeaway
drift (SQLite) is the safe choice for attempts and progress keyed by ID, actively released in December 2026 and supported on all platforms; Isar's stable line has not moved in about three years. Content can be bundled as Flutter assets or downloaded as versioned static files from cpabear.com; Shorebird can patch Dart code on all five platforms and, since Flutter 3.50.2, assets on Android and iOS, but content updates do not need code push if the app downloads content files itself.

### Cited Findings
- drift 2.36.0 (about December 10, 2026), verified publisher simonbinder.eu, 2.5k likes, 160 pub points, 2.25M downloads; "Drift works on Android, iOS, macOS, Windows, Linux and the web." [pub.dev drift](https://pub.dev/packages/drift)
- Isar: latest stable 3.1.0+1 "published 3 years ago" (about late 2023, stale); only a 4.0.0-dev.14 prerelease of v4. [pub.dev isar](https://pub.dev/packages/isar)
- Shorebird code push supports Android, iOS, macOS, Windows, and Linux. It can patch Dart code (including pure Dart packages added in a patch) and, on Android and iOS releases built with Flutter 3.50.2 or newer, Flutter assets declared in `pubspec.yaml`, up to 100 MB per patch. It cannot patch native code, native resources (icons, splash screens), new font families or weights, or the Flutter version. On iOS, changed code runs in Shorebird's interpreter. Shorebird's position is that patches comply with Google Play's policy (code running in a virtual machine or interpreter is exempt) and Apple's DPLA section 3.3.1(B) as long as they do not change the app's primary purpose. [Shorebird code push FAQ](https://docs.shorebird.dev/code-push/faq/)
- Shorebird tracks Flutter versions, including 3.50.3. [Shorebird Flutter versions](https://docs.shorebird.dev/getting-started/flutter-version/)

### Inferences
- Attempts store: a drift table keyed by `(question_id, attempted_at)` with the picked choice, plus tables for flashcard reviews (card ID, interval, due date) and reading progress (page uid, heading ID), syncs cleanly to the Worker's D1 (also SQLite) by ID, which fits the user's constraint.
- Content delivery: bundling tens of MB of JSON or HTML as assets is straightforward but ties content updates to store releases; downloading a versioned content pack (manifest plus files, compared by the hashes `refs.json` already computes) on first launch and on update keeps the app small and lets the book change weekly without review. Apple's rules allow downloading data (content), as opposed to executable code, so this is the cleaner path than Shorebird for content.
- Shorebird is still useful for Dart bug fixes between store reviews, but its asset patching is Android and iOS only, and it is a paid service beyond its free tier (pricing not checked).

### Gaps
- I did not check sqflite (and its desktop FFI variant), ObjectBox, or the community fork of Isar, nor Shorebird's current pricing and per-platform stability labels.
- I found no measurement of Flutter's asset-loading speed with thousands of small files versus one SQLite or archive file.

## 6. Sign-in with better-auth, and SSE streaming in Dart

### Takeaway
better-auth has no official Dart or Flutter SDK that I could find; several small community clients exist, the most complete-looking (better_auth_client) is pure Dart, uses bearer tokens, and requires the server's `bearer` and `expo` plugins, with OAuth done through the system browser and a deep link back (flutter_web_auth_2). SSE for Ask AI works with community packages such as eventflux, or by reading a streamed HTTP response.

### Cited Findings
- better_auth_client 0.15.2 (about October 2026), verified publisher procrastinator.fyi, 10 likes, 301 downloads; pure Dart (uses dio), all six platforms; bearer-token sessions with a developer-supplied `TokenStore`; email sign-in shown (`client.signIn.email`); requires the `bearer` and `expo` plugins on the server; does not handle OAuth redirects, which the app handles with `flutter_web_auth_2` plus universal links (iOS) or app links (Android) and its URL scheme in better-auth's `trustedOrigins`. [pub.dev better_auth_client](https://pub.dev/packages/better_auth_client)
- Other community clients: better_auth_flutter (0.0.7, plugin modules for admin, bearer, email OTP, JWT, magic link, passkey, and more), flutter_better_auth (needs flutter_web_auth_2 for OAuth), better_auth_flutter_client (1.0.1, aimed at Next.js backends). None is from the better-auth project. [search summary](https://pub.dev/packages/better_auth_flutter/versions); [flutter_better_auth](https://pub.dev/packages/flutter_better_auth); [libraries.io better_auth_flutter_client](https://libraries.io/pub/better_auth_flutter_client)
- SSE: eventflux 2.2.1 is the current stable on pub.dev; its 3.0.2-dev prerelease adds WHATWG-compliant parsing, reconnect with backoff, interceptors, mid-flight abort, idle timeouts, and web support. flutter_client_sse is older (107 likes, about 35.1K downloads, maintenance rated "Average" by Flutter Gems on May 18, 2026). [pub.dev eventflux](https://www.pub.dev/packages/eventflux); [eventflux 3.0.2-dev docs](https://pub.dev/documentation/eventflux/3.0.2-dev); [Flutter Gems, server-sent events](https://fluttergems.dev/server-sent-events/)
- For rendering streamed Ask AI answers (Markdown with tables and LaTeX), gpt_markdown is built for streaming AI output. [pub.dev gpt_markdown](https://pub.dev/packages/gpt_markdown)

### Inferences
- The Worker would add better-auth's bearer plugin (and the expo plugin or an equivalent redirect handler) so native apps can hold a token instead of a cookie; the website keeps cookies. The same server change is needed for any native client, so it is not a Flutter-specific cost, but in TypeScript frameworks the official better-auth client could be reused, while Flutter depends on a 10-like community package or a hand-written client against better-auth's REST endpoints.
- Google and GitHub sign-in on desktop needs a loopback or custom-scheme redirect per OS; flutter_web_auth_2's desktop behavior was not verified here.
- The Ask AI stream is a plain POST that returns `text/event-stream`; a Dart client can parse it with eventflux or with `package:http` streaming plus a small line parser (about the same effort as in TypeScript).

### Gaps
- I did not verify better-auth's own docs on the `expo` plugin's requirements for non-Expo native clients, or whether better_auth_client tracks the latest better-auth server version.
- I did not verify flutter_web_auth_2's support for Windows and Linux redirects in 2026.

## 7. In-app purchases, notifications, desktop distribution, app size, performance, and accessibility

### Takeaway
Paid plans through RevenueCat work on Android, iOS, macOS, and web but not Windows or Linux; local flashcard reminders work everywhere except scheduled notifications on Linux; Windows (MSIX and Microsoft Store) and Linux (Snap) distribution are documented, Flatpak is community tooling only. Accessibility is solid on mobile, documented on Windows and macOS, and weak on Linux, where Ubuntu itself says screen reader support in Flutter apps is limited.

### Cited Findings
- purchases_flutter 12.5.0 (about December 19, 2026), revenuecat.com, 926 likes: Android, iOS, macOS, and web; not Windows or Linux. Paywalls and Customer Center (purchases_ui_flutter) are iOS and Android only. Web uses RevenueCat Billing, Stripe Billing, or Paddle Billing; Redemption Links can unlock a web purchase in the mobile app. [pub.dev purchases_flutter](https://pub.dev/packages/purchases_flutter)
- flutter_local_notifications 23.2.0 (about December 16, 2026), 7.37k likes, all six platforms; Linux: "Scheduled/pending notifications is currently not supported due to the lack of a scheduler API"; Windows "does not support repeating notifications"; iOS allows 64 pending notifications; web cannot schedule. [pub.dev flutter_local_notifications](https://pub.dev/packages/flutter_local_notifications)
- Windows distribution: the Microsoft Store via MSIX (the `msix` package or the Microsoft Store CLI in GitHub Actions), or a traditional installer; Store version numbers must end in 0. Page updated November 19, 2026. [docs.flutter.dev deployment/windows](https://docs.flutter.dev/deployment/windows)
- Linux distribution: the Snap Store is documented step by step (snapcraft with the `flutter` plugin, `core22`, strict confinement, the GNOME extension); Flatpak appears only as a link to the community flatpak-flutter tooling for Flathub. Page updated July 31, 2026. [docs.flutter.dev deployment/linux](https://docs.flutter.dev/deployment/linux)
- App size: the official page's only figure is old (Flutter 1.17 demo app on iOS: 5.4 MB compressed, 13.7 MB uncompressed; stale); it recommends measuring with `--analyze-size` and `--split-debug-info`. [docs.flutter.dev app size](https://docs.flutter.dev/perf/app-size) On web, CanvasKit is about 3.75 MB after 3.50's WebParagraph change. [Flutter 3.50](https://flutter.dev/blog/whats-new-in-flutter-3-50)
- Screen readers per platform: TalkBack (Android), VoiceOver (iOS, macOS), Narrator or NVDA (Windows), Orca (Linux); page updated September 29, 2026. [docs.flutter.dev assistive technologies](https://docs.flutter.dev/ui/accessibility/assistive-technologies)
- Linux accessibility: Ubuntu's documentation says "screen reader support is limited in Flutter applications across all Ubuntu releases," including Ubuntu's own App Center, and a bug report says the Flutter-based Ubuntu 25.10 installer's dropdowns are not readable by Orca. [Ubuntu, improve screen reader usability](https://documentation.ubuntu.com/desktop/en/latest/how-to/troubleshoot/improve-screen-reader-usability); [Ubuntu Discourse bug report](https://discourse.ubuntu.com/t/accessibility-flutter-based-ubuntu-25-10-installer-dropdown-menus-are-not-readable-by-orca-manual-disk-partitioning/73970)
- 2026 accessibility additions: Android high contrast and color inversion (3.47), reduce motion and slider semantics (3.50). [Flutter 3.47](https://flutter.dev/blog/whats-new-in-flutter-3-47); [Flutter 3.50](https://flutter.dev/blog/whats-new-in-flutter-3-50)
- Desktop text rendering improved with Impeller's signed distance field text in 3.47. [Flutter 3.47](https://flutter.dev/blog/whats-new-in-flutter-3-47)

### Inferences
- Paid plans: since RevenueCat does not cover Windows or Linux, the simplest uniform model is to sell the plan on the web (Stripe, tied to the better-auth account) and have every app read the plan from the Worker; store purchases on iOS and Android would be added only where store rules require them for digital content.
- Flashcard reminders on Linux would need a different mechanism (a reminder shown when the app opens, or a system-level scheduler), and Windows repeating reminders would be rescheduled one at a time by the app.
- Text-heavy reading with system text scaling: Flutter supports text scaling through `MediaQuery`/`TextScaler`, but the book's em-based sizing would be re-expressed in Dart; I did not find a source on behavior with very large scales on desktop.
- An accessibility-conscious study app should treat Linux screen reader support as a known weakness of Flutter in 2026.

### Gaps
- I did not check the official `in_app_purchase` plugin's platform list, push notifications (firebase_messaging on desktop), Mac App Store submission notes, or Microsoft Store signing details.
- I found no current (2025 or 2026) official baseline for a release app's download size on Android or desktop, and no published startup-time figures for Flutter desktop apps.

## 8. Notable education, reading, or study apps built with Flutter

### Takeaway
Flutter has credible education users (Google Classroom, Knowunity with 8M+ monthly users, and simpleclub, which publishes the KaTeX-port math package), but I found no showcase or write-up of a textbook-style reader in Flutter that renders long chapters with math, wide tables, and diagrams the way the book does.

### Cited Findings
- Google Classroom: showcase case study "Increasing productivity with Flutter" (January 25, 2023, possibly stale). [flutter.dev showcase](https://flutter.dev/showcase)
- Knowunity (study notes platform): "scales to 8+ million monthly active users and speeds up feature delivery with Flutter" (August 3, 2026). [flutter.dev showcase](https://flutter.dev/showcase)
- Sam Labs (coding education, November 5, 2021, stale) and Readalong (listed under Flutter at Google, no description). [flutter.dev showcase](https://flutter.dev/showcase)
- simpleclub.com is the verified publisher of flutter_math_fork, the KaTeX-derived math renderer. [pub.dev flutter_math_fork](https://pub.dev/packages/flutter_math_fork)
- An open-source Flutter ebook app (OpenLeaf) uses the Iridium Reader (an EPUB engine) as a plug-in reader. [gitee mirror of FlutterEbookApp](https://gitee.com/abine/FlutterEbookApp) (unverified mirror)

### Inferences
- simpleclub's ownership of flutter_math_fork suggests a large learning app renders math natively in Flutter, but the package's roughly 19-month gap since its last release suggests the upkeep is light.
- Ebook-style Flutter apps tend to delegate rendering to a web-based or EPUB engine, consistent with question 3: rich HTML content in Flutter usually ends up in a web engine anyway.

### Gaps
- I found no public technical write-up from Knowunity, simpleclub, or Google Classroom on how they render rich content (native widgets vs WebView).

## 9. Overall fit of Flutter for CPA Bear, and the cost to a TypeScript developer

### Takeaway
Flutter is a mature, actively developed choice for mobile and a capable one for desktop in December 2026, and it would give one consistent UI on five platforms. For this particular app, though, its strengths fall on the wrong side: the hardest part (faithful rendering of MDX chapters with KaTeX, Mermaid, wide tables, and custom React components) has no first-party Flutter answer, the math package is stale, WebView support on Windows and Linux is third-party, better-auth support is community-only, RevenueCat skips Windows and Linux, and every component would be rewritten in Dart by a solo TypeScript author.

### Cited Findings
- No official Windows or Linux WebView. [pub.dev webview_flutter](https://pub.dev/packages/webview_flutter); [flutter/flutter issue 182137](https://github.com/flutter/flutter/issues/182137)
- Math renderer last published about May 2025 and tested only on Android. [pub.dev flutter_math_fork](https://pub.dev/packages/flutter_math_fork)
- Official Markdown package discontinued, continued by a community fork. [pub.dev flutter_markdown](https://pub.dev/packages/flutter_markdown)
- HTML renderer actively maintained (December 2026) with table scrolling and SVG. [pub.dev flutter_widget_from_html](https://pub.dev/packages/flutter_widget_from_html)
- Storage (drift), notifications (flutter_local_notifications), and payments (purchases_flutter) all published in December 2026. [drift](https://pub.dev/packages/drift); [flutter_local_notifications](https://pub.dev/packages/flutter_local_notifications); [purchases_flutter](https://pub.dev/packages/purchases_flutter)
- Impeller default on desktop since 3.47; multi-window experimental. [Flutter 3.47](https://flutter.dev/blog/whats-new-in-flutter-3-47)

### Inferences
- Where Flutter would shine: the question, flashcard, and simulation screens (interactive, app-like, data-driven by question ID), offline storage with drift, and a consistent look on all five platforms without browser quirks.
- Where it would cost the most: the textbook reader. Either a large Dart rendering layer that duplicates the site's components and approximates KaTeX and Mermaid, or a WebView reader on five engines through several packages, which undercuts the reason to choose Flutter.
- A reasonable Flutter design, if chosen: the build emits a content pack (per-chapter HTML with TeX and SVG placeholders, per-question JSON, flashcard JSON, simulation JSON, all keyed by uid and question ID, with hashes from `refs.json`); the app renders chapters with flutter_widget_from_html plus custom widget factories, math with pre-rendered SVG, Mermaid as SVG, questions and flashcards as native Dart screens; drift stores attempts by ID and syncs to D1; better_auth_client (or a small hand-written client) with bearer tokens; eventflux for Ask AI.
- For a developer working alone in TypeScript and React with an existing React component library, the Dart rewrite is the dominant cost; Flutter is most defensible if mobile polish matters more than reuse and the author is willing to own two UI codebases.

### Gaps
- No direct 2026 comparison of Flutter against React Native or Tauri for content-heavy apps was gathered here (other researchers cover those frameworks).
