import { type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";

import { type Placement, placedStyle } from "../placement";
import { boxInExam, examArea } from "../screen";

interface FloatingWindowProps {
  title: string;
  open: boolean;
  onClose: () => void;
  className?: string;
  /** Its place in the stack of windows. */
  zIndex: number;
  /** Lets the window be dragged anywhere, even past the screen's edges. */
  freeDrag?: boolean;
  /** Opens the window where the stylesheet puts it, not where it was left. */
  reopenInPlace?: boolean;
  /** Keeps the window where the stylesheet puts it, as on a phone. */
  docked?: boolean;
  /** Buttons for the title bar, beside the close button. */
  tools?: ReactNode;
  onActivate: () => void;
  children: ReactNode;
}

/**
 * Clears a selection of text that lies outside the window. In the exam each
 * tool is a frame of its own, with its own selection, so text still selected
 * in the question cannot be what Ctrl+C copies while a tool is in use.
 */
function clearSelectionOutside(host: HTMLElement) {
  const selection = document.getSelection();
  if (!selection || selection.rangeCount === 0) return;
  if (!host.contains(selection.getRangeAt(0).commonAncestorContainer)) {
    selection.removeAllRanges();
  }
}

/**
 * A draggable tool window (the calculator, help). It does not block the page:
 * the question stays usable behind it. Only its close button closes it: not
 * Escape, and not a click elsewhere.
 */
export function FloatingWindow(props: FloatingWindowProps) {
  const { open, onClose } = props;
  const windowRef = useRef<HTMLDivElement>(null);
  const grip = useRef<{ dx: number; dy: number } | null>(null);
  // Null until dragged: the stylesheet then decides where the window opens.
  const [position, setPosition] = useState<Placement | null>(null);

  useEffect(() => {
    const host = windowRef.current;
    if (open && host) {
      host.focus({ preventScroll: true });
      clearSelectionOutside(host);
    } else if (!open && props.reopenInPlace) setPosition(null);
  }, [open, props.reopenInPlace]);

  if (!open) return null;

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (props.docked || (event.target as HTMLElement).closest("button")) return;
    const box = windowRef.current!.getBoundingClientRect();
    grip.current = { dx: event.clientX - box.left, dy: event.clientY - box.top };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const drag = (event: PointerEvent<HTMLDivElement>) => {
    if (!grip.current) return;
    const room = examArea();
    const left = event.clientX - grip.current.dx - room.left;
    const top = event.clientY - grip.current.dy - room.top;
    const { width } = boxInExam(windowRef.current!);
    if (props.freeDrag) {
      setPosition({ left, top, width, room });
      return;
    }
    // Keep the title bar reachable, whatever the pointer does.
    const maxLeft = room.width - width;
    const maxTop = room.height - 40;
    setPosition({
      left: Math.min(Math.max(left, 0), Math.max(maxLeft, 0)),
      top: Math.min(Math.max(top, 0), Math.max(maxTop, 0)),
      width,
      room,
    });
  };

  const endDrag = () => {
    grip.current = null;
  };

  return (
    <div
      ref={windowRef}
      role="dialog"
      aria-label={props.title}
      tabIndex={-1}
      className={`exam-window ${props.className ?? ""}`}
      style={{
        ...(position && !props.docked && { ...placedStyle(position), right: "auto" }),
        zIndex: props.zIndex,
      }}
      onPointerDownCapture={(event) => {
        props.onActivate();
        clearSelectionOutside(event.currentTarget);
      }}
    >
      <div
        className="exam-window__titlebar"
        onPointerDown={startDrag}
        onPointerMove={drag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <span className="exam-window__title">{props.title}</span>
        {props.tools}
        <button
          type="button"
          className="exam-window__close"
          aria-label={`Close ${props.title}`}
          onClick={onClose}
        >
          ×
        </button>
      </div>
      {props.children}
    </div>
  );
}
