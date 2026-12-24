import { useLocation } from "@docusaurus/router";
import {
  useActiveDocContext,
  useActivePlugin,
} from "@docusaurus/plugin-content-docs/client";

import { SESSION_PATH } from "./Practice/session";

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

/** Whether the page has the book's text or questions on it: a chapter, a
 *  practice set, or a practice session (src/components/Practice), which is
 *  not a docs page. Ask AI and the reader settings show there. */
export function useIsBookPage(): boolean {
  const { pathname } = useLocation();
  const activeDoc = useActiveDoc();
  return Boolean(activeDoc) || pathname.replace(/\/+$/, "") === SESSION_PATH;
}
