import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "@docusaurus/router";
import { currentView, getAskState, useAskAI } from "./store";
import { spot, type Region, type Spot } from "./spotlight";
import type { Outline } from "./reading";
import { useIsExam } from "./screen";
import { isAt } from "@site/src/components/activeDoc";
import { STUDY_PATH } from "@site/src/components/Flashcards/address";
import { getAskSide } from "./side";
import styles from "./spotlight.module.css";

// The spotlight: while the panel is open on desktop, the parts of the chapter
// Ask AI does not read with the next message fade back, the parts it reads
// alongside the focus fade a little, and the focus stays as it is. The
// panel's inner edge is the spotlight's bar: a hairline that lights up in the
// link accent beside what Ask AI reads, full strength beside the focus. Phones
// have neither, since the panel covers the chapter there, nor do the exam view
// and the flashcards, which show one question and none of the chapter. (Beside
// the exam the panel has a hairline of its own, and beside the flashcards
// none.)

const DESKTOP = "(min-width: 997px)";

/* Chapter outlines, which the build writes beside the book's text for the
   Worker (plugins/ask-ai-context.ts), so the spotlight knows which sections
   fit in what Ask AI sends. Each file is read once a visit. Where they are
   missing, as on the dev server without the Worker, spot() works from the
   page instead. */

const CONTEXT_DIR = "/ask-ai-context";
let paths: Promise<Record<string, string> | null> | null = null;
const outlines = new Map<string, Promise<Outline | null>>();

async function readJson<T>(url: string): Promise<T | null> {
  try {
    const response = await fetch(url);
    return response.ok ? ((await response.json()) as T) : null;
  } catch {
    return null;
  }
}

/** The outline of the chapter at a URL path, as the Worker finds it
 *  (pageAtPath in worker/context.ts). */
async function loadOutline(pathname: string): Promise<Outline | null> {
  paths ??= readJson<Record<string, string>>(`${CONTEXT_DIR}/paths.json`);
  let path = pathname;
  try {
    path = decodeURI(pathname);
  } catch {
    // Keep the path as it is.
  }
  if (path.length > 1) path = path.replace(/\/+$/, "");
  const uid = (await paths)?.[path];
  if (!uid) return null;
  if (!outlines.has(uid)) {
    outlines.set(uid, readJson<Outline>(`${CONTEXT_DIR}/outlines/${uid}.json`));
  }
  return outlines.get(uid)!;
}

type Edge = { left: number; top: number; bottom: number };

/** The panel's inner edge, in window coordinates, while it shows. */
function panelEdge(): Edge | null {
  const aside = document.getElementById("ask-ai-panel");
  if (!aside || aside.hidden) return null;
  const rect = aside.getBoundingClientRect();
  if (rect.width === 0) return null;
  // The bar is the panel's outermost pixel.
  const left = getAskSide() === "right" ? rect.left : rect.right - 1;
  return { left, top: rect.top, bottom: rect.bottom };
}

/** Marks each block of the chapter Ask AI reads with its role, for the
 *  stylesheet, and clears the marks it no longer needs. */
function useMarks(current: Spot | null): void {
  const marked = useRef(new Map<HTMLElement, Region["role"]>());
  useEffect(() => {
    const next = new Map<HTMLElement, Region["role"]>();
    // Included regions first, so a block in the focus keeps "focus".
    const regions = [...(current?.regions ?? [])].sort((a, b) =>
      a.role === b.role ? 0 : a.role === "focus" ? 1 : -1,
    );
    for (const region of regions) {
      for (const block of region.blocks) next.set(block, region.role);
    }
    for (const [el, role] of marked.current) {
      if (next.get(el) !== role) delete el.dataset.askAiContext;
    }
    for (const [el, role] of next) {
      if (el.dataset.askAiContext !== role) el.dataset.askAiContext = role;
    }
    marked.current = next;
  }, [current]);
  useEffect(
    () => () => {
      for (const el of marked.current.keys()) delete el.dataset.askAiContext;
    },
    [],
  );
}

export default function Spotlight(): React.JSX.Element | null {
  const { open, question } = useAskAI();
  const { pathname } = useLocation();
  const [desktop, setDesktop] = useState(false);
  const [edge, setEdge] = useState<Edge | null>(null);
  const [current, setCurrent] = useState<Spot | null>(null);
  const [outline, setOutline] = useState<{ path: string; outline: Outline | null } | null>(
    null,
  );

  useEffect(() => {
    const query = window.matchMedia(DESKTOP);
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const exam = useIsExam();
  const active = open && desktop && !exam && !isAt(pathname, STUDY_PATH);

  useEffect(() => {
    if (!active) return;
    let live = true;
    loadOutline(pathname).then((found) => {
      if (live) setOutline({ path: pathname, outline: found });
    });
    return () => {
      live = false;
    };
  }, [active, pathname]);
  const chapterOutline = outline?.path === pathname ? outline.outline : null;

  // Where everything is, on every scroll and resize, and twice a second for
  // changes in place (an answer opening, a question picked).
  useEffect(() => {
    if (!active) {
      setEdge(null);
      setCurrent(null);
      return;
    }
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setEdge(panelEdge());
        // With the context taken away (removeContext), Ask AI reads none
        // of the page, so nothing is lit.
        const ask = getAskState();
        setCurrent(
          ask.contextOff ? null : spot(currentView(), ask.question?.id ?? null, chapterOutline),
        );
      });
    };
    update();
    const timer = window.setInterval(update, 500);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("ask-ai-view", update);
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(timer);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("ask-ai-view", update);
    };
  }, [active, pathname, question?.id, chapterOutline]);

  useMarks(current);

  const lit = Boolean(current && current.regions.length > 0);
  useEffect(() => {
    const root = document.documentElement;
    if (lit) root.dataset.askAiSpotlight = "on";
    else delete root.dataset.askAiSpotlight;
    return () => {
      delete root.dataset.askAiSpotlight;
    };
  }, [lit]);

  if (!active || !edge) return null;
  // The lit parts of the bar, clipped to the panel and the window under the
  // navbar. The focus draws last, on top.
  const from = Math.max(edge.top, current?.from ?? edge.top);
  const to = Math.min(edge.bottom, current?.to ?? edge.bottom);
  const beams = [...(current?.regions ?? [])]
    .sort((a, b) => (a.role === b.role ? 0 : a.role === "focus" ? 1 : -1))
    .map((region) => {
      const top = Math.max(region.box.top, from);
      const bottom = Math.min(region.box.bottom, to);
      return bottom - top >= 4 ? { key: region.key, role: region.role, top, bottom } : null;
    })
    .filter((beam) => beam !== null);

  return (
    <div
      className={styles.bar}
      aria-hidden="true"
      style={{ left: edge.left, top: edge.top, height: edge.bottom - edge.top }}
    >
      {beams.map((beam) => (
        <span
          key={beam.key}
          className={styles.beam}
          data-role={beam.role}
          style={{ top: beam.top - edge.top, height: beam.bottom - beam.top }}
        />
      ))}
    </div>
  );
}
