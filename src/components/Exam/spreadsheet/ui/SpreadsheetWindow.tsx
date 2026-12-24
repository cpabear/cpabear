import { useEffect, useReducer, useRef, useState } from "react";
import type { CSSProperties, PointerEvent, RefObject } from "react";

import { useSmallScreen } from "../../screen";
import { newSession } from "../engine/session";
import type { Session } from "../engine/session";
import { Spreadsheet } from "./Spreadsheet";

interface SpreadsheetWindowProps {
  open: boolean;
  /** Raises this window above the other tool windows. */
  front: boolean;
  onActivate: () => void;
  onClose: () => void;
}

const MIN_WIDTH = 400;
const MIN_HEIGHT = 300;

interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** The edges a sizer moves: north, east, south, west, and the corners between them. */
const SIZERS = ["n", "e", "s", "w", "ne", "se", "sw", "nw"] as const;
type Sizer = (typeof SIZERS)[number];

type Grip =
  | { kind: "move"; dx: number; dy: number }
  /** On a phone: the title bar moves the top edge, and the bottom stays at the foot of the screen. */
  | { kind: "pull"; dy: number }
  | { kind: "size"; edges: Sizer; x: number; y: number; box: Box };

/** On a phone, how much of the window always stays on the screen. */
const LEAST_PULLED = 200;

/**
 * The part of the screen above a phone's on-screen keyboard, while the reader
 * types in the spreadsheet with it; otherwise null.
 */
function useRoomAboveKeyboard(frame: RefObject<HTMLElement | null>, active: boolean) {
  const [room, setRoom] = useState<{ top: number; height: number } | null>(null);
  useEffect(() => {
    const view = window.visualViewport;
    if (!active || !view) return;
    const measure = () => {
      const typing = document.activeElement?.matches("input, textarea") && frame.current?.contains(document.activeElement);
      // Zooming in shrinks the view as well, but not by this measure.
      const up = window.innerHeight - view.height * view.scale > 120;
      setRoom(typing && up ? { top: view.offsetTop, height: view.height } : null);
    };
    view.addEventListener("resize", measure);
    view.addEventListener("scroll", measure);
    return () => {
      view.removeEventListener("resize", measure);
      view.removeEventListener("scroll", measure);
      setRoom(null);
    };
  }, [active, frame]);
  return room;
}

/**
 * Text left selected outside the spreadsheet, in the question say, would take
 * the next copy or paste, since the browser sends those to the selection
 * rather than to the cell. A press anywhere on the spreadsheet lets such a
 * selection go, so that they reach the spreadsheet, as they do in the exam,
 * where the spreadsheet has a frame of its own.
 */
function releaseOutsideSelection(frame: HTMLElement) {
  const selection = document.getSelection();
  if (!selection || selection.rangeCount === 0) return;
  const inside = (node: Node | null) => node !== null && frame.contains(node);
  if (!inside(selection.anchorNode) || !inside(selection.focusNode)) selection.removeAllRanges();
}

/**
 * The scratch spreadsheet's window. It keeps its workbook while closed, so
 * closing it is "save and close"; the workbook lasts as long as the exam does.
 */
