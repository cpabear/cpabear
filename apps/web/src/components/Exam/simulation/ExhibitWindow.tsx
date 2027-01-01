import { type ReactNode, useEffect, useRef } from "react";

import { placedStyle } from "../placement";
import { boxInExam, examArea } from "../screen";
import { GripIcon } from "./icons";
import {
  type Edge,
  type Pane,
  type Rect,
  type Viewport,
  WINDOW_MAX_HEIGHT,
  bottomMargin,
  resizeBox,
} from "./layout";
import { useDrag } from "./useDrag";

const EDGES: Edge[] = ["n", "e", "s", "w", "ne", "sw", "nw", "se"];

interface ExhibitWindowProps {
  title: string;
  rect: Rect;
  /** The exam's room when the window was put there. */
  room: Viewport;
  /** The task's place, which depends on the look. */
  pane: Pane;
  zIndex: number;
  /** Leaves the keyboard where it is as the window opens. */
  quiet?: boolean;
  onChange: (rect: Rect) => void;
  onActivate: () => void;
  onClose: () => void;
  children: ReactNode;
}

/**
 * A document opened beside the task. It moves by its title bar and resizes by
 * any edge or corner; until it is resized it is as tall as its contents.
 */
export function ExhibitWindow(props: ExhibitWindowProps) {
  const { rect, onChange } = props;
  const windowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!props.quiet) windowRef.current?.focus({ preventScroll: true });
  }, []);

  // Both drags start from the window as it stands, measured rather than read
  // from the rect: its height may still be automatic, and with less room than
  // it was placed in, it may sit elsewhere. As in the exam, a window goes wherever it is dragged, off the screen
  // included; Cascade and Tile bring it back.
  const move = useDrag(
    (event) =>
      (event.target as HTMLElement).closest("button") ? null : boxInExam(windowRef.current!),
    (origin, dx, dy) => onChange({ ...rect, width: origin.width, left: origin.left + dx, top: origin.top + dy }),
  );

  const resize = useDrag(
    (event) => ({
      edge: event.currentTarget.dataset.edge as Edge,
      box: boxInExam(windowRef.current!),
    }),
    (origin, dx, dy) => onChange(resizeBox(origin.box, origin.edge, dx, dy, examArea())),
  );

  return (
    <div
      ref={windowRef}
      role="dialog"
      aria-label={props.title}
      tabIndex={-1}
      className="exam-window exam-exhibit"
      style={{
        ...placedStyle({ ...rect, room: props.room }),
        width: rect.width,
        maxWidth: "100cqw",
        height: rect.height ?? undefined,
        maxHeight:
          rect.height === null
            ? `min(${WINDOW_MAX_HEIGHT}px, calc(100cqh - ${rect.top + bottomMargin(props.room, props.pane)}px))`
            : undefined,
        zIndex: props.zIndex,
      }}
      onPointerDownCapture={props.onActivate}
    >
      <div className="exam-window__titlebar" {...move}>
        <span className="exam-window__title">{props.title}</span>
        <button
          type="button"
          className="exam-window__close"
          aria-label={`Close ${props.title}`}
          onClick={props.onClose}
        >
          ×
        </button>
      </div>
      {/* Focusable so that the keyboard can scroll a long exhibit. */}
      <div className="exam-exhibit__body" tabIndex={0}>
        {props.children}
      </div>
      {EDGES.map((edge) => (
        <div
          key={edge}
          data-edge={edge}
          className={`exam-exhibit__edge exam-exhibit__edge--${edge}`}
          {...resize}
        >
          {edge === "se" && <GripIcon />}
        </div>
      ))}
    </div>
  );
}
