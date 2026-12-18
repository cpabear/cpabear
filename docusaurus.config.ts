import { themes as prismThemes } from "prism-react-renderer";
import { chmodSync, existsSync, mkdirSync, statSync } from "node:fs";
import { readdir, rm, stat } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import type { Config, PluginConfig } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import bookRefs from "./plugins/book-refs";
import homeContent from "./plugins/home-content";
import practicePages from "./plugins/practice-pages";
import flashcards from "./plugins/flashcards";
import bearGallery from "./plugins/bear-gallery";
import illustrationStyles from "./plugins/illustration-styles";
import remarkMultipleChoice from "./plugins/remark-multiple-choice";
import remarkQuestionIds from "./plugins/remark-question-ids";
import remarkPracticeAnswers from "./plugins/remark-practice-answers";
import { getBookVersion, hasFullGitHistory } from "./plugins/book-version";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// The book's version is the date of the commit being built, which on main is
// the latest merge (see plugins/book-version.ts). It is in customFields and
// in refs.json.
const bookVersion = getBookVersion();
const repository = "https://github.com/cpabear/cpabear";

// Docusaurus minifies each page's HTML with @swc/html, a native addon that
// unpacks itself into a cache folder. It uses the folder only when no other
// user can write to it or to any folder above it, and on Cloudflare's build
// machines the default folders fail that check, so it fails to load. Give it
// a private folder in .docusaurus instead. If it still cannot load,
// Docusaurus minifies with html-minifier-terser, which takes about 6 seconds
// longer and leaves the pages about 7% larger. See "Build time and caches"
// in AGENTS.md.
function swcHtmlMinifierLoads(): boolean {
  const folder = process.env.SWC_NATIVE_BINDING_CACHE || resolve(".docusaurus/swc-native");
  try {
    if (!process.env.SWC_NATIVE_BINDING_CACHE) {
      mkdirSync(folder, { recursive: true, mode: 0o700 });
      chmodSync(folder, 0o700);
      process.env.SWC_NATIVE_BINDING_CACHE = folder;
    }
    require("@swc/html");
    return true;
  } catch (error) {
    // Docusaurus reads the config more than once; warn the first time.
    if (!process.env.CPABEAR_SWC_HTML_WARNED) {
      process.env.CPABEAR_SWC_HTML_WARNED = "1";
      console.warn(
        `[swc html] The SWC HTML minifier did not load, so pages are minified with html-minifier-terser: ${(error as Error).message}. ${openFolderAbove(folder)}`,
      );
    }
    return false;
  }
}

// Names the first folder at or above `folder` that another user could write
// to, the check that keeps the SWC addon from loading, for the warning above.
function openFolderAbove(folder: string): string {
  const uid = process.getuid?.() ?? -1;
  for (let dir = folder; ; dir = dirname(dir)) {
    try {
      const { mode, uid: owner } = statSync(dir);
      const sticky = (mode & 0o1000) !== 0 && owner === 0;
      const open = (mode & 0o022) !== 0 || (owner !== uid && owner !== 0);
      if (open && !sticky) {
        return `${dir} is mode ${(mode & 0o7777).toString(8)} and owned by uid ${owner}; the build runs as uid ${uid}.`;
      }
    } catch {
      // A folder that cannot be read is skipped.
    }
    if (dirname(dir) === dir) return `No folder above ${folder} looks writable by another user.`;
  }
}

// The practice sets: multiple-choice questions kept apart from the book,
// one set for each chapter, in practice/ with the same paths as the
// chapters in docs/, served at /practice/<section>/... (see "Practice
// Sets" in AGENTS.md). They are docs pages like the chapters, so Ask AI
// and the reader settings work on them, with sidebars made from the
// book's (sidebars-practice.ts). Each question is labeled "Question 1",
// "Question 2", ... through its set. Left out until practice/ exists.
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
      [remarkMultipleChoice, { label: "Question" }],
      remarkQuestionIds,
    ],
    rehypePlugins: [rehypeKatex],
  },
];

