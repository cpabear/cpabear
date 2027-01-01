import React, { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Search } from "lucide-react";
import { plural, styles } from "./shared";
import { Bone, SearchBones, TabBones } from "./Skeletons";
import css from "./bookLists.module.css";

// What the lists of the book's pictures share, its figures (FiguresPage.tsx)
// and its bears (BearsPage.tsx): tabs that count what is under them, a search
// that the address keeps, and the line over the list that says how much there is.

const TYPING_DELAY = 250;

/** What is typed in the search, which goes into the address after a short
 *  rest. */
export function useTyped(q: string, search: (q: string) => void): [string, (typed: string) => void] {
  const [typed, setTyped] = useState(q);
  const sent = useRef(q);
  const go = useRef(search);
  go.current = search;
  useEffect(() => {
    if (q === sent.current) return;
    sent.current = q;
    setTyped(q);
  }, [q]);
  useEffect(() => {
    const next = typed.trim();
    if (next === sent.current) return undefined;
    const timer = window.setTimeout(() => {
      sent.current = next;
      go.current(next);
    }, TYPING_DELAY);
    return () => window.clearTimeout(timer);
  }, [typed]);
  return [typed, setTyped];
}

/** Whether a picture has what was typed: one of the IDs, or every word. */
export function finder(q: string, isId: RegExp): (picture: { id: string; text: () => string }) => boolean {
  const words = q.toLowerCase().split(/[\s,]+/).filter(Boolean);
  const ids = words.filter((word) => isId.test(word));
  if (ids.length > 0) return ({ id }) => ids.some((asked) => id.toLowerCase().startsWith(asked));
  return ({ text }) => {
    const has = words.length > 0 ? text().toLowerCase() : "";
    return words.every((word) => has.includes(word));
  };
}

/** One page of a long list, and which of it that is: "21 to 40 of 1,650 figures". */
export function pageOf<T>(all: T[], asked: string | null, size: number, one: string) {
  const pages = Math.max(1, Math.ceil(all.length / size));
  const page = Math.min(pages, Math.max(1, Math.floor(Number(asked)) || 1));
  const first = (page - 1) * size;
  const shown = all.slice(first, first + size);
  const total = plural(all.length, one);
  const count =
    pages > 1 ? `${(first + 1).toLocaleString()} to ${(first + shown.length).toLocaleString()} of ${total}` : total;
  return { page, pages, shown, count };
}

export function CountTabs<T extends string | null>({
  label,
  one,
  options,
  value,
  onChange,
}: {
  label: string;
  /** What the numbers count, such as "figure". */
  one: string;
  options: { value: T; name: string; label: React.ReactNode; count: number }[];
  value: T;
  onChange: (value: T) => void;
}): React.JSX.Element {
  return (
    <div className={clsx(styles.tabs, css.tabs)} role="tablist" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.name}
          type="button"
          role="tab"
          aria-selected={option.value === value}
          aria-label={`${option.name}, ${plural(option.count, one)}`}
          className={clsx(styles.tab, option.value === value && styles.tabCurrent)}
          onClick={() => onChange(option.value)}
        >
          {option.label} <span className={css.tabCount}>{option.count.toLocaleString()}</span>
        </button>
      ))}
    </div>
  );
}

export function SearchField({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}): React.JSX.Element {
  return (
    <label className={clsx(styles.search, css.search)}>
      <Search size={15} aria-hidden />
      <input
        className={styles.input}
        type="search"
        placeholder={placeholder}
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

export function Select({
  label,
  value,
  onChange,
  wide = false,
  children,
}: {
  label: string;
  value: string | null;
  onChange: (value: string | null) => void;
  wide?: boolean;
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <select
      className={clsx(styles.input, css.select, wide && css.wide)}
      aria-label={label}
      value={value ?? ""}
      onChange={(event) => onChange(event.target.value || null)}
    >
      {children}
    </select>
  );
}

export function Summary({ count, children }: { count: string; children?: React.ReactNode }): React.JSX.Element {
  return (
    <div className={css.summary}>
      <span className={styles.count} role="status">
        {count}
      </span>
      {children}
    </div>
  );
}

export function ListBones({ tabs }: { tabs: string[] }): React.JSX.Element {
  return (
    <>
      <div className={css.tabs}>
        <TabBones widths={tabs} />
      </div>
      <SearchBones />
      <div className={css.summary}>
        <span className={styles.count}>
          <Bone width="9rem" />
        </span>
      </div>
    </>
  );
}
