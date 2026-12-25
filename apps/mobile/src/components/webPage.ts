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
};

export function pageUrl(path: string, dark: boolean): string {
  const [page, heading] = path.split("#");
  const query = `docusaurus-theme=${dark ? "dark" : "light"}&docusaurus-data-app=1`;
  return `${SITE}${page}?${query}${heading ? `#${heading}` : ""}`;
}

export const setMode = (dark: boolean): string =>
  `document.documentElement.setAttribute("data-theme", "${dark ? "dark" : "light"}"); true;`;

/** Runs in the page before its own scripts: sets the size of the text, which
 *  the site reads from this variable, and hands the app every link that leads
 *  to another page. */
export const setUp = (scale: number): string => `(function () {
  function size() {
    document.documentElement.style.setProperty("--cpab-text-scale", "${scale}");
  }
  if (document.documentElement) size();
  else document.addEventListener("DOMContentLoaded", size);
  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest("a[href]");
    if (!link) return;
    var url = new URL(link.href, location.href);
    if (url.origin === location.origin && url.pathname === location.pathname && url.hash) return;
    event.preventDefault();
    event.stopPropagation();
    window.ReactNativeWebView.postMessage(JSON.stringify({ link: url.href }));
  }, true);
})(); true;`;
