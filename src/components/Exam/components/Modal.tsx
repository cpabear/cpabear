import { type ReactNode, useEffect, useRef } from "react";

interface ModalProps {
  label: string;
  className: string;
  /** "light" leaves the page readable behind the dialog; "heavy" is for decisions. */
  backdrop?: "light" | "heavy";
  /**
   * What Escape does. Without it Escape does nothing, as in the exam, where only
   * a decision box can be backed out of with the keyboard.
   */
  onEscape?: () => void;
  /** What a click outside it does: nothing without it, as in the exam. */
  onClickOutside?: () => void;
  children: ReactNode;
}

/** A dialog that blocks the page until it is answered or closed. */
export function Modal({
  label,
  className,
  backdrop = "light",
  onEscape,
  onClickOutside,
  children,
}: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    // A dialog may mark the part that should take focus; otherwise the box itself does.
    const target = dialog?.querySelector<HTMLElement>("[data-autofocus]") ?? dialog;
    target?.focus({ preventScroll: true });
    return () => previous?.focus?.({ preventScroll: true });
  }, []);

  return (
    <div
      className={`exam-backdrop exam-backdrop--${backdrop}`}
      // A press on the backdrop must not take focus, and the keyboard, away from the dialog.
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) event.preventDefault();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClickOutside?.();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={className}
        onKeyDown={(event) => {
          if (event.key === "Escape") onEscape?.();
        }}
      >
        {children}
      </div>
    </div>
  );
}
