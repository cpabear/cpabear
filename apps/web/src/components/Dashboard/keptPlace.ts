import { useLayoutEffect, useRef, type RefObject } from "react";
import { useHistory, useLocation } from "@docusaurus/router";

/** How far down each page the admin was, by its address. */
const places = new Map<string, number>();

/**
 * For one page of a long list, mounted afresh for each address: it starts at
 * its top, or at the part that the address asks for, which has its place once
 * everything above it is there. Going back to a page returns to the same place
 * on it.
 */
export function useKeptPlace(ready: boolean, target?: RefObject<HTMLElement | null>): void {
  const { pathname, search } = useLocation();
  const { action } = useHistory();
  const address = pathname + search;
  const settled = useRef(false);
  useLayoutEffect(() => {
    if (!settled.current && action === "PUSH" && !target?.current) window.scrollTo(0, 0);
    if (!ready || settled.current) return;
    settled.current = true;
    const before = action === "POP" ? places.get(address) : undefined;
    if (before !== undefined) window.scrollTo(0, before);
    else target?.current?.scrollIntoView();
  }, [ready]);
  // A layout effect, so that it stops before the page that a link leads to
  // scrolls.
  useLayoutEffect(() => {
    if (!ready) return undefined;
    const keep = () => places.set(address, window.scrollY);
    window.addEventListener("scroll", keep, { passive: true });
    return () => window.removeEventListener("scroll", keep);
  }, [ready, address]);
}
