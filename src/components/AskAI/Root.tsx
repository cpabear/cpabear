import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import { useLocation } from "@docusaurus/router";
import { isAt, useIsBookPage } from "@site/src/components/activeDoc";
import { STUDY_PATH } from "@site/src/components/Flashcards/address";
import { ASK_AI_FLAG, isFlagOn } from "@site/src/components/ReaderSettings";
import { noteAskOpened } from "@site/src/components/SiteData/collect";
import Launcher from "./Launcher";
import CornerToggle from "./Toggle";
import { watchQuestions } from "./page";
import { applySavedAskSide, fixAskSide } from "./side";
import { applySavedAskWidth } from "./width";
import {
  closeAskAI,
  openAskAI,
  restoreChat,
  resumeAfterSignIn,
  useAskAI,
} from "./store";

// Mounted once, from src/theme/Root.tsx. The panel's code (Markdown, math,
// and the chat) loads the first time the reader opens it.

const Panel = lazy(() => import("./Panel"));
// What Ask AI reads, shown on the chapter while the panel is open.
const Spotlight = lazy(() => import("./Spotlight"));

/** Pages that stand alone, with no Ask AI: sign-in and its siblings. */
const AUTH_PAGES = ["/sign-in", "/sign-up", "/forgot-password", "/reset-password"];

function isAuthPage(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, "") || "/";
  return AUTH_PAGES.includes(path);
}

export default function AskAIRoot(): React.JSX.Element | null {
  const { open } = useAskAI();
  const { pathname } = useLocation();
  const onBookPage = useIsBookPage();
  const onFlashcards = isAt(pathname, STUDY_PATH);
  const [mounted, setMounted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const lastPath = useRef(pathname);

  useEffect(() => {
    setMounted(true);
    watchQuestions();
    // The panel's width and side, if the reader changed them before.
    applySavedAskWidth();
    applySavedAskSide();
    // The tab's chat from before a reload, with the panel open again if it
    // was, on a chapter.
    const restored = restoreChat();
    if (restored?.open && onBookPage && isFlagOn(ASK_AI_FLAG)) {
      openAskAI({ focus: false, keepPlace: false });
    }
    if (isFlagOn(ASK_AI_FLAG)) resumeAfterSignIn();
    // Turning Ask AI off in the reader settings closes the panel; custom.css
    // hides the buttons.
    const onChange = () => {
      if (!isFlagOn(ASK_AI_FLAG)) closeAskAI();
    };
    window.addEventListener(ASK_AI_FLAG.event, onChange);
    return () => window.removeEventListener(ASK_AI_FLAG.event, onChange);
  }, []);

  // The flashcards have their Ask AI button at the right, and the panel opens
  // there.
  useEffect(() => fixAskSide(onFlashcards), [onFlashcards]);

  // Moving from chapter to chapter keeps the panel open and the chat going,
  // since the chat is often about where the reader goes next (an answer's
  // links lead there). Each message reads what is on screen when it is sent,
  // so the chat follows the reader. Going to a page outside the book, such
  // as the home page, closes the panel. The chat stays, so the toggle
  // reopens it where the reader left off. (Sign-in pages are left alone: the
  // panel brings the reader back from them.)
  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    if (!onBookPage && !isAuthPage(pathname)) closeAskAI({ keepPlace: false });
  }, [pathname, onBookPage]);

  useEffect(() => {
    if (open) {
      setLoaded(true);
      noteAskOpened();
    }
    // custom.css makes room for the panel on desktop: it hides the sidebar
    // and the table of contents while this is set.
    const root = document.documentElement;
    if (open) root.setAttribute("data-ask-ai-panel", "open");
    else root.removeAttribute("data-ask-ai-panel");
  }, [open]);

  if (!mounted || isAuthPage(pathname)) return null;
  return (
    <>
      {/* Outside the book, such as on the home page, there is nothing for
          Ask AI to read, so it has no buttons there. The flashcards have
          one of their own, in the dock where the launcher would sit. */}
      {open || !onBookPage || onFlashcards ? null : (
        <>
          <CornerToggle />
          <Launcher />
        </>
      )}
      {loaded ? (
        <Suspense fallback={null}>
          <Panel />
          <Spotlight />
        </Suspense>
      ) : null}
    </>
  );
}
