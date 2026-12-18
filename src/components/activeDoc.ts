import {
  useActiveDocContext,
  useActivePlugin,
} from "@docusaurus/plugin-content-docs/client";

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
