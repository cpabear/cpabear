import React, { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import clsx from "clsx";
import { prefersReducedMotion, ThemeClassNames } from "@docusaurus/theme-common";
import { useDocsSidebar } from "@docusaurus/plugin-content-docs/client";
import { useLocation } from "@docusaurus/router";
import DocSidebar from "@theme/DocSidebar";
import ExpandButton from "@theme/DocRoot/Layout/Sidebar/ExpandButton";
import type { Props } from "@theme/DocRoot/Layout/Sidebar";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useAskAI } from "@site/src/components/AskAI/store";
import { revealCurrentLink } from "@site/src/clientModules/sidebarScroll";
import styles from "./styles.module.css";

// Swizzled (ejected) from @docusaurus/theme-classic so the docs sidebar can
// fold beside Ask AI. While the Ask AI panel is open on desktop, the sidebar
// keeps its column if the window leaves room for it and a chapter column at
// least CHAPTER_MIN_WIDTH wide. Otherwise it folds into
// a narrow rail on the left with one button, and the chapter is centered in
// the space between the rail and the panel. The button slides the whole
// sidebar out over the page; a click outside it, Escape, a link in it, or the
// button again puts it away. When Ask AI closes, the sidebar is back in its
// column. The rest is Docusaurus's own component.

const SIDEBAR_ID = "doc-sidebar";

/** The narrowest chapter column, in rem, that keeps the sidebar beside Ask AI. */
const CHAPTER_MIN_WIDTH = 45;

/** A CSS length in px or rem, as a custom property gives it, in pixels. */
function toPixels(value: string, rem: number): number {
  const number = parseFloat(value);
  if (Number.isNaN(number)) return 0;
  return value.trim().endsWith("rem") ? number * rem : number;
}

/**
 * Whether the sidebar and a chapter column fit beside the open Ask AI panel.
 * custom.css pads the page on the right by the panel's width while it is
 * open, so the room is the page wrapper's clientWidth less its padding. Null
 * until measured, and while Ask AI is closed.
 */
function useRoomBesideAskAI(askOpen: boolean): boolean | null {
  const [roomy, setRoomy] = useState<boolean | null>(null);
  useEffect(() => {
    if (!askOpen) {
      setRoomy(null);
      return;
    }
    const wrapper = document.querySelector<HTMLElement>(".main-wrapper");
    if (!wrapper) return;
    const root = document.documentElement;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const page = getComputedStyle(wrapper);
        const room =
          wrapper.clientWidth -
          parseFloat(page.paddingLeft) -
          parseFloat(page.paddingRight);
        const vars = getComputedStyle(root);
        const rem = parseFloat(vars.fontSize);
        const sidebar = toPixels(vars.getPropertyValue("--doc-sidebar-width"), rem);
        setRoomy(room - sidebar >= CHAPTER_MIN_WIDTH * rem);
      });
    };
    measure();
    // The wrapper's box changes with the window and with the panel's padding.
    const observer = new ResizeObserver(measure);
    observer.observe(wrapper);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [askOpen]);
  return roomy;
}

// Reset sidebar state when sidebar changes
// Use React key to unmount/remount the children
// See https://github.com/facebook/docusaurus/issues/3414
function ResetOnSidebarChange({ children }: { children: ReactNode }) {
  const sidebar = useDocsSidebar();
  return (
    <React.Fragment key={sidebar?.name ?? "noSidebar"}>{children}</React.Fragment>
  );
}

export default function DocRootLayoutSidebar({
  sidebar,
  hiddenSidebarContainer,
  setHiddenSidebarContainer,
}: Props): ReactNode {
  const { pathname } = useLocation();
  const { open: askOpen } = useAskAI();
  const roomy = useRoomBesideAskAI(askOpen);
  const [hiddenSidebar, setHiddenSidebar] = useState(false);
  // Folded beside Ask AI, and slid out over the page. Until the room is
  // measured, the sidebar keeps its column.
  const [shown, setShown] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const folded = askOpen && roomy === false;

  const toggleSidebar = useCallback(() => {
    if (hiddenSidebar) {
      setHiddenSidebar(false);
    }
    // onTransitionEnd won't fire when sidebar animation is disabled
    // fixes https://github.com/facebook/docusaurus/issues/8918
    if (!hiddenSidebar && prefersReducedMotion()) {
      setHiddenSidebar(true);
    }
    setHiddenSidebarContainer((value) => !value);
  }, [setHiddenSidebarContainer, hiddenSidebar]);

  // Put the sidebar away when Ask AI closes or the page changes.
  useEffect(() => {
    setShown(false);
  }, [folded, pathname]);

  useEffect(() => {
    if (!shown) return;
    requestAnimationFrame(revealCurrentLink);
    const hide = (returnFocus: boolean) => {
      setShown(false);
      if (returnFocus) toggleRef.current?.focus();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      const inside = viewportRef.current?.contains(document.activeElement);
      hide(Boolean(inside));
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (viewportRef.current?.contains(target)) return;
      if (toggleRef.current?.contains(target)) return;
      hide(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [shown]);

  const label = shown ? "Hide chapters" : "Show chapters";

  return (
    <aside
      className={clsx(
        ThemeClassNames.docs.docSidebarContainer,
        styles.docSidebarContainer,
        hiddenSidebarContainer && styles.docSidebarContainerHidden,
        folded && styles.folded,
      )}
      // custom.css widens the chapter's column to fill the space the folded
      // sidebar leaves.
      data-folded={folded ? "" : undefined}
      onTransitionEnd={(e) => {
        if (!e.currentTarget.classList.contains(styles.docSidebarContainer!)) {
          return;
        }
        if (hiddenSidebarContainer) {
          setHiddenSidebar(true);
        }
      }}
    >
      {folded ? (
        <div className={styles.rail}>
          <button
            ref={toggleRef}
            type="button"
            className={styles.railButton}
            onClick={() => setShown((value) => !value)}
            aria-label={label}
            title={label}
            aria-expanded={shown}
            aria-controls={SIDEBAR_ID}
          >
            {shown ? <PanelLeftClose aria-hidden /> : <PanelLeftOpen aria-hidden />}
          </button>
        </div>
      ) : null}
      <ResetOnSidebarChange>
        <div
          ref={viewportRef}
          id={SIDEBAR_ID}
          className={clsx(
            styles.sidebarViewport,
            folded && styles.slideOut,
            folded && shown && styles.slideOutShown,
          )}
          onClick={(event) => {
            // A link in the slid-out sidebar puts it away, even one to the
            // page the reader is on.
            if (folded && (event.target as Element).closest("a")) setShown(false);
          }}
        >
          <DocSidebar
            sidebar={sidebar}
            path={pathname}
            onCollapse={toggleSidebar}
            isHidden={hiddenSidebar}
          />
          {hiddenSidebar && <ExpandButton toggleSidebar={toggleSidebar} />}
        </div>
      </ResetOnSidebarChange>
    </aside>
  );
}
