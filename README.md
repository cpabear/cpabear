# CPA Bear Book

An open-source textbook for CPA exam candidates, published at [cpabear.com](https://cpabear.com). It covers the three Core sections (FAR, AUD, REG) and the three Discipline sections (BAR, ISC, TCP) of the Uniform CPA Examination.

The book follows the 2027 CPA Exam Blueprints, which take effect January 1, 2027. Candidates testing in 2026 can use it too; the [blueprint guide](https://cpabear.com/blueprint/2027) explains the few differences.

The book is in development: pages, sections, and questions can still move, change, or go away, and old links are not kept working until it launches (see "Development Status" in [AGENTS.md](AGENTS.md)).

The site is built with [Docusaurus 3](https://docusaurus.io/) and TypeScript, with KaTeX for math, Mermaid for diagrams, and [Pagefind](https://pagefind.app/) for search.

## Requirements

- Node.js 22 or later (CI and Cloudflare builds use the version in `.node-version`)
- npm (the repository uses `package-lock.json`, so use npm rather than yarn)

## Getting Started

```bash
npm ci            # install the exact dependency versions from package-lock.json
npm run start     # start the dev server at http://localhost:3030
```

Most changes reload automatically while the dev server is running. Search is built from the production output, so it only works after a build.

## Commands

| Command | Purpose |
|---|---|
| `npm run start` | Start the local dev server on port 3030 |
| `npm run build` | Build the production site into `apps/web/build/` and generate the Pagefind search index |
| `npm run serve` | Serve the production build locally |
| `npm run typecheck` | Run TypeScript type checking |
| `npm test` | Run the unit tests of the site, the app, and the shared code |
| `npm run check-questions` | Lint the practice questions and heading IDs |
| `npm run mobile` | Start the mobile app's dev server (see [its README](apps/mobile/README.md)) |
| `npm run clear` | Clear the Docusaurus cache |
| `npx wrangler dev` | Serve the build locally with Cloudflare's routing, including redirects and 404 handling (run after a build) |

Before opening a pull request, run `npm run build && npm run typecheck`. The build fails on broken internal links and anchors, and on missing or repeated page and heading IDs.

## Project Layout

The repository is a monorepo of npm workspaces. Run every command from its root.

| Path | Contents |
|---|---|
| `apps/web/` | The site and its Worker |
| `apps/mobile/` | The Android and iOS app, in React Native with Expo (see [its README](apps/mobile/README.md)) |
| `packages/core/` | TypeScript that the site, the Worker, and the mobile apps share, free of React and browser APIs |
| `videos/` | The video series: each video's script and captions, and the scripts that voice, build, and render them (see [its README](videos/README.md)). Its audio files, `videos/kit/opening.mp3` and the tracks in `videos/music/`, are only for these videos and are not licensed for any other use |
| `wrangler.jsonc` | Cloudflare Workers configuration for production and preview deployments |
| `AGENTS.md` | Conventions for contributors and AI agents, including the AI agent policy |
| `DESIGN.md` | The colors, logo, wordmark, and typefaces |

The site's folder, `apps/web/`. Other paths in this file start there too:

| Path | Contents |
|---|---|
| `docs/<section>/` | Chapter content in Markdown (MDX), one folder per exam section |
| `sidebars.ts` | Sidebar structure for each section |
| `src/components/` | Custom components, including the `JournalEntry` table and the `MultipleChoice` practice question |
| `practice/` | Practice sets: multiple-choice questions kept apart from the book, one file per chapter |
| `simulations/` | Task-based simulations, 80 per exam section (see [its README](apps/web/simulations/README.md)) |
| `flashcards/` | Flashcard decks, one per chapter |
| `src/pages/` | The home page, the textbook's index (`/textbook`), the about page, the changelog (`/changelog`), the account and admin pages, and the 2027 blueprint guide (`/blueprint/2027`) |
| `src/theme/` | Swizzled theme components: `CodeBlock` (journal entries), `Mermaid` (diagram rendering and click-to-enlarge), `SearchBar` (Pagefind), and `MDXComponents` (makes `<MultipleChoice>` available on every page) |
| `plugins/` | Local Docusaurus plugins: stable reference checks and `refs.json` (`book-refs.ts`), the book version (`book-version.ts`), and practice question checks (`remark-multiple-choice.ts`) |
| `static/` | Images, the favicon, `_redirects` for pages that have moved, and `_headers` |
| `retired-refs.json` | Page and heading IDs that were removed, each mapped to its replacement |
| `content/` | Planning material, such as the AICPA blueprint and a topic checklist, and research notes in `content/research/` |
| `worker/` | The Worker behind `/api/*`: sign-in, Ask AI, accounts, and history |
| `docusaurus.config.ts` | Site configuration |

## Licenses and Logos

The source code is under the MIT License ([LICENSE](LICENSE)), and the book's content under CC BY-NC 4.0 ([LICENSE-CONTENT](LICENSE-CONTENT)). Neither covers the CPA Bear name, logo, and bears, or `apps/mobile`. The site's [license page](https://cpabear.com/license) explains the split.

**Other companies' logos.** The book and the videos show the logos of real companies and organizations (`videos/logos/`) for educational purposes only, to identify who an example is about. Names, logos, and trademarks belong to their owners, and neither license covers them. CPA Bear is not affiliated with, sponsored by, or endorsed by any of them.

## Writing Content

The book should read like a book, not a rulebook. Open each chapter by saying what the topic is and why it matters, explain an idea before stating the rule, and follow with a short worked example. Cover what the blueprint tests and leave out the rest.

To add a page, create the Markdown file in the right `docs/<section>/` folder, give it a `uid` in its front matter, run `npm run write-heading-ids`, and add its ID to `sidebars.ts`.

A section can end with a practice question in a `<MultipleChoice>` card, written in the style of the CPA exam, and each chapter closes with a review set of them. The book has about 6,540, split across the exam sections in proportion to their length, and `npm run check-questions` lints them. Every choice needs its own explanation, and every question needs an overall explanation; the build fails without them. See "Practice Questions" in [AGENTS.md](AGENTS.md).

Every chapter and heading has an ID (`far-inventory`, `far-inventory#lower-of-cost-and-net-realizable-value`) that links from the test bank can rely on. After launch an ID will never change or be reused; while the book is in development, IDs may change and nothing needs to be retired. Each build checks the IDs and publishes them, with the current URL and a hash of each section's text, in `/refs.json`. See "Stable References" in [AGENTS.md](AGENTS.md).

[AGENTS.md](AGENTS.md) has the full conventions, including:

- the ```` ```journal ```` code fence for formatted journal entries,
- escaping dollar amounts as `\$1,000` (a bare `$` starts KaTeX math),
- keeping diagrams legible inline: readers can click a diagram to enlarge it, but the content column is only about 860px wide, and
- the character rules: no em dashes or other characters common in AI-generated text, unless a character perfectly fits the surrounding text or is necessary.

## AI Agents

AI coding agents should read [AGENTS.md](AGENTS.md) before making changes; most agents load it automatically. Its AI agent policy applies to everything an agent writes in this repository, including commit messages and pull request descriptions.

## Maintenance Notes

- **Mermaid is pinned to version 11** through `overrides` in the root `package.json`. Mermaid 12 left many diagrams blank after a switch between light and dark mode. Mermaid 13.0.0 fixes that: on January 1, 2027, all 60 diagrams rendered in both modes. But it draws them in a new look, with gray boxes in light mode and purple ones in dark mode, connectors with square corners, and narrower boxes that wrap their labels more. Before removing the pin, restyle the diagrams in `custom.css` to match the rules in AGENTS.md, and look at every one in both modes.
- **Moved pages** need no redirect while the book is in development. After launch, each will need a 301 rule in `static/_redirects` so old links keep working. Until then the file has only comments, and `retired-refs.json` is empty.
- **The version is a date.** The footer shows the date of the commit the site was built from, which on `main` is the latest merge, and each chapter shows when it last changed. Notable changes go on the What's new page (`src/pages/whats-new.md`). See "Versioning" in [AGENTS.md](AGENTS.md).

## Deployment

The site is hosted on [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) as static assets, deployed by Workers Builds (Cloudflare's Git integration). `wrangler.jsonc` holds the configuration.

- **Production:** every push to `main` runs `npm run build`, then `npx wrangler deploy`, which publishes to [cpabear.com](https://cpabear.com). A Redirect Rule in the Cloudflare dashboard sends `www.cpabear.com` to the same page on `cpabear.com`.
- **Previews:** every other branch runs `npm run build`, then `npx wrangler preview`. Cloudflare posts the preview URL as a comment on the pull request and updates it on each push. Preview pages are marked `noindex`.

Pull requests into `main` also run a GitHub Actions build check (`.github/workflows/test-deploy.yml`).

To deploy by hand from a machine logged in with `npx wrangler login`, run `npm run deploy` (production) or `npm run deploy:preview` (a preview for the current branch).
