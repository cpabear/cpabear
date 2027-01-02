import { themes as prismThemes } from "prism-react-renderer";
import { existsSync } from "node:fs";
import type { Config, PluginConfig } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import bears from "./plugins/bears";
import bookRefs from "./plugins/book-refs";
import homeContent from "./plugins/home-content";
import practicePages from "./plugins/practice-pages";
import sectionPages from "./plugins/section-pages";
import flashcards from "./plugins/flashcards";
import drawings from "./plugins/drawings";
import figures from "./plugins/figures";
import remarkDrawings from "./plugins/remark-drawings";
import remarkPictures from "./plugins/remark-pictures";
import remarkRealExamples from "./plugins/remark-real-examples";
import remarkMultipleChoice from "./plugins/remark-multiple-choice";
import remarkQuestionIds from "./plugins/remark-question-ids";
import remarkSql from "./plugins/remark-sql";
import remarkPracticeAnswers from "./plugins/remark-practice-answers";
import remarkPracticeSet from "./plugins/remark-practice-set";
import rehypeInlineSql from "./plugins/rehype-inline-sql";
import rehypeSectionCodes from "./plugins/rehype-section-codes";
import { getBookVersion, hasFullGitHistory } from "./plugins/book-version";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// The book's version is the date of the commit being built, which on main is
// the latest merge (see plugins/book-version.ts). It is in customFields and
// in refs.json.
const bookVersion = getBookVersion();
const repository = "https://github.com/cpabear/cpabear";

// The practice sets: multiple-choice questions kept apart from the book,
// one set for each chapter, in practice/ with the same paths as the
// chapters in docs/, served at /practice/<section>/... (see "Practice
// Sets" in AGENTS.md). They are docs pages like the chapters, so Ask AI
// and the reader settings work on them, with sidebars made from the
// book's (sidebars-practice.ts). Each question is labeled "Question 1",
// "Question 2", ... through its set. remarkPracticeSet wraps the set, so it
// can show as a test on a screen like the exam's. Left out until practice/
// exists.
const practiceSets: PluginConfig = [
  "@docusaurus/plugin-content-docs",
  {
    id: "practice",
    path: "practice",
    routeBasePath: "practice",
    sidebarPath: "./sidebars-practice.ts",
    sidebarCollapsible: false,
    showLastUpdateTime: hasFullGitHistory(),
    remarkPlugins: [
      remarkMath,
      remarkDrawings,
      [remarkMultipleChoice, { label: "Question" }],
      remarkQuestionIds,
      remarkPracticeSet,
    ],
    rehypePlugins: [rehypeKatex, rehypeSectionCodes, rehypeInlineSql],
  },
];

// The stylesheets that load with their code: the exam view's own and its
// typefaces, and the privacy banner's.
const isLazyStyle = (module: { identifier(): string }): boolean =>
  /[\\/](components[\\/]Exam|@fontsource|vanilla-cookieconsent|components[\\/]SiteData)[\\/]/.test(
    module.identifier(),
  );

