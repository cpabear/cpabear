import { type ReactNode, useEffect, useRef } from "react";

interface ModalProps {
  label: string;
  className: string;
  children: ReactNode;
}

/**
 * A dialog that blocks the page until it is closed with its own button. A click
 * outside it does nothing, and neither does Escape, as in the exam.
 */
export function Modal({ label, className, children }: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    dialog?.focus({ preventScroll: true });
    return () => previous?.focus?.({ preventScroll: true });
  }, []);

  return (
    <div
      className="exam-backdrop"
      // A press on the backdrop must not take focus, and the keyboard, away from the dialog.
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) event.preventDefault();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={className}
      >
        {children}
      </div>
    </div>
  );
}