export default function SpreadsheetWindow(props: SpreadsheetWindowProps) {
  const { open } = props;
  const [session, update] = useReducer(
    (state: Session, change: (session: Session) => Session) => change(state),
    undefined,
    newSession,
  );
  const frame = useRef<HTMLDivElement>(null);
  const grip = useRef<Grip | null>(null);
  // Null until moved or resized: the stylesheet then decides where it opens.
  const [box, setBox] = useState<Box | null>(null);
  // On a phone the window fills the screen from its top edge down.
  const small = useSmallScreen();
  const [top, setTop] = useState<number | null>(null);
  const room = useRoomAboveKeyboard(frame, open && small);

  // On opening, the window takes the focus, not the cells: as in the exam,
  // keys do nothing until a cell is clicked.
  useEffect(() => {
    if (open) frame.current?.focus({ preventScroll: true });
  }, [open]);

  // Keep the window on the screen when the browser window shrinks.
  useEffect(() => {
    const onResize = () => {
      setTop((now) => now && Math.max(0, Math.min(now, window.innerHeight - LEAST_PULLED)));
      setBox((now) =>
        now && {
          ...now,
          left: Math.max(0, Math.min(now.left, window.innerWidth - 80)),
          top: Math.max(0, Math.min(now.top, window.innerHeight - 40)),
        },
      );
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const measured = (): Box => {
    const rect = frame.current!.getBoundingClientRect();
    return { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
  };

  const startMove = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button")) return;
    const now = measured();
    grip.current = small ? { kind: "pull", dy: event.clientY - now.top } : { kind: "move", dx: event.clientX - now.left, dy: event.clientY - now.top };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const startSize = (edges: Sizer) => (event: PointerEvent<HTMLSpanElement>) => {
    grip.current = { kind: "size", edges, x: event.clientX, y: event.clientY, box: measured() };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.stopPropagation();
  };

  const drag = (event: PointerEvent<HTMLElement>) => {
    const held = grip.current;
    if (!held) return;
    if (held.kind === "pull") {
      setTop(Math.max(0, Math.min(event.clientY - held.dy, window.innerHeight - LEAST_PULLED)));
      return;
    }
    if (held.kind === "move") {
      const now = measured();
      setBox({
        ...now,
        left: Math.min(Math.max(event.clientX - held.dx, 0), Math.max(window.innerWidth - now.width, 0)),
        top: Math.min(Math.max(event.clientY - held.dy, 0), Math.max(window.innerHeight - 40, 0)),
      });
      return;
    }
    // Each edge stops at the screen's edge and at the smallest size; the top
    // edge stays on the screen, so the title bar can always be reached.
    const { box: from, edges } = held;
    const dx = event.clientX - held.x;
    const dy = event.clientY - held.y;
    const right = from.left + from.width;
    const bottom = from.top + from.height;
    let { left, top, width, height } = from;
    if (edges.includes("e")) width = Math.max(MIN_WIDTH, Math.min(from.width + dx, window.innerWidth - from.left));
    if (edges.includes("s")) height = Math.max(MIN_HEIGHT, Math.min(from.height + dy, window.innerHeight - from.top));
    if (edges.includes("w")) {
      left = Math.min(Math.max(from.left + dx, 0), right - MIN_WIDTH);
      width = right - left;
    }
    if (edges.includes("n")) {
      top = Math.min(Math.max(from.top + dy, 0), bottom - MIN_HEIGHT);
      height = bottom - top;
    }
    setBox({ left, top, width, height });
  };

  const drop = () => {
    grip.current = null;
  };

  let place: CSSProperties | undefined;
  if (!small) place = box ? { ...box, right: "auto", bottom: "auto" } : undefined;
  else if (room) place = { ...room, bottom: "auto" };
  else if (top !== null) place = { top };

  return (
    <div
      ref={frame}
      role="dialog"
      aria-label="Spreadsheet"
      tabIndex={-1}
      hidden={!open}
      className={`exam-window exam-window--sheet${props.front ? " exam-window--front" : ""}`}
      style={place}
      onPointerDownCapture={() => {
        releaseOutsideSelection(frame.current!);
        props.onActivate();
      }}
    >
      <div
        className="exam-window__titlebar"
        onPointerDown={startMove}
        onPointerMove={drag}
        onPointerUp={drop}
        onPointerCancel={drop}
      >
        <span className="exam-window__title">Spreadsheet</span>
        <button type="button" className="exam-window__save" onClick={props.onClose}>
          Save &amp; Close
        </button>
      </div>
      <Spreadsheet session={session} update={update} active={open} />
      {SIZERS.map((edges) => (
        <span
          key={edges}
          className={`exam-window__sizer exam-window__sizer--${edges}`}
          aria-hidden="true"
          onPointerDown={startSize(edges)}
          onPointerMove={drag}
          onPointerUp={drop}
          onPointerCancel={drop}
        />
      ))}
    </div>
  );
}
