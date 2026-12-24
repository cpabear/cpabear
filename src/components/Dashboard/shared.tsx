import React, { useRef, useState, type ReactNode } from "react";
import clsx from "clsx";
import { Dialog } from "@base-ui/react/dialog";
import { CircleAlert, CircleCheck, Info, KeyRound, LoaderCircle } from "lucide-react";
import { ProviderLogo, PROVIDER_NAMES } from "@site/src/components/Auth/ProviderLogo";
import type { SignInMethod } from "./protocol";
import styles from "./styles.module.css";

export { styles };

export function Avatar({
  image,
  name,
  large = false,
}: {
  image: string | null;
  name: string;
  large?: boolean;
}): React.JSX.Element {
  if (image) {
    return (
      <img
        className={clsx(styles.avatar, large && styles.avatarLarge)}
        src={image}
        alt=""
        referrerPolicy="no-referrer"
      />
    );
  }
  return (
    <span className={clsx(styles.avatar, styles.avatarInitial, large && styles.avatarLarge)} aria-hidden>
      {(name.trim()[0] ?? "?").toUpperCase()}
    </span>
  );
}

export const METHOD_NAMES: Record<SignInMethod, string> = {
  ...PROVIDER_NAMES,
  credential: "Email and password",
};

export function MethodIcon({ method }: { method: SignInMethod }): React.JSX.Element {
  return method === "credential" ? <KeyRound aria-hidden /> : <ProviderLogo provider={method} />;
}

export function Message({
  kind,
  children,
}: {
  kind: "error" | "ok" | "info";
  children: ReactNode;
}): React.JSX.Element {
  const Icon = kind === "error" ? CircleAlert : kind === "ok" ? CircleCheck : Info;
  return (
    <p
      role={kind === "error" ? "alert" : "status"}
      className={clsx(
        styles.message,
        kind === "error" && styles.messageError,
        kind === "ok" && styles.messageOk,
        kind === "info" && styles.messageInfo,
      )}
    >
      <Icon size={16} aria-hidden />
      <span>{children}</span>
    </p>
  );
}

export function Spinner({ size = 14 }: { size?: number }): React.JSX.Element {
  return <LoaderCircle size={size} className={styles.spin} aria-hidden />;
}

export function Loading({ children = "Loading..." }: { children?: ReactNode }): React.JSX.Element {
  return (
    <p className={styles.loading} role="status">
      <Spinner />
      {children}
    </p>
  );
}

export function Switch({
  checked,
  onChange,
  label,
  disabled = false,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  disabled?: boolean;
}): React.JSX.Element {
  return (
    <label className={styles.switchRow}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        className={styles.switch}
        onClick={() => onChange(!checked)}
        disabled={disabled}
      />
      {label}
    </label>
  );
}

/** A few ways to show the list under them, one at a time. */
export function Tabs<T extends string | number | null>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}): React.JSX.Element {
  return (
    <div className={styles.tabs} role="tablist" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.label}
          type="button"
          role="tab"
          aria-selected={value === option.value}
          className={clsx(styles.tab, value === option.value && styles.tabCurrent)}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/** Previous and Next, for a list in pages. */
export function Pager({
  page,
  pages,
  busy,
  label,
  onChange,
}: {
  /** From 0. */
  page: number;
  pages: number;
  busy: boolean;
  label: string;
  onChange: (page: number) => void;
}): React.JSX.Element | null {
  if (pages <= 1) return null;
  return (
    <nav className={styles.pager} aria-label={label}>
      <span className={styles.count}>
        Page {page + 1} of {pages}
      </span>
      <span className={styles.pagerButtons}>
        <button
          type="button"
          className={styles.button}
          disabled={page === 0 || busy}
          onClick={() => onChange(page - 1)}
        >
          Previous
        </button>
        <button
          type="button"
          className={styles.button}
          disabled={page >= pages - 1 || busy}
          onClick={() => onChange(page + 1)}
        >
          Next
        </button>
      </span>
    </nav>
  );
}

/**
 * An "are you sure?" dialog for a change to someone's account. Focus starts
 * on Cancel, so a stray Enter backs out, and the dialog stays open while
 * `busy`.
 */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  children,
  confirmLabel,
  onConfirm,
  busy = false,
  danger = false,
  confirmDisabled = false,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  children: ReactNode;
  confirmLabel: string;
  onConfirm: () => void;
  busy?: boolean;
  danger?: boolean;
  confirmDisabled?: boolean;
}): React.JSX.Element {
  const cancelRef = useRef<HTMLButtonElement>(null);
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!busy) onOpenChange(next);
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className={styles.backdrop} />
        <Dialog.Popup className={styles.dialog} role="alertdialog" initialFocus={cancelRef}>
          <Dialog.Title className={styles.dialogTitle}>{title}</Dialog.Title>
          <Dialog.Description render={<div />} className={styles.dialogBody}>
            {children}
          </Dialog.Description>
          <div className={styles.dialogActions}>
            <button
              ref={cancelRef}
              type="button"
              className={styles.button}
              onClick={() => onOpenChange(false)}
              disabled={busy}
            >
              Cancel
            </button>
            <button
              type="button"
              className={danger ? styles.buttonDangerSolid : styles.buttonPrimary}
              onClick={onConfirm}
              disabled={busy || confirmDisabled}
            >
              {busy ? <Spinner /> : null}
              {confirmLabel}
            </button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** A dialog's state: closed, or open for one item, which it keeps while it
 *  closes so its text does not change as it fades. */
export function useDialog<T>(): {
  item: T | null;
  open: boolean;
  show: (item: T) => void;
  setOpen: (open: boolean) => void;
} {
  const [item, setItem] = useState<T | null>(null);
  const [open, setOpen] = useState(false);
  return {
    item,
    open,
    show: (next: T) => {
      setItem(next);
      setOpen(true);
    },
    setOpen,
  };
}

/* Dates */

export function formatDate(value: string | number): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unknown";
  return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

export function formatTime(value: number): string {
  return new Date(value).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

/** "Today", "Yesterday", or a date such as "Monday, December 14". */
export function dayLabel(value: number, now = new Date()): string {
  const date = new Date(value);
  const start = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const days = Math.round((start(now) - start(date)) / 86_400_000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  return date.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    ...(date.getFullYear() === now.getFullYear() ? {} : { year: "numeric" }),
  });
}

/** "just now", "5 minutes ago", "3 days ago", or a date after a month. */
export function timeAgo(value: string | null): string {
  if (!value) return "Never";
  const then = new Date(value).getTime();
  if (Number.isNaN(then)) return "Unknown";
  const seconds = Math.round((Date.now() - then) / 1000);
  if (seconds < 60) return "Just now";
  const format = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" });
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return format.format(-minutes, "minute");
  const hours = Math.round(minutes / 60);
  if (hours < 24) return format.format(-hours, "hour");
  const days = Math.round(hours / 24);
  if (days < 30) return format.format(-days, "day");
  return formatDate(value);
}

export function plural(count: number, noun: string, nouns = `${noun}s`): string {
  return `${count.toLocaleString()} ${count === 1 ? noun : nouns}`;
}
