# Tauri 2 for the CPA Bear Book desktop and mobile apps (state as of December 21, 2026)

Scope: Tauri 2 as the shell for one TypeScript/React codebase that ships the textbook (KaTeX, Mermaid, wide tables, journal and statement components), about 9,000 MCQs, task-based simulations, and flashcards to Windows, macOS, Linux, iOS, and Android, with content kept as static files and progress tracked by stable IDs. Mobile gets the most weight. Research method note: GitHub API access was blocked in this session, so star counts, issue counts, and release lists come from web pages, not the API. One page (takazudo-zudo-tauri.pages.dev, a Tauri-specific note on App Store guideline 4.2) could not be fetched because the host is outside this session's allowed network.

## 1. Latest release, platform status, mobile changes in 2025 and 2026, and Tauri 3

### Takeaway
The current stable line is Tauri 2.13 (December 7, 2026), after 2.12 (September 26, 2026), and both releases put most of their platform work into Android; iOS got no named changes in 2.12. Tauri 3.0 exists only as an alpha whose own docs say "Keep production apps on 2.x"; its headline feature, a bundled Chromium (CEF) runtime, is desktop only, so mobile stays on the system webviews either way.

### Cited Findings
- Tauri 2.13 was announced December 7, 2026. Mobile items: a new `RunEvent::ActivityRequested` on Android; a new `app > androidTauriProtocolHostname` setting that serves the app from a custom HTTPS hostname "so autofill services can link credentials through Digital Asset Links" (other custom protocols "still follow `useHttpsScheme`"); the Android back callback is now enabled only when the webview can go back or a `back-button` listener exists, so Android 16+ can play its predictive back animation; contextual mobile plugin calls (`run_mobile_plugin_with_webview`) that pass the presenting `UIViewController` or `Activity` to a plugin. Linux: gtk crates moved to 0.19 to fix an unsoundness advisory, and the post says gtk3-rs "is maintained again"; a new `pacman` bundle target for the AUR; a GStreamer plugin so `asset://` URLs play in audio and video elements. MSRV raised to Rust 1.92. ([Tauri 2.13 blog post](https://v2.tauri.app/blog/tauri-2.13/))
- Tauri 2.12 was released September 26, 2026, and the post calls it "the biggest update so far in the 2.x releases." It dropped Windows 7 (the latest WebView2 installer crashes there), raised the MSRV to 1.90 under a new "stable minus three releases" policy, added `on_permission_request` for webview permission prompts, and says loading pages through dev servers on mobile "should be much faster." Android: the `tauri android init` template moved to Gradle 9 and Kotlin 2, `targetSdk` moved from 36 to 37 (Android 17), minimum Gradle is now 8.13, `$VIDEO` now resolves to the app-specific Movies directory (a migration for existing files), and plugin authors should switch to `consumer-rules.pro`. The post lists no iOS changes. ([Tauri 2.12 blog post](https://v2.tauri.app/blog/tauri-2.12/))
- The Tauri blog's 2025 and 2026 posts are: Announcing Tauri 2.13 (Dec 7, 2026), Announcing Tauri 2.12 (Sep 26, 2026), Tauri Board Elections 2026 (Jun 30, 2026), Tauri Board Elections 2025 (Jun 30, 2025), and Experimental Tauri Verso Integration (Mar 17, 2025). None is a mobile-focused post. ([Tauri blog index](https://v2.tauri.app/blog/))
- Tauri 2 went stable on October 2, 2024; mobile support for iOS and Android first arrived in the v2 beta in early 2024 (pre-2025 history). Wikipedia's infobox lists "v2.10.1, released 4 March 2026" as the latest stable release, which is out of date against the official blog's 2.12 and 2.13 posts. ([Wikipedia: Tauri](https://en.wikipedia.org/wiki/Tauri_(software_framework)); contradicted by [Tauri blog index](https://v2.tauri.app/blog/))
- Tauri 3.0: "Tauri 3.0 is in alpha. Its APIs may still change before the stable release." The page advises "Keep production apps on 2.x," crates are published as `3.0.0-alpha.x` with npm packages under the `next` tag, Rust 1.95+ is required, `tauri migrate` does not yet automate the upgrade, and no stable date is given (page last updated Sep 13, 2026). The runtime becomes pluggable: `tauri-runtime-wry` (system webviews, what every 2.x app uses) or the new `tauri-runtime-cef`, which ships Chromium for "a consistent Chromium version with your app" on Windows, macOS, and Linux. Mobile changes in 3.0 are plumbing: `tauri::android_binding!` moves to `tauri_runtime_wry`, and custom runtimes gain `with_ios_webview`. ([Upgrade to Tauri 3.0 Alpha](https://v3.tauri.app/start/migrate/from-tauri-2/)) Note: the fetch summary of that page also said wry uses "WKWebView on macOS, iOS, and Android," which is an extraction error; Android uses the Android System WebView per [Tauri's webview versions page](https://v2.tauri.app/reference/webview-versions/).
- A third-party gist reports `tauri 3.0.0-alpha.5` and runtime `3.0.0-alpha.6` on October 14, 2026, moving to CEF 152 and 154.5 (secondary, unverified against crates.io). ([gist: kabegame-tauri-runtime-cef](https://gist.github.com/MulverineX/4a26a5d6b20b91856c665655be7ce1eb)) Tauri's CEF docs are reported (search snippet) to warn that the CEF interface offers no API stability. ([Tauri v3 docs: Chromium Embedded Framework](https://v3.tauri.app/develop/cef/))
- Mobile maturity is disputed in 2026 secondary sources: one 2026 tutorial calls mobile "newer and less mature" than desktop, and a May 2026 blog says iOS and Android builds are stable while noting the Tauri team acknowledged that the "mobile as a first-class citizen" promise was overstated (both via search summaries, not primary). ([Rustify tutorial 2026](https://rustify.rs/articles/rust-tauri-v2-desktop-app-tutorial-2026); [TT Lab blog, May 14, 2026](https://ttlab.hopto.org/blog/culture/2026-05-14-tauri-2-rust-webview-desktop-mobile-electron-alternative-deep-dive-2026?lang=en))
- A search snippet of Tauri's own `llms-small.txt` says production-ready mobile apps can be built with the official mobile plugins while mobile "is not the 2.0 core's primary focus" (snippet only; the file was not fetched). ([Tauri llms-small.txt](https://v2.tauri.app/llms-small.txt))
- Security, 2026: CVE-2026-42184 concerns Tauri's `is_local_url()` check, which examined only the first subdomain; INCIBE lists Tauri 2.0 through 2.11.0 on Windows and Android as affected, while Tenable says it is fixed in 2.10.3 (sources conflict). ([NVD CVE-2026-42184](https://nvd.nist.gov/vuln/detail/cve-2026-42184); [INCIBE](https://www.incibe.es/en/incibe-cert/early-warning/vulnerabilities/cve-2026-42184); contradicted by [Tenable](https://www.tenable.com/cve/CVE-2026-42184))
- Minimums reported by a 2026 tutorial: Android 8 (API 26) and a default iOS deployment target of 15.0 (secondary). ([Tech Insider Tauri tutorial](https://tech-insider.org/tauri-tutorial-cross-platform-rust-app-2026/)) Official docs say mobile multi-window needs Android 12L (API 32)+ and iOS 13+. ([Tauri: Multi-Window on Mobile](https://v2.tauri.app/learn/mobile-multiwindow/))

### Inferences
- Tauri does not publish a per-platform stability label; all five platforms are part of the stable 2.x line, but the release cadence and changelogs show desktop and Android getting steady attention and iOS getting little named work in 2.12 and 2.13. For an iOS-heavy audience (CPA candidates skew to iPhones in the U.S.), that is the main risk signal.
- Starting on 2.13 now is safe: Tauri 3 is alpha, its migration is mostly Rust-side type and crate moves, and the CEF option does not touch mobile. A React frontend would be largely unaffected by a later 2 to 3 move.
- Pin Tauri to a version at or after the CVE-2026-42184 fix (2.13 is past both claimed fix points).

### Gaps
- Exact patch version of 2.13 (2.13.0 or later) and the GitHub release list could not be read (GitHub API blocked).
- No official Tauri statement found that grades iOS or Android as "beta" or "stable" separately.
- No official Tauri 3 roadmap or stable date found.

## 2. Webviews per platform and what matters for long text, KaTeX, Mermaid, CSS, scrolling, and gestures

### Takeaway
Tauri renders with each OS's webview: WebView2 (Chromium) on Windows, WKWebView (WebKit) on macOS and iOS, the Android System WebView (Chromium) on Android, and WebKitGTK on Linux. Windows and Android are evergreen Chromium; Apple platforms follow OS updates; Linux is the weak spot, with distro-dependent WebKitGTK versions and documented GPU and scrolling problems.

### Cited Findings
- Windows uses WebView2, which "can update itself, you are guaranteed a relatively recent chromium build on all Windows targets"; Windows 11 includes it, and Tauri's installer ensures it on older Windows. macOS uses the preinstalled WebKit, "considered a core component and is therefore updated with the regular OS updates," but "unsupported macOS versions do not receive WebKit updates." On Android, Tauri does not bundle a WebView, so "the runtime version depends on the device's currently selected WebView provider." On Linux, versions vary by distro and the page says it is "very hard to compile accurate information about WebKitGTK on the various distros," citing examples from webkitgtk 2.20 (Ubuntu 18.04) to 2.36 (Ubuntu 22.04) (that example list is dated). ([Tauri: Webview Versions](https://v2.tauri.app/reference/webview-versions/))
- Linux graphics: on some setups, most often NVIDIA GPUs, WebKitGTK and the driver disagree; Tauri suggests `WEBKIT_DISABLE_DMABUF_RENDERER=1`, which gives up the faster rendering path, and warns against applying it unconditionally. ([Tauri: Linux Graphics Issues](https://v2.tauri.app/develop/debug/linux-graphics/))
- WebKitGTK scrolling regressions are a recurring theme in WebKit's tracker, for example "[GTK] The stutters are back" (a report that stutters fixed in 2.40 returned in a later version, since marked fixed). ([WebKit bug 256756](https://bugs.webkit.org/show_bug.cgi?id=256756)) A search summary also reported a 2026 WebKit bug about stuttering scrolling in WebKitGTK 2.50.5 and a 2023 report of laggy high-resolution wheel scrolling in GTK4 builds; the exact bug IDs were not opened, so treat as leads. ([WebKit bug 258926](https://bugs.webkit.org/show_bug.cgi?id=258926); [WebKit bug 310814](https://bugs.webkit.org/show_bug.cgi?id=310814))
- A team shipping WebRTC video calls moved its Linux build to Tauri's work-in-progress CEF runtime because WebKitGTK did not meet its needs (third-party, 2026). ([Lupyd blog: Why We Ship Chromium](https://blogs.lupyd.com/blog/tauri-webrtc-video-calls-linux-cef/))
- Tauri 3's CEF runtime ships a bundled Chromium on Windows, macOS, and Linux only (alpha). ([Upgrade to Tauri 3.0 Alpha](https://v3.tauri.app/start/migrate/from-tauri-2/))
- A 2026 practitioner write-up notes that WebKit on iOS sometimes behaves differently from Chromium on Android, and that retrofitting mobile into a desktop design hurts (via search summary). ([antore.sk: Tauri 2 in practice, one app on six devices](https://antore.sk/en/blog/tauri-2-jedna-appka-sest-platforiem))
- Tauri 2.13 changed Android back handling so Android 16+ predictive back animations work, relevant to edge-swipe navigation. ([Tauri 2.13 blog post](https://v2.tauri.app/blog/tauri-2.13/))
- Commentary describing the trade-off: an app on Tauri "runs on three different browser engines" (via search summary). ([eltexsoft blog](https://eltexsoft.com/blog/cross-platform-desktop-app-development-you-re-arguing-about-the-wrong-number/))

### Inferences
- The engine mix (Chromium on Windows and Android, WebKit on Apple platforms, WebKitGTK on Linux) is the same mix the cpabear.com site already meets in Chrome, Edge, and Safari, so the Docusaurus-era components (KaTeX CSS, Mermaid SVG, wide tables, `:has()` selectors used by the MCQ styling) should render on Windows, macOS, iOS, and Android with the same caveats the site already handles. Linux is the platform most likely to need extra testing and fallbacks.
- Mermaid renders client-side and is the heaviest rendering task in the book; pre-rendering Mermaid diagrams to static SVG at build time would remove most cross-engine and performance risk in every shell, including Tauri.
- Flashcard swiping is a CSS/JS gesture problem in a webview (pointer events, CSS transforms, `touch-action`), not a native gesture; it can feel smooth on modern devices but will not use native gesture recognizers unless a plugin is written.

### Gaps
- No Tauri-specific benchmark found for long-document scrolling, KaTeX, or Mermaid rendering in WKWebView or Android WebView.
- No source found on swipe-gesture smoothness in Tauri mobile webviews.

## 3. Serving a bundled static frontend, large static content, runtime content updates, and mobile updates

### Takeaway
Tauri serves the built frontend through a custom protocol, whose origin differs by platform (`tauri://localhost` on macOS, iOS, and Linux; `http(s)://tauri.localhost` on Windows and Android). Bundling the website's static output is the normal model, and the asset protocol can serve files the app downloads later. The official updater does not run on iOS or Android; only young community plugins do over-the-air frontend swaps.

### Cited Findings
- Windows and Android webviews cannot serve custom schemes directly, so Tauri uses `http://<scheme>.localhost/` there. ([NVD CVE-2026-42184](https://nvd.nist.gov/vuln/detail/cve-2026-42184)) The `tauri-plugin-localhost` README lists `tauri://localhost` for Linux and macOS and `https://tauri.localhost` for Windows. ([tauri-plugin-localhost README](https://docs.rs/crate/tauri-plugin-localhost/0.1.0)) A Tauri commit shows Windows origin logic building `https://<scheme>.localhost`. ([tauri commit 1730b1a](https://www.github.com/tauri-apps/tauri/commit/1730b1a51d1220e6c6a2eec405a3830cc3878224))
- The scheme choice is configurable: Tauri 2.13 notes that custom protocols other than the new Android hostname setting "still follow `useHttpsScheme`." ([Tauri 2.13 blog post](https://v2.tauri.app/blog/tauri-2.13/)) Tauri 3's mock runtime uses `tauri://localhost`, so tests written against `http://tauri.localhost` on Android must change. ([Upgrade to Tauri 3.0 Alpha](https://v3.tauri.app/start/migrate/from-tauri-2/))
- Tauri's HTTP headers docs show an example `access-control-allow-origin: http://tauri.localhost` and a CSP with `connect-src ipc: http://ipc.localhost`. ([Tauri: HTTP Headers](https://v2.tauri.app/security/http-headers/))
- The asset protocol (`assetProtocol > enable` with a `scope`) serves local files to the webview as `asset://` URLs; 2.13 added a GStreamer plugin so such URLs play in audio and video on Linux. ([Tauri 2.13 blog post](https://v2.tauri.app/blog/tauri-2.13/))
- Some third-party services reject `tauri://localhost` as an allowed origin because of its non-HTTP scheme (Appwrite thread). ([Appwrite thread](https://appwrite.io/threads/1404102736030601256))
- The official updater plugin supports Windows, macOS, and Linux and not Android or iOS. ([plugins-workspace README table](https://github.com/tauri-apps/plugins-workspace); [Tauri: Updater](https://v2.tauri.app/plugin/updater/))
- Community over-the-air frontend update plugins for mobile: `tauri-plugin-hotswap` 0.0.4 (Android and iOS, signed bundles, rollback to embedded assets; its README warns store policies can change); `tauri-plugin-hot-update` (CodePush-style, falls back to embedded assets); `tauri-plugin-ota-self-update` 0.2.0 (self-hosted, update channels, a GitHub Action). All are low-version, young projects (via search summaries of docs.rs pages). ([tauri-plugin-hotswap](https://docs.rs/crate/tauri-plugin-hotswap/0.0.4); [tauri-plugin-hot-update](https://docs.rs/tauri-plugin-hot-update); [tauri-plugin-ota-self-update](https://docs.rs/crate/tauri-plugin-ota-self-update/0.2.0))
- CrabNebula Cloud, a commercial distribution service, can "support auto updates out of the box" (desktop updater flow). ([Tauri: Distribute](https://v2.tauri.app/distribute/))
- The file system plugin's mobile status is unclear: the plugins-workspace README marks `fs` on Android and iOS as "?" ("Unknown/Untested or Planned"), while the plugin index page shows footnoted support on all five platforms (footnote text not retrievable). A 2025 developer found the directory picker not implemented on Android (plugins-workspace issue #933). ([plugins-workspace README](https://github.com/tauri-apps/plugins-workspace); [Tauri plugin index](https://v2.tauri.app/plugin/); [Erik Horton, Oct 5, 2025](https://blog.erikhorton.com/2025/10/05/4-mobile-apps-with-tauri-a-retrospective.html))

### Inferences
- The user's model fits Tauri well: bundle a snapshot of the built content (chapters, MCQ JSON, flashcards, simulations) as the frontend, and track progress in SQLite or the store plugin keyed by `MCQ-REG-00425`-style IDs and page uids. Content updates can be fetched later as static JSON from cpabear.com (or a versioned CDN path) and cached in app storage, read through the asset protocol or plain `fetch`; this avoids native app updates for content.
- Shipping new JavaScript (not just data) on mobile without a store update would depend on an immature community OTA plugin and on store policy; a safer plan is to keep code changes on the store release cycle and make content updates data-only (JSON and HTML fragments rendered by the app's own components).
- Because the app's origin is not `https://cpabear.com`, every remote call from the webview to the Worker is cross-origin: the Worker's CORS policy and better-auth's `trustedOrigins` must list `tauri://localhost`, `http://tauri.localhost`, and `https://tauri.localhost` (or whichever the `useHttpsScheme` setting yields).

### Gaps
- No source found on practical limits or build-time cost of bundling thousands of files (tens of MB) as Tauri frontend assets. My understanding (not verified this session) is that Tauri embeds `frontendDist` assets into the binary at compile time; if so, a large content set would raise compile time and binary size, and downloading content into app data at first launch may be preferable. This should be tested with the real build output.
- No official doc fetched that states the exact default origin per platform for Tauri 2.13 with and without `useHttpsScheme`.

## 4. Plugins relevant to this app, their mobile support, and writing a custom mobile plugin

### Takeaway
Official plugins cover SQL (SQLite), store, HTTP, deep links, local notifications, opener, dialog, OS, biometric, and haptics on iOS and Android. Push notifications, in-app purchases, share sheets, and in-app review exist only as community plugins, mostly from one or two maintainers, and there is no RevenueCat SDK for Tauri. Writing your own mobile plugin is documented and uses Kotlin and Swift, with a thin Rust layer.

### Cited Findings
- Official plugin platform table (README legend: a check means "(Partially) Supported", "?" means "Unknown/Untested or Planned"): sql, store, http, deep-link, notification, opener, os, dialog, clipboard-manager, and upload are marked supported on Windows, macOS, Linux, Android, and iOS; biometric, haptics, barcode-scanner, geolocation, and nfc are marked supported on Android and iOS only; updater is not supported on Android or iOS; fs, stronghold, and websocket are "?" on Android and iOS. ([plugins-workspace README](https://github.com/tauri-apps/plugins-workspace))
- The official plugin index lists 32 plugins (autostart, barcode-scanner, biometric, cli, clipboard-manager, deep-link, dialog, fs, geolocation, global-shortcut, haptics, http, localhost, log, nfc, notification, opener, os, persisted-scope, positioner, process, shell, single-instance, sql, store, stronghold, updater, upload, websocket, window-state, system-tray, window-customization) and a community section that includes tauri-plugin-iap, tauri-plugin-in-app-review, tauri-plugin-sharesheet, tauri-plugin-mobile-sharetarget, tauri-plugin-keep-screen-on, tauri-plugin-widgets, tauri-plugin-auth, and tauri-plugin-ota. ([Tauri plugin index](https://v2.tauri.app/plugin/))
- Community mobile plugins per awesome-tauri: tauri-plugin-auth (iOS authentication with keychain access), tauri-plugin-iap (Android, macOS, iOS, Windows), tauri-plugin-sharesheet (Android Sharesheet and iOS share pane), tauri-plugin-widgets (WidgetKit and AppWidgetManager home-screen widgets), tauri-plugin-keep-screen-on, tauri-plugin-view. ([awesome-tauri](https://github.com/tauri-apps/awesome-tauri))
- In-app purchases: `tauri-plugin-iap` (Choochmeque) has releases up to 0.8.0 on docs.rs; its newer versions use StoreKit 2 on iOS (15.0+), Google Play Billing Library 8.0.0 on Android, the Microsoft Store API on Windows, and StoreKit 2 on macOS (13.0+), with macOS and Windows added in 0.7.0; an early 0.1.6 release was flagged not ready for production. `tauri-plugin-apple-iap` 1.0.0 covers Apple platforms only. No RevenueCat integration for Tauri was found; RevenueCat's SDKs cover Capacitor, Flutter, React Native, and native. (via search summaries) ([tauri-plugin-iap 0.8.0](https://docs.rs/crate/tauri-plugin-iap/0.8.0); [tauri-plugin-iap 0.7.0](https://docs.rs/crate/tauri-plugin-iap/0.7.0); [tauri-plugin-apple-iap](https://docs.rs/crate/tauri-plugin-apple-iap/latest))
- Push notifications (community only): `tauri-plugin-mobile-push` (APNs and FCM, iOS 13+ and Android 7+, npm 0.1.4 with one listed maintainer, iOS bridge via direct `@_cdecl` FFI that bypasses `run_mobile_plugin`); `tauri-plugin-remote-push` 1.0.10 (needs a Firebase project and an Apple push capability); `tauri-plugin-notifications` (Choochmeque: local notifications on desktop and mobile plus FCM/APNs push behind a `push-notifications` feature flag, push on mobile only). ([tauri-plugin-mobile-push](https://github.com/yanqianglu/tauri-plugin-mobile-push); [socket.dev: tauri-plugin-mobile-push-api](https://socket.dev/npm/package/tauri-plugin-mobile-push-api); [tauri-plugin-remote-push](https://docs.rs/crate/tauri-plugin-remote-push/latest); [tauri-plugin-notifications 0.4.6 README](https://docs.rs/crate/tauri-plugin-notifications/0.4.6/source/README.md))
- Deep links: custom schemes (`myapp://`) work on Android and iOS with `appLink: false` and need no hosted files; Universal Links and App Links (`appLink: true`) need verified files on the domain; mobile deep links must be registered in config (no runtime registration); the plugin emits events on macOS, iOS, and Android, while Windows and Linux start a new app instance with the URL as a CLI argument (hence the single-instance plugin). Release 2.4.9 (May 2, 2026) includes "Fix broken iOS custom URL schemes." (via search summary of the docs and changelog) ([Tauri: Deep Linking](https://v2.tauri.app/plugin/deep-linking/); [deep-link release notes](https://v2.tauri.app/release/deep-link/))
- HTTP plugin: requires Rust 1.94+; its `fetch` "tries to be as close and compliant to the" Web Fetch API as possible; forbidden request headers are ignored unless the `unsafe-headers` feature is on; the default permission enables fetch operations "but does not allow explicitly any origins to be fetched," so allowed URLs must be listed in capabilities; it exposes `fetch_read_body` and `fetch_cancel_body` commands. The page does not mention cookies, streaming, or SSE. ([Tauri: HTTP Client](https://v2.tauri.app/plugin/http-client/))
- Writing a mobile plugin: Android code is Kotlin by default (Java allowed) with `@Command` methods taking an `Invoke`; iOS code is a Swift package with `@objc` functions taking `(_ invoke: Invoke)`; native code returns with `invoke.resolve(...)`; permissions are declared in `@TauriPlugin` (Android) or via `checkPermissions`/`requestPermissions` (iOS) and gated by capabilities; lifecycle hooks include `load` and Android's `onNewIntent`; native code emits events with `trigger` and JS listens with `addPluginListener`. Rust is required for the plugin's skeleton (`desktop.rs`, `mobile.rs`, `run_mobile_plugin`), but mobile logic can stay in Kotlin or Swift. ([Tauri: Mobile Plugin Development](https://v2.tauri.app/develop/plugins/develop-mobile/))
- 2.13 added contextual plugin calls that hand plugins the presenting `UIViewController` or `Activity` (useful for StoreKit or sign-in sheets); 2.12 changed plugin ProGuard setup to `consumer-rules.pro`. ([Tauri 2.13 blog post](https://v2.tauri.app/blog/tauri-2.13/); [Tauri 2.12 blog post](https://v2.tauri.app/blog/tauri-2.12/))

### Inferences
- For CPA Bear's core (offline reading, MCQ attempts by ID, flashcard scheduling, local reminders), the official plugins are enough: `sql` or `store` for progress, `http` or webview `fetch` for sync, `notification` for local study reminders, `deep-link` and `opener` for sign-in, `haptics` for flashcard feedback.
- Paid plans are the weakest area: in-app purchases would rest on a community plugin with a single main maintainer and no RevenueCat; a paid plan sold on the web (Stripe on cpabear.com) and recognized in-app by account would avoid store billing code, subject to each store's rules on digital goods (not researched here).
- A solo TypeScript developer would need some Swift and Kotlin (and a little Rust boilerplate) for any capability not covered by a plugin, such as share sheets or widgets if the community ones lapse.

### Gaps
- Maintenance health (commit activity, open issues) of tauri-plugin-iap and the push plugins could not be checked (GitHub API blocked).
- No authoritative source on whether `tauri-plugin-http` streams response bodies incrementally (needed if SSE goes through it).

## 5. Sign-in with better-auth, cookies versus tokens, and SSE or streaming fetch

### Takeaway
There is no official better-auth integration for Tauri; better-auth documents Electron, and two community `better-auth-tauri` plugins implement the usual pattern: OAuth in the system browser, then a deep link back into the app. For a webview whose origin is `tauri://localhost` or `http://tauri.localhost`, the robust choice is better-auth's `bearer()` plugin (token in an Authorization header) rather than cookies. No source found documents SSE in Tauri specifically.

### Cited Findings
- `@daveyplate/better-auth-tauri`: a server plugin `tauri({ scheme: "myapp" })` adds a `/callback/success` endpoint that shows a success page and redirects to the deep link with a meta refresh, and rejects non-deep-link redirect targets; the client (`setupBetterAuthTauri`, `useBetterAuthTauri`, `signInSocial`) opens OAuth in the default system browser and handles the returning link; it needs the deep-link, http, opener, and os plugins, with peer dependencies `better-auth` >= 1.2.7 and `@tauri-apps/api` >= 2.5.0; it uses the Tauri HTTP plugin's fetch on macOS "for proper cookie handling" and standard `fetch` on Linux. Mobile setup is not documented. ([context7 summary of daveyplate/better-auth-tauri](https://context7.com/daveyplate/better-auth-tauri/llms.txt?tokens=10000); [pkgstats: @daveyplate/better-auth-tauri](https://www.pkgstats.com/pkg:@daveyplate/better-auth-tauri))
- `@dreamshive/better-auth-tauri` also uses the system browser with deep-link callbacks and recommends `tauri-plugin-single-instance`, because a deep link opened while the app runs may otherwise open a second window (via search summary). ([pkgstats: @dreamshive/better-auth-tauri](https://www.pkgstats.com/pkg:@dreamshive/better-auth-tauri))
- better-auth's official Electron integration says the app's protocol scheme must be added to `trustedOrigins` and warns that deep-link redirects may not work reliably in certain Linux desktop environments, sandboxed browsers, or when the app is not the default handler for its scheme (via search summary). ([better-auth: Electron Integration](https://better-auth.com/docs/integrations/electron))
- better-auth's `bearer()` plugin lets native clients send the session token in an Authorization header, read from the `set-auth-token` response header; a Capacitor guide recommends exchanging the session for a short-lived one-time token (better-auth's `oneTimeToken` plugin) before redirecting to the app's deep link, rather than putting the session token in the URL (via search summary). ([Capgo: Better Auth in Capacitor apps](https://capgo.app/blog/how-to-use-better-auth-in-capacitor-apps/))
- Deep-link custom schemes work on iOS and Android without hosted files; Universal Links and App Links need `apple-app-site-association` or `assetlinks.json` style verification on the domain. ([Tauri: Deep Linking](https://v2.tauri.app/plugin/deep-linking/))
- Tauri 2.13's `androidTauriProtocolHostname` lets Android autofill (password managers) link credentials to the app's domain through Digital Asset Links, relevant to an in-app email and password form. ([Tauri 2.13 blog post](https://v2.tauri.app/blog/tauri-2.13/))
- Other auth vendors document the same system-browser plus deep-link pattern for native desktop apps (Auth0 with Tauri on DEV; Clerk's OAuth deep links for Electron). ([DEV: Using Auth0 with Tauri](https://dev.to/randomengy/using-auth0-with-tauri-14nl); [Clerk: OAuth deep links](https://clerk.com/docs/guides/configure/auth-strategies/oauth-deep-links))

### Inferences
- Recommended flow for CPA Bear: Google and GitHub sign-in open in the system browser (or `ASWebAuthenticationSession`/Custom Tabs through a small plugin, if wanted), return through a `cpabear://` deep link carrying a one-time token, and the app exchanges it for a bearer token kept in secure storage; email and password can be an in-app form calling the Worker directly. Google blocks OAuth in embedded webviews, so in-webview OAuth is not an option for Google.
- Cookies are likely to be fragile: the app's origin (`tauri://localhost` or `http(s)://tauri.localhost`) is cross-site to `cpabear.com`, so session cookies become third-party cookies, which WKWebView restricts. Bearer tokens avoid this and also suit the Ask AI Worker.
- SSE: the Ask AI Worker streams server-sent events over `fetch`; from the webview this needs CORS headers for the Tauri origins on `/api/ask-ai/*`, and then the webview's native streaming `fetch` (ReadableStream) or `EventSource` should work as in Safari and Chrome. Routing through the HTTP plugin would avoid CORS, but its streaming behavior is not documented.

### Gaps
- No better-auth issue or doc found that documents a working Tauri mobile (iOS or Android) sign-in end to end.
- No source found that tests SSE or streaming `fetch` from a Tauri webview to a remote API.

## 6. App store distribution and Apple guideline 4.2

### Takeaway
Tauri documents every store and Linux format the user would need (App Store for iOS and macOS, Microsoft Store, Google Play, AppImage, deb, RPM, Snap, AUR, Flathub). No documented Tauri-specific App Store rejection was found, but Apple's 4.2 "minimum functionality" rule is a real risk for any webview app that mirrors a website, and forum reports show hybrid apps rejected even after adding native features.

### Cited Findings
- Tauri's distribution docs cover Linux (AppImage, Debian, RPM, Snapcraft, AUR, plus a Flathub page), macOS (App Store, DMG, app bundle), Windows (Microsoft Store, installer), Android (Google Play), iOS (App Store), and CrabNebula Cloud. "Both methods require code signing, and distributing outside the App Store also requires notarization" (macOS), and "Signing is required on most platforms." ([Tauri: Distribute](https://v2.tauri.app/distribute/))
- Tauri 2.13 adds a `pacman` bundle target that produces a `PKGBUILD` and `.SRCINFO` for the AUR. ([Tauri 2.13 blog post](https://v2.tauri.app/blog/tauri-2.13/))
- Apple's App Review Guidelines (4.2) target apps that are mainly repackaged websites; Apple's review page says websites served in an iOS app, web content not formatted for iOS, and limited web interactions do not make a quality app. ([Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/); [Apple: App Review](https://developer.apple.com/distribute/app-review))
- Apple developer forum threads describe 4.2 rejections of webview-based apps, including a hybrid (Capacitor) app rejected again after adding Core Location and sharing, with the reviewer saying such features did not make the experience sufficiently different from web browsing. ([Apple forums: Rejection Guideline 4.2](https://developer.apple.com/forums/thread/835422); [Apple forums: PWA packaged via WebView](https://developer.apple.com/forums/thread/829592))
- A Tauri-specific note on guideline 4.2 exists but could not be fetched here. ([zudo-tauri: app store review 4.2](https://takazudo-zudo-tauri.pages.dev/pj/zudo-tauri/docs/mobile/app-store-review-4-2))
- RevenueCat's guide to App Store rejections discusses 4.2 among common rejection reasons (general, not Tauri). ([RevenueCat: guide to App Store rejections](https://www.revenuecat.com/blog/growth/the-ultimate-guide-to-app-store-rejections))

### Inferences
- The framework choice does not change the 4.2 risk much: Apple judges the experience, not the engine, and Flutter or React Native apps that just show the same textbook text could face the same question. What matters is that the app does things the website does not: full offline use, progress and spaced-repetition scheduling, local study reminders, a phone-first layout, and native-feeling navigation. A Tauri app is more exposed only if it looks like the website inside a frame.
- App Store screenshots and metadata should show app-specific screens (flashcards, progress, offline), not desktop web pages.

### Gaps
- No documented case found of a Tauri iOS app approved or rejected under 4.2, and no list of Tauri apps on the iOS App Store.
- Mac App Store sandboxing specifics for Tauri (entitlements, notarization differences) were not researched in depth.

## 7. Bundle size, memory, and startup compared with Electron, React Native, and Flutter

### Takeaway
On desktop, every measurement found shows Tauri far smaller than Electron (single-digit to tens of MB versus hundreds) with less memory; startup results are mixed. No credible measurement compares Tauri mobile apps with Flutter or React Native.

### Cited Findings
- Hopp's benchmark: Tauri bundle about 8.6 MiB versus Electron 244 MiB; memory about 172 MB versus 409 MB; startup roughly the same (via search summary). ([DEV: Hopp, Tauri vs Electron](https://dev.to/gethopp/tauri-vs-electron-performance-bundle-size-and-the-real-trade-offs-1el4))
- Better Stack: bundles of 57 MB (Tauri), 111 MB (Deno Desktop), 323 MB (Electron), 418 MB (Electrobun). ([Better Stack comparison](https://betterstack.com/community/guides/scaling-nodejs/tauri-vs-electron-vs-deno-vs-electrobun/))
- Tech Insider (2026, weakly sourced): Tauri 2.x versus Electron 34.x cold start 380 ms versus 1,420 ms, idle memory 42 MB versus 168 MB. ([Tech Insider: Tauri vs Electron 2026](https://tech-insider.org/tauri-vs-electron-2026/))
- Generic ranges: Tauri bundles "600KB minimum to typically 2.5-10MB," Electron installers 80 to 150 MB. ([OpenReplay](https://blog.openreplay.com/comparing-electron-tauri-desktop-applications/); [codenote 2026](https://codenote.net/en/posts/cross-platform-dev-tools-comparison-2026/))
- Software Mansion (August 2026) built the same app in Flutter and React Native: on Android, Flutter's download was less than half React Native's and cold-started about twice as fast on budget phones; on iPhone, React Native used two to three times less RAM. ([Software Mansion](https://swmansion.com/blog/we-built-the-same-app-in-flutter-and-react-native-here-s-what-we-found/))
- A DEV post claiming Tauri 2.0 used 34 MB idle versus Flutter's 182 MB has an inconsistent timeline ("Flutter 4.0", "Tauri 2.0 rc.1") and should not be relied on. ([DEV: Tauri 2.0 vs Flutter desktop](https://dev.to/johalputt/comparison-tauri-20-vs-flutter-40-desktop-for-cross-platform-app-performance-5cng))

### Inferences
- For CPA Bear the content (thousands of chapter pages, 9,000 MCQs with explanations, images) will likely outweigh the framework runtime on every platform, so framework size is a minor factor; Tauri's real size advantage is on desktop against Electron.
- On mobile, Tauri's per-ABI native Rust library plus the content is the app size; memory is mostly the system webview, similar to a Capacitor app.

### Gaps
- No measured Tauri iOS or Android app size, memory, or cold-start figures found for 2025 or 2026.

## 8. Developer experience: CLI, hot reload on device, debugging, CI, and Rust needed

### Takeaway
The CLI covers `tauri android dev` and `tauri ios dev` with live frontend reload on simulators and devices (over the network), Safari Web Inspector and Chrome `chrome://inspect` for debugging, and `tauri-action` for CI. Pain points reported in 2025 and 2026 are Rust compile times and disk use, manual cross-device testing, Xcode and Android SDK setup, and an IDE workflow where the CLI must keep running.

### Cited Findings
- `tauri android dev` and `tauri ios dev` run the app; the first run can take "several minutes" while Rust dependencies build. Physical devices load the dev server over the network via `TAURI_DEV_HOST` (same network required; a more secure TUN-address option needs Xcode); `--open` opens Xcode or Android Studio, and "the Tauri CLI process must be running and cannot be killed" meanwhile. iOS asks for local network permission on first run and the app must restart. Debugging: Safari's Develop menu with Web Inspector enabled on the device for iOS; `chrome://inspect` with USB debugging for Android. ([Tauri: Develop](https://v2.tauri.app/develop/))
- Erik Horton (Oct 5, 2025), after four Tauri mobile apps (tested on Mac and Android; iOS not yet): "compiling is where you spend all of your time"; Rust build artifacts filled disk space; UI testing was "a pain point" and manual; frontend tweaks show "in real time" while the app runs; the Android directory picker was missing (issue #933). He would use Tauri again. No store submissions. ([Erik Horton retrospective](https://blog.erikhorton.com/2025/10/05/4-mobile-apps-with-tauri-a-retrospective.html))
- Common mobile pitfalls: putting `gen/` in `.gitignore` (losing signing and permission settings on regeneration), not gating desktop-only APIs with `cfg`, and a missing `NDK_HOME` (via search summary). ([Urhoba: Tauri on Mobile](https://www.urhoba.net/en/post/tauri-mobile-android-ios))
- Tauri 2.12 made mobile dev-server loading "much faster" and moved Android templates to Gradle 9 and Kotlin 2. ([Tauri 2.12 blog post](https://v2.tauri.app/blog/tauri-2.12/))
- CI: Tauri's guide uses `tauri-action` to build and upload desktop releases; a docs mirror describes a `mobile` option that runs `android build` or `ios build` while system dependencies (Xcode, SDKs) must be set up manually; iOS needs a macOS runner; community guides list signing secrets (iOS certificate, provisioning profile; Android keystore) (secondary). ([Tauri: GitHub pipelines](https://v2.tauri.app/it/distribute/pipelines/github); [tauri-action docs mirror](https://docsearch.algolia.com/mcp/docs/repo/tauri-apps/tauri-action); [CrabNebula Cloud: Tauri v2 workflow](https://docs.crabnebula.dev/cloud/ci/tauri-v2-workflow/))
- Rust toolchain floors: Tauri 2.13 MSRV 1.92; 3.0 alpha needs 1.95; the HTTP plugin page says 1.94. ([Tauri 2.13 blog post](https://v2.tauri.app/blog/tauri-2.13/); [Upgrade to Tauri 3.0 Alpha](https://v3.tauri.app/start/migrate/from-tauri-2/); [Tauri: HTTP Client](https://v2.tauri.app/plugin/http-client/))
- Horton used LLMs (Claude Sonnet 4.5, GPT-5) for Rust, JS, and CSS and found them strong across all three. ([Erik Horton retrospective](https://blog.erikhorton.com/2025/10/05/4-mobile-apps-with-tauri-a-retrospective.html))

### Inferences
- A TypeScript developer can build the whole CPA Bear app in React with almost no Rust: official plugins expose JS APIs, and `src-tauri` stays near the template. Rust appears in plugin registration, capability files, and any custom plugin.
- The Docusaurus site cannot be dropped in as is: it is a multi-page static site with a server Worker; the app would be a separate React (for example Vite) SPA that reuses the book's components and reads the static content files. That work is the same for Capacitor or a React Native WebView approach and is independent of Tauri.

### Gaps
- No first-hand 2026 account found of shipping a Tauri app through both App Store and Google Play review with CI signing end to end.

## 9. Production apps, community size, funding, and maintenance health

### Takeaway
Tauri is governed by the Tauri Programme within the Commons Conservancy, holds board elections yearly, and has CrabNebula engineers working on it full time; releases shipped steadily through 2026. Desktop has many real apps; confirmed, well-known Tauri apps on the iOS App Store or Google Play were not found.

### Cited Findings
- "Tauri is governed by the Tauri Foundation within the Dutch non-profit Commons Conservancy." ([Wikipedia: Tauri](https://en.wikipedia.org/wiki/Tauri_(software_framework))) The 2025 board elections post says Tauri has been a programme within the Commons Conservancy for four years; board elections were held again June 30, 2026. ([Tauri blog index](https://v2.tauri.app/blog/))
- Tauri's partnership post with CrabNebula says CrabNebula dedicates full-time engineers to Tauri's development and maintenance and mentions collaborative work with Impierce and Kino AI (undated in the fetched result). ([Tauri: Partnership with CrabNebula](https://v2.tauri.app/blog/partnership-crabnebula/))
- Tauri's site links funding through Open Collective and GitHub Sponsors. ([Tauri 2.12 blog post](https://v2.tauri.app/blog/tauri-2.12/))
- Release cadence in 2026 visible from the blog and Wikipedia: 2.10.1 (Mar 4, 2026), 2.12 (Sep 26, 2026), 2.13 (Dec 7, 2026), with Tauri 3 alpha docs updated Sep 13, 2026. ([Wikipedia: Tauri](https://en.wikipedia.org/wiki/Tauri_(software_framework)); [Tauri blog index](https://v2.tauri.app/blog/); [Upgrade to Tauri 3.0 Alpha](https://v3.tauri.app/start/migrate/from-tauri-2/))
- Directories list many Tauri desktop and mobile apps (openalternative.co collection, AlternativeTo tag), including a screen recorder with about 26,000 GitHub stars that appears to be Cap (inference from snippet). ([openalternative.co Tauri collection](https://openalternative.co/collections/tauri); [AlternativeTo: Tauri tag](https://alternativeto.net/browse/all/?tag=tauri))
- awesome-tauri no longer has an Applications section; it lists guides, templates, and plugins. ([awesome-tauri](https://github.com/tauri-apps/awesome-tauri))
- First-hand mobile reports found were hobby-scale: four Android apps, none published, as of October 2025. ([Erik Horton retrospective](https://blog.erikhorton.com/2025/10/05/4-mobile-apps-with-tauri-a-retrospective.html))

### Inferences
- Project health is good for desktop; the mobile ecosystem is thinner, with key mobile capabilities (push, IAP, share) depending on individual community maintainers. For a solo author, that means owning small Swift and Kotlin plugins if a dependency is abandoned.

### Gaps
- GitHub stars, contributors, and open-issue counts for tauri-apps/tauri and plugins-workspace could not be retrieved (GitHub API blocked in this session).
- No confirmed list of notable Tauri 2 apps shipping on the iOS App Store or Google Play in 2025 or 2026.
- CrabNebula's funding amounts and the partnership date were not found.

## 10. Accessibility: screen readers and system text scaling

### Takeaway
A Tauri app is as accessible as its HTML and the platform webview: VoiceOver and TalkBack read web content as they do in Safari and Chrome. System text scaling is not automatic in the same way on both mobile platforms: iOS WKWebView needs CSS system font keywords or a native bridge for Dynamic Type, while Android WebView scales text with the OS font size by default.

### Cited Findings
- Tauri's accessibility tracking issue (#207, a long-standing proposal, likely pre-2025) says Tauri should exploit the webviews' built-in accessibility; a blind developer in the thread reports Tauri is "basically as accessible as the underlying web view" and native controls such as file dialogs, and asks for programmatic access to accessibility settings, which is not a settled API. ([tauri issue #207](https://github.com/tauri-apps/tauri/issues/207))
- iOS: Dynamic Type in WKWebView works through Apple's CSS system font keywords such as `-apple-system-body`; using a custom font loses Dynamic Type unless the app injects the preferred size from Swift or implements its own font-size control (WebKit bug discussion and developer posts, several pre-2025). ([Use Your Loaf: Dynamic Type with web views](https://useyourloaf.com/blog/using-dynamic-type-with-web-views/); [WebKit bug 187013](https://bugs.webkit.org/show_bug.cgi?id=187013); [Apple forums: WKWebView with dynamic type and custom font](https://developer.apple.com/forums/thread/105571))
- Android: WebView "has always used the font size specified in the OS to scale text"; Chromium shipped a CSS env variable for the OS font scale with initial support on Android. ([blink-dev: Intent to Ship CSS env variable for OS font scale](https://groups.google.com/a/chromium.org/g/blink-dev/c/bZuQAcwcEig); [blink-dev: Android text zoom PSA](https://groups.google.com/a/chromium.org/g/blink-dev/c/rTNCw0lHmZk))
- A 2026 Apple forum thread reports iOS 26 WKWebView rendering the same HTML with a smaller font size (title only seen). ([Apple forums thread 815108](https://developer.apple.com/forums/thread/815108))

### Inferences
- CPA Bear's site already has its own text-size control (80% to 140%) and custom fonts (Source Serif 4, Inter). In a Tauri app on iOS, the simplest path is to keep the in-app slider and seed it from the system Dynamic Type size through a small native call, rather than rely on `-apple-system-body`, which would replace the book's typefaces.
- Semantic HTML, ARIA, and focus management already built for the website (Base UI components, native `<details>`) carry over directly.

### Gaps
- No Tauri-specific VoiceOver or TalkBack testing reports found for 2025 or 2026.
- No source on desktop text scaling (Windows text scale, GTK font scaling) inside Tauri webviews.

## 11. Overall fitness for the CPA Bear Book app (synthesis)

### Takeaway
Tauri 2 fits the content model very well (static files rendered by the same React components, progress keyed by IDs, small desktop installers) and is a strong desktop choice; on mobile it works and is maintained, with Android getting active attention, but it is the least proven of the three candidates on iOS, has no official mobile updater, and leaves push notifications and in-app purchases to small community plugins.

### Cited Findings
- Desktop strengths: evergreen Chromium on Windows, OS WebKit on macOS, small bundles versus Electron, all desktop store and Linux formats documented. ([Tauri: Webview Versions](https://v2.tauri.app/reference/webview-versions/); [Tauri: Distribute](https://v2.tauri.app/distribute/); [DEV: Hopp, Tauri vs Electron](https://dev.to/gethopp/tauri-vs-electron-performance-bundle-size-and-the-real-trade-offs-1el4))
- Linux weakness: distro-dependent WebKitGTK and GPU issues, with Chromium (CEF) only in the Tauri 3 alpha. ([Tauri: Linux Graphics Issues](https://v2.tauri.app/develop/debug/linux-graphics/); [Upgrade to Tauri 3.0 Alpha](https://v3.tauri.app/start/migrate/from-tauri-2/))
- Mobile gaps: updater not supported on Android or iOS; push and IAP only via community plugins; fs on mobile marked "?" in the official table. ([plugins-workspace README](https://github.com/tauri-apps/plugins-workspace); [tauri-plugin-iap](https://docs.rs/crate/tauri-plugin-iap/0.8.0); [tauri-plugin-notifications README](https://docs.rs/crate/tauri-plugin-notifications/0.4.6/source/README.md))
- Mobile activity: 2.12 and 2.13 both shipped notable Android work; 2.12 listed no iOS changes. ([Tauri 2.12 blog post](https://v2.tauri.app/blog/tauri-2.12/); [Tauri 2.13 blog post](https://v2.tauri.app/blog/tauri-2.13/))

### Inferences
- Best use of Tauri for this project: the desktop apps (Windows, macOS, Linux), where it clearly beats Electron and reuses the book's React components and CSS unchanged.
- For mobile, Tauri is viable if the author accepts (a) iOS as the less-exercised platform, (b) writing or adopting small Swift and Kotlin plugins for push, purchases, and share, and (c) the 4.2 review risk shared by all webview shells. A content-reuse alternative worth comparing on mobile is Capacitor (same webview model, larger mobile plugin ecosystem, official RevenueCat and better-auth guides found during this research), which is outside this note's scope.
- One codebase for all five targets is realistic with Tauri because the UI is the same React SPA everywhere; the main per-platform work is layout (phone versus desktop), sign-in deep links, and store packaging.
- Prototype checks before committing: bundle the full content set and measure build time and app size; scroll a long chapter with KaTeX and Mermaid on a mid-range Android phone and an older iPhone; run better-auth sign-in through a deep link on iOS; stream an Ask AI answer over SSE from the app origin.

### Gaps
- No head-to-head study found of Tauri versus Flutter versus React Native for a content-heavy mobile app.
