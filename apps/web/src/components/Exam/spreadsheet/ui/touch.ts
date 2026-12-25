import { useMemo, useRef } from "react";
import type { MouseEvent, PointerEvent } from "react";

// What a finger does on the spreadsheet, which was made for a mouse. The cells
// have their own handling (Grid.tsx); this is for everything around them.

/** How long a finger rests on something before it counts as held, in ms. */
export const HOLD_MS = 450;
/** How far, in pixels, a finger may wander and still be a tap or a hold. */
export const WANDER = 8;

/**
 * A finger held on a heading or a sheet's tab opens the menu that a right-click
 * does. Some browsers do so by themselves and others never do, so the browser's
 * own is stopped and one of ours is sent in its place.
 */
export function useHoldForMenu() {
  const hold = useRef<{ id: number; x: number; y: number; timer: number } | null>(null);
  const touched = useRef(false);
  return useMemo(() => {
    const cancel = () => {
      if (hold.current) window.clearTimeout(hold.current.timer);
      hold.current = null;
    };
    return {
      onPointerDownCapture: (event: PointerEvent<HTMLElement>) => {
        cancel();
        touched.current = event.pointerType === "touch";
        const target = event.target as HTMLElement;
        if (!touched.current || target.closest(".ss-cells, .ss-menu, .ss-dialog, input, textarea")) return;
        const { clientX, clientY, pointerId } = event;
        const timer = window.setTimeout(() => {
          hold.current = null;
          target.dispatchEvent(new window.MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX, clientY }));
        }, HOLD_MS);
        hold.current = { id: pointerId, x: clientX, y: clientY, timer };
      },
      onPointerMoveCapture: (event: PointerEvent<HTMLElement>) => {
        const held = hold.current;
        if (held?.id === event.pointerId && Math.hypot(event.clientX - held.x, event.clientY - held.y) > WANDER) cancel();
      },
      onPointerUpCapture: cancel,
      onPointerCancelCapture: cancel,
      onContextMenuCapture: (event: MouseEvent<HTMLElement>) => {
        if (!touched.current || !event.isTrusted) return;
        event.preventDefault();
        event.stopPropagation();
      },
    };
  }, []);
}
