import { useLocation } from "@docusaurus/router";
import {
  useActiveDocContext,
  useActivePlugin,
} from "@docusaurus/plugin-content-docs/client";

import { STUDY_PATH } from "@cpabear/core/flashcards/address";
import { SESSION_PATH } from "@cpabear/core/practice/session";

/**
 * The doc on screen, a chapter or a practice set (practice/), or undefined
 * on a page outside the docs. Docusaurus's useActiveDocContext(undefined)
 * reads only the default docs plugin, the book's, so this asks the plugin
 * whose path the page is under. Ask AI and the reader settings show on any
 * docs page.
 */
export function useActiveDoc() {
  const plugin = useActivePlugin({ failfast: false });
  return useActiveDocContext(plugin?.pluginId).activeDoc;
}

/** Whether a path is a page's own, with or without a slash at its end. */
export function isAt(pathname: string, page: string): boolean {
  return pathname.replace(/\/+$/, "") === page;
}

/** Whether the page has the book's text or questions on it: a chapter or a
 *  practice set, or a practice session (src/components/Practice) or the
 *  flashcards (src/components/Flashcards), which are not docs pages. Ask AI
 *  and the reader settings show there. */
export function useIsBookPage(): boolean {
  const { pathname } = useLocation();
  const activeDoc = useActiveDoc();
  return Boolean(activeDoc) || isAt(pathname, SESSION_PATH) || isAt(pathname, STUDY_PATH);
}