const config: Config = {
  title: "CPA Bear",
  tagline: "Make the CPA exam bear-able",

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
    // The v4 flag turns on every Docusaurus Faster option except the one
    // turned off here. The SWC HTML minifier's native addon must unpack itself
    // into a cache folder that no other user can write to, a check that fails
    // on Cloudflare's build machines. Docusaurus falls back to
    // html-minifier-terser.
    faster: {
      swcHtmlMinimizer: false,
    },
  },

  // Production URL. The site is deployed to Cloudflare Workers (see wrangler.jsonc).
  url: "https://cpabear.com",
  baseUrl: "/",
  customFields: {
    bookVersion,
  },
  trailingSlash: false, // Don't add a trailing slash to the end of URLs

  onBrokenLinks: "throw",
  // Links to a heading that does not exist fail the build too. Headings have
  // fixed IDs (see "Stable References" in AGENTS.md).
  onBrokenAnchors: "throw",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          routeBasePath: "textbooks", // /textbooks/far/..., under the page with the six books (src/pages/textbooks.tsx)
          sidebarPath: "./sidebars.ts",
          // Show the whole table of contents: every part stays open, and its
          // label is a heading rather than a toggle (styled in custom.css).
          sidebarCollapsible: false,
          // "Last updated on ..." under each chapter, from git history. Left
          // off when the clone is shallow, where the dates would be wrong (see
          // scripts/fetch-git-history.mjs).
          showLastUpdateTime: hasFullGitHistory(),
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          // editUrl: "https://github.com/cpabear/cpabear/",
          // remarkMultipleChoice turns <MultipleChoice> questions into the parts
          // their component reads, and checks them; remarkQuestionIds turns
          // the ID comments on open-ended questions and exercises into anchors;
          // remarkPracticeAnswers moves each open-ended question's answer
          // under it, as a <PracticeQuestion>. rehypeSectionCodes sets the
          // sections' codes (FAR, AUD, ...) in their own typeface, and
          // rehypeInlineSql colors the SQL in the text of the SQL chapters.
          // remarkDrawings draws the `drawing` fences, remarkRealExamples
          // finds the logos of the real examples, and remarkPictures sets the
          // pictures beside the text.
          remarkPlugins: [
            remarkMath,
            remarkDrawings,
            remarkSql,
            remarkRealExamples,
            remarkPictures,
            remarkMultipleChoice,
            remarkQuestionIds,
            remarkPracticeAnswers,
          ],
          rehypePlugins: [rehypeKatex, rehypeSectionCodes, rehypeInlineSql],
        },
        pages: {
          remarkPlugins: [remarkDrawings],
          rehypePlugins: [rehypeSectionCodes],
        },
        blog: false,
        // Each page's date in sitemap.xml, from git history, so search engines
        // read again what changed. Left off when the clone is shallow. Google
        // ignores the other two fields.
        sitemap: {
          lastmod: hasFullGitHistory() ? "date" : null,
          changefreq: null,
          priority: null,
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  stylesheets: [
    "https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,100..900&display=swap",
    // Body text (see --cpab-font-body in src/css/custom.css)
    "https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400..700;1,8..60,400..700&display=swap",
    // Monospace text: code, SQL queries, and logs (see --ifm-font-family-monospace in src/css/custom.css)
    "https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,400..600;1,400..600&display=swap",
    // The wordmark and the exam sections' codes (.cpab-wordmark and .cpab-code
    // in src/css/custom.css).
    // TODO: load only their letters, 8 KB (TODO.md has the link). For now, this
    // is all of Archivo, to try it on other text: every width (62% to 125%),
    // weight, and letter, about 90 KB for Latin.
    "https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&display=swap",
    {
      href: "https://cdn.jsdelivr.net/npm/katex@0.16.47/dist/katex.min.css",
      type: "text/css",
      integrity:
        "sha384-nH0MfJ44wi1dd7w6jinlyBgljjS8EJAh2JBoRad8a3VDw2K69vfaaqm4WnR+gXtA",
      crossorigin: "anonymous",
    },
  ],

  headTags: [
    // Favicons: the 3D logo bear from the navbar. Browsers that take SVG
    // favicons use favicon.svg, which holds the light and dark logos and
    // shows the dark one (the hat with a light rim) when the system is in
    // dark mode; others use favicon.ico. The ICO link carries sizes="32x32"
    // so Chrome prefers the SVG. (Docusaurus's own `favicon` option is unset,
    // because it adds an ICO link without sizes.)
    {
      tagName: "link",
      attributes: { rel: "icon", href: "/img/favicon.ico", sizes: "32x32" },
    },
    {
      tagName: "link",
      attributes: {
        rel: "icon",
        href: "/img/favicon.svg",
        type: "image/svg+xml",
      },
    },
    {
      tagName: "link",
      attributes: {
        rel: "apple-touch-icon",
        href: "/img/apple-touch-icon.png",
      },
    },
    // Apply the reader's saved text size, question setting, and Ask AI
    // setting before the page paints, so chapter text does not jump and
    // hidden buttons do not flash after hydration. Keep the keys and values
    // in sync with src/components/ReaderSettings. On a practice set (its
    // docs plugin is a class on <html>), hide the page when it is about to
    // open in the exam view; keep that in sync with
    // src/components/Practice/settings.ts.
    {
      tagName: "script",
      attributes: {},
      // Accepts the slider's stops (0.8 to 1.4) and the earlier presets.
      innerHTML:
        "(function(){try{var s=localStorage.getItem('cpabear-text-size');" +
        "var v={small:0.9,large:1.1,xlarge:1.3}[s]||parseFloat(s);" +
        "if(v>=0.8&&v<=1.4&&v!==1){" +
        "document.documentElement.style.setProperty('--cpab-text-scale',String(v));}" +
        "if(localStorage.getItem('cpabear-questions')==='hidden'){" +
        "document.documentElement.setAttribute('data-questions','hidden');}" +
        "if(localStorage.getItem('cpabear-ask-ai')==='off'){" +
        "document.documentElement.setAttribute('data-ask-ai','off');}" +
        "if(document.documentElement.classList.contains('plugin-id-practice')&&" +
        "(((history.state||{}).state||{}).practiceView||" +
        "localStorage.getItem('cpabear-practice-view'))!=='book'){" +
        "document.documentElement.setAttribute('data-practice-view','exam');}" +
        "if(localStorage.getItem('cpabear-exam-look')!=='book'){" +
        "document.documentElement.setAttribute('data-exam-look','exam');}" +
        "}catch(e){}})();",
    },
  ],

  // Centers wide chapter tables and indents narrow ones, and scrolls the
  // sidebar to the current page (see each module)
  clientModules: [
    "./src/clientModules/tableLayout.ts",
    "./src/clientModules/katexScroll.ts",
    "./src/clientModules/sidebarScroll.ts",
    "./src/clientModules/history.ts",
    "./src/clientModules/siteData.ts",
  ],

  plugins: [
    // The practice sets (above)
    ...(existsSync("practice") ? [practiceSets] : []),
    // Checks page uids and heading IDs, and writes refs.json and the /ref/
    // redirects for the test bank
    bookRefs,
    // Real questions and counts from the chapters, for the home page.
    homeContent,
    // /far to /tcp, each exam section's own page.
    sectionPages,
    // /practice and /practice/<section>, which the Practice menu opens.
    practicePages,
    // /flashcards, /flashcards/<section>, and /flashcards/study (see
    // "Flashcards" in AGENTS.md).
    flashcards,
    // The look and the pictures of the chapters' drawings, which the videos
    // share.
    drawings,
    // /admin/figures: every drawing and diagram in the chapters, for admins.
    figures,
    // /admin/bears: every bear illustration, with where each is used, for admins.
    bears,
    // The stylesheets of the exam view (src/components/Exam) and the privacy
    // banner (src/components/SiteData) load with their code. Docusaurus puts
    // every other stylesheet in one file, which each page loads, and the
    // exam's alone would add about a quarter to it.
    () => ({
      name: "lazy-styles",
      configureWebpack(_config, isServer) {
        if (isServer || process.env.NODE_ENV !== "production") return;
        return {
          optimization: {
            splitChunks: {
              cacheGroups: { styles: { test: (module: { identifier(): string }) => !isLazyStyle(module) } },
            },
          },
        } as object;
      },
    }),
    // SQLite, which the runnable SQL (src/components/SqlBlock) loads with the
    // first run, goes with the site's other files rather than at its root.
    () => ({
      name: "sqlite-file",
      configureWebpack: () => ({
        module: {
          rules: [
            { test: /sqlite3\.wasm$/, type: "asset/resource", generator: { filename: "assets/files/[name]-[contenthash][ext]" } },
          ],
        },
      }),
    }),
    // During `npm run start`, send /api (Ask AI and sign-in) to the Worker
    // running under `npx wrangler dev` on port 8787, and /ask-ai-context
    // (the book's text for Ask AI, from the last build), which only the
    // build has. See "Ask AI" in AGENTS.md. Builds are unaffected.
    () => ({
      name: "ask-ai-dev-proxy",
      configureWebpack(_config, isServer) {
        if (isServer || process.env.NODE_ENV === "production") return;
        // webpack's types leave out devServer, which Docusaurus merges into
        // the dev server's options.
        return {
          devServer: {
            proxy: [{ context: ["/api", "/ask-ai-context"], target: "http://localhost:8787" }],
          },
        } as object;
      },
    }),
  ],

  themes: ["@docusaurus/theme-mermaid"],
  markdown: {
    mermaid: true,
  },

  themeConfig: {
    // The image link previews show, 1200 by 630: the 3D logo bear and what is
    // free (brand/social-card.html is its source, see DESIGN.md).
    image: "img/social-card.png",
    // The site's name in link previews.
    metadata: [
      { property: "og:site_name", content: "CPA Bear" },
      { property: "og:type", content: "website" },
    ],
    colorMode: {
      respectPrefersColorScheme: true,
    },
    // No announcement bar for now. For a change every reader should see,
    // add `announcementBar` here with a new `id`, the lemon highlight
    // (backgroundColor "#fef925") and dark text (textColor "#1c1e21"), and
    // isCloseable; custom.css and src/theme/AnnouncementBar keep its styles.
    mermaid: {
      // One theme for both color modes: every color is a CSS variable that
      // src/css/custom.css sets, so a switch of modes recolors the diagrams
      // without drawing them again.
      theme: { light: "neutral", dark: "neutral" },
      options: {
        themeVariables: {
          // The body serif. Mermaid sizes nodes by measuring labels in this
          // font, so it is set here rather than in the CSS.
          fontFamily:
            '"Source Serif 4", Georgia, Cambria, "Times New Roman", serif',
        },
        flowchart: {
          // Curved lines, labels up to 220px wide before they wrap, and
          // nodes as narrow as their labels (Mermaid 13's own defaults are
          // right angles, 120px, and at least 120px).
          curve: "basis",
          wrappingWidth: 220,
          minNodeWidth: 0,
        },
      },
    },
    navbar: {
      // The logo bear (static/img/cpabear-logo-3d.webp, the beam diagram's
      // bear on its broomstick), with the wordmark beside it, as on the
      // sign-in pages (src/theme/Navbar/Logo). The dark-mode copy gives its
      // black hat a light rim, so the hat stands out from the dark page. The
      // image has no alt text, since the link has a name of its own.
      logo: {
        alt: "",
        src: "img/cpabear-logo-3d.webp",
        srcDark: "img/cpabear-logo-3d-dark.webp",
        width: 40,
        height: 40,
      },
      items: [
        // Three links in the middle of the navbar, and the phone drawer's menu.
        // Each opens the page that leads to all six exam sections, and is
        // marked while the reader is anywhere in its part of the site.
        {
          label: "Textbooks",
          to: "/textbooks",
          position: "left",
          activeBaseRegex: "^/textbooks(/|$)",
        },
        {
          label: "Practice",
          to: "/practice",
          position: "left",
          activeBaseRegex: "^/practice(/|$)",
        },
        {
          label: "Flashcards",
          to: "/flashcards",
          position: "left",
          activeBaseRegex: "^/flashcards(/|$)",
        },
        // Reader settings: text size, light or dark mode, and whether practice
        // questions and Ask AI show (src/components/ReaderSettings). Only on
        // book pages.
        {
          type: "custom-readerSettings",
          position: "right",
        },
        // Search (src/theme/SearchBar), named here so the Ask AI toggle can
        // follow it.
        {
          type: "search",
          position: "right",
        },
        // The Ask AI toggle, at the right end: opens and closes the chat
        // panel (src/components/AskAI).
        {
          type: "custom-askAi",
          position: "right",
        },
        // The light and dark pill, then Sign in or the account menu, after
        // Dataslope's header (src/components/SiteNav). On phones the pill is
        // in the drawer's header and the account at the end of its menu.
        {
          type: "custom-themePill",
          position: "right",
        },
        {
          type: "custom-account",
          position: "right",
        },
      ],
      hideOnScroll: true,
    },
    // Three columns (src/theme/Footer/Layout): the 3D logo bear, the wordmark,
    // and icons for the project's pages elsewhere, such as GitHub, which are
    // listed there, then these two link columns.
    footer: {
      style: "light",
      logo: {
        alt: "CPA Bear",
        src: "img/cpabear-logo-3d.webp",
        srcDark: "img/cpabear-logo-3d-dark.webp",
        href: "/",
        height: 24,
      },
      links: [
        {
          title: "Study",
          items: [
            { label: "Textbooks", to: "/textbooks" },
            { label: "Practice", to: "/practice" },
            { label: "Flashcards", to: "/flashcards" },
            { label: "CPA Exam Blueprints 2027", to: "/blueprint/2027" },
            { label: "Find a question", to: "/question" },
          ],
        },
        {
          title: "Project",
          items: [
            { label: "About", to: "/about" },
            { label: "License", to: "/license" },
            { label: "Terms of Service", to: "/terms" },
            { label: "Privacy Policy", to: "/privacy" },
            // Opens the reader's choices (src/components/SiteData/consent.ts).
            {
              html: '<button type="button" class="footer__link-item" data-privacy-choices>Privacy choices</button>',
            },
            { label: "Brand guidelines", to: "/brand" },
          ],
        },
      ],
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