const config: Config = {
  title: "CPA Bear",
  tagline: "Make the CPA exam bear-able",

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
    // The v4 flag turns on every Docusaurus Faster option. The SWC HTML
    // minifier stays on only where it loads (see swcHtmlMinifierLoads).
    faster: {
      swcHtmlMinimizer: swcHtmlMinifierLoads(),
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
          routeBasePath: "/", // Serve the docs at the site's root,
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
          // under it, as a <PracticeQuestion>
          remarkPlugins: [
            remarkMath,
            remarkMultipleChoice,
            remarkQuestionIds,
            remarkPracticeAnswers,
          ],
          rehypePlugins: [rehypeKatex],
        },
        blog: false,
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
    // in sync with src/components/ReaderSettings.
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
        "}catch(e){}})();",
    },
  ],

  // Centers wide chapter tables and indents narrow ones, and scrolls the
  // sidebar to the current page (see each module)
  clientModules: [
    "./src/clientModules/tableLayout.ts",
    "./src/clientModules/sidebarScroll.ts",
    "./src/clientModules/history.ts",
  ],

  plugins: [
    // The practice sets (above)
    ...(existsSync("practice") ? [practiceSets] : []),
    // Checks page uids and heading IDs, and writes refs.json and the /ref/
    // redirects for the test bank
    bookRefs,
    // Real questions and counts from the chapters, for the home page.
    homeContent,
    // /practice and /practice/<section>, which the Practice menu opens.
    practicePages,
    // /flashcards and a deck for each chapter (a prototype; see "Flashcards"
    // in AGENTS.md).
    flashcards,
    // /dev/bears: the illustrations in brand/bears, for browsing while working
    // on the book.
    bearGallery,
    // /dev/illustration-styles: sample illustration styles, for choosing one
    // for the book's pictures.
    illustrationStyles,
    // Keep Rspack's persistent cache in .docusaurus/rspack-cache instead of
    // node_modules/.cache/rspack. Cloudflare's build cache saves both folders
    // but restores them before `npm clean-install`, which deletes
    // node_modules, so only this one is still there when the build runs.
    // See "Build time and caches" in AGENTS.md.
    (context) => {
      const folder = join(context.generatedFilesDir, "rspack-cache");
      const started = Date.now();
      return {
        name: "rspack-cache-folder",
        configureWebpack(config) {
          // webpack's types do not know Rspack's persistent cache.
          const cache = (config.experiments as { cache?: unknown } | undefined)?.cache;
          if (cache && typeof cache === "object" && "type" in cache && cache.type === "persistent") {
            Object.assign(cache, { storage: { type: "filesystem", directory: folder } });
          }
          return {};
        },
        // In CI (Workers Builds and GitHub Actions set CI), delete the caches
        // this build did not write, which an earlier Docusaurus version or
        // set of swizzled components left behind (Rspack starts a new folder
        // for each), so the saved cache does not grow. Each build rewrites
        // its folders' storage_meta. Local builds keep the dev server's.
        async postBuild() {
          if (!process.env.CI) return;
          const entries = await readdir(folder, { withFileTypes: true }).catch(() => []);
          for (const entry of entries) {
            if (!entry.isDirectory() || entry.name.startsWith(".")) continue;
            const meta = await stat(join(folder, entry.name, "storage_meta")).catch(() => null);
            if (!meta || meta.mtimeMs < started) {
              await rm(join(folder, entry.name), { recursive: true, force: true });
              console.log(`[rspack cache] Deleted unused cache ${entry.name}`);
            }
          }
        },
      };
    },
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
    // The image link previews show: the wordmark on white, 1200 by 630
    // (brand/ has the source, see DESIGN.md)
    image: "img/social-card.png",
    colorMode: {
      respectPrefersColorScheme: true,
    },
    // No announcement bar for now. For a change every reader should see,
    // add `announcementBar` here with a new `id`, the lemon highlight
    // (backgroundColor "#fef925") and dark text (textColor "#1c1e21"), and
    // isCloseable; custom.css and src/theme/AnnouncementBar keep its styles.
    mermaid: {
      theme: { light: "neutral", dark: "dark" },
      options: {
        themeVariables: {
          // The body serif. Mermaid sizes nodes by measuring labels in this
          // font, so it must match the CSS (src/css/custom.css).
          fontFamily:
            '"Source Serif 4", Georgia, Cambria, "Times New Roman", serif',
        },
      },
    },
    navbar: {
      // A trial of the 3D logo bear (static/img/cpabear-logo-3d.webp, the
      // beam diagram's bear on its broomstick), with the book's name beside
      // it, as on the sign-in pages. The dark-mode copy gives its black hat
      // a light rim, so the hat stands out from the dark page. The image has
      // no alt text, since the name beside it already names the link.
      title: "CPA Bear",
      logo: {
        alt: "",
        src: "img/cpabear-logo-3d.webp",
        srcDark: "img/cpabear-logo-3d-dark.webp",
        width: 40,
        height: 40,
      },
      items: [
        // Two menus in the middle of the navbar, Textbook and Practice, each
        // listing the six exam sections by code and name
        // (src/components/SiteNav/SectionLink.tsx). They open on hover on
        // desktop and fold open in the phone drawer.
        {
          type: "dropdown",
          label: "Textbook",
          position: "left",
          className: "navbar-section-menu",
          items: [
            { type: "custom-sectionLink", section: "far", kind: "textbook" },
            { type: "custom-sectionLink", section: "aud", kind: "textbook" },
            { type: "custom-sectionLink", section: "reg", kind: "textbook" },
            { type: "custom-sectionLink", section: "bar", kind: "textbook" },
            { type: "custom-sectionLink", section: "isc", kind: "textbook" },
            { type: "custom-sectionLink", section: "tcp", kind: "textbook" },
          ],
        },
        {
          type: "dropdown",
          label: "Practice",
          position: "left",
          className: "navbar-section-menu",
          items: [
            { type: "custom-sectionLink", section: "far", kind: "practice" },
            { type: "custom-sectionLink", section: "aud", kind: "practice" },
            { type: "custom-sectionLink", section: "reg", kind: "practice" },
            { type: "custom-sectionLink", section: "bar", kind: "practice" },
            { type: "custom-sectionLink", section: "isc", kind: "practice" },
            { type: "custom-sectionLink", section: "tcp", kind: "practice" },
          ],
        },
        // A trial of other designs for the sections in the phone drawer, in
        // place of the two menus there (src/components/SiteNav/DrawerSections).
        // Shows nothing on desktop.
        {
          type: "custom-drawerSections",
          position: "left",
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
    // Three columns (src/theme/Footer/Layout): the 3D logo bear and the
    // book's name, then these two link columns.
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
          title: "Book",
          items: [
            { label: "CPA Exam Blueprints 2027", to: "/blueprint/2027" },
            { label: "Changelog", to: "/changelog" },
            { label: "Find a question", to: "/question" },
          ],
        },
        {
          title: "Project",
          items: [
            { label: "About", to: "/about" },
            { label: "License", to: "/license" },
            { label: "GitHub", href: repository },
            { label: "Bear illustrations", to: "/dev/bears" },
            { label: "Illustration styles", to: "/dev/illustration-styles" },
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
