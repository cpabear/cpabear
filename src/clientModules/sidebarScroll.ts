import type { ClientModule } from "@docusaurus/types";

// The docs sidebars list every chapter (see sidebarCollapsible in
// docusaurus.config.ts), and the longest, AUD, runs past the bottom of most
// windows. The desktop sidebar scrolls on its own and opens at the top, so on
// a late chapter the reader could not see where they are. After each page
// change, this scrolls the sidebar just enough to bring the current page's
// link into view, placing it a third of the way down. A link that is already
// visible, such as one the reader just clicked, does not move. The folded
// sidebar beside Ask AI (src/theme/DocRoot/Layout/Sidebar) calls it too, each
// time the reader opens it.

export function revealCurrentLink(): void {
  const link = document.querySelector<HTMLElement>(
    '.theme-doc-sidebar-menu a.menu__link[aria-current="page"]',
  );
  const scroller = link?.closest<HTMLElement>(".thin-scrollbar");
  if (!link || !scroller || scroller.scrollHeight <= scroller.clientHeight) {
    return;
  }
  const linkBox = link.getBoundingClientRect();
  const box = scroller.getBoundingClientRect();
  if (linkBox.top >= box.top && linkBox.bottom <= box.bottom) return;
  scroller.scrollTop += linkBox.top - box.top - box.height / 3;
}

const sidebarScroll: ClientModule = {
  onRouteDidUpdate() {
    // Wait a frame so the sidebar has rendered the new current page.
    requestAnimationFrame(revealCurrentLink);
  },
};

export default sidebarScroll;
