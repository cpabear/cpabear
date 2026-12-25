import { SITE } from "@/content/store";

// A chapter as the site has it, in a web view. The site hides its navbar,
// sidebar, and footer when <html> has data-app (see "The mobile app" in
// apps/web/src/css/custom.css), which Docusaurus sets from the address before
// the page paints, and its colors the same way.

export type WebPageProps = {
  /** The page's path, with the heading to open at. */
  path: string;
  dark: boolean;
  /** The reader opened a link to another page. */
  onLink: (address: string) => void;
  onLoaded: () => void;
  onFailed: () => void;
  /** The phone ended the page's process, which leaves the view empty. */
  onGone: () => void;
};

export function pageUrl(path: string, dark: boolean): string {
  const [page, heading] = path.split("#");
  const query = `docusaurus-theme=${dark ? "dark" : "light"}&docusaurus-data-app=1`;
  return `${SITE}${page}?${query}${heading ? `#${heading}` : ""}`;
}

export const setMode = (dark: boolean): string =>
  `document.documentElement.setAttribute("data-theme", "${dark ? "dark" : "light"}"); true;`;

/** What the page tells the app. */
export type PageMessage = { ready?: true; link?: string };

/** Runs in the page before its own scripts: sets the size of the text, which
 *  the site reads from this variable, says when the chapter is on the screen,
 *  which can be long before the page has loaded all of its scripts and fonts,
 *  and hands the app every link that leads to another page. */
export const setUp = (scale: number): string => `(function () {
  function tell(message) {
    window.ReactNativeWebView.postMessage(JSON.stringify(message));
  }
  function size() {
    document.documentElement.style.setProperty("--cpab-text-scale", "${scale}");
  }
  if (document.documentElement) size();
  else document.addEventListener("DOMContentLoaded", size);
  // The first frame with the title, and the heading that the address names.
  (function look() {
    var heading = location.hash.slice(1);
    var parsed = document.readyState !== "loading";
    if (document.querySelector("article h1") && (parsed || !heading || document.getElementById(heading))) {
      tell({ ready: true });
    } else requestAnimationFrame(look);
  })();
  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest("a[href]");
    if (!link) return;
    var url = new URL(link.href, location.href);
    if (url.origin === location.origin && url.pathname === location.pathname && url.hash) return;
    event.preventDefault();
    event.stopPropagation();
    tell({ link: url.href });
  }, true);
})(); true;`;
