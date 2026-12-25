import React, { useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { useHistory } from "@docusaurus/router";
import { Search } from "lucide-react";
import { withCodes } from "@site/src/components/SectionCode";
import { markCodes } from "@site/src/components/SectionCode/codes";
import { isExamShown } from "@site/src/components/Practice/settings";
import styles from "./styles.module.css";

interface PagefindResult {
  id: string;
  data: () => Promise<PagefindResultData>;
}

interface PagefindResultData {
  /** The file Pagefind read, such as /far/assets/inventory.html. */
  url: string;
  excerpt: string;
  meta: { title?: string };
}

interface PagefindInstance {
  search: (query: string) => Promise<{ results: PagefindResult[] }>;
}

let pagefindInstance: PagefindInstance | null = null;

async function getPagefind(): Promise<PagefindInstance | null> {
  if (pagefindInstance) return pagefindInstance;
  try {
    const pf = await import(
      /* webpackIgnore: true */ "/pagefind/pagefind.js" as string
    );
    await pf.init?.();
    pagefindInstance = pf as PagefindInstance;
    return pagefindInstance;
  } catch {
    return null;
  }
}

/** The page's own address, which the site, its links, and Ask AI know it by:
 *  /far/assets/inventory rather than the file Pagefind read. */
function pageUrl(file: string): string {
  return file.replace(/(?:\/index)?\.html(?=$|[?#])/, "") || "/";
}

// The shortcut as the reader's keyboard labels it: Command on Apple devices,
// Ctrl everywhere else. The handler below accepts either key on every system.
// The label starts as "Ctrl K" on the server and on first render, then
// switches after mount, so hydration matches.
function useShortcutLabel(): string {
  const [label, setLabel] = useState("Ctrl K");
  useEffect(() => {
    const nav = navigator as Navigator & {
      userAgentData?: { platform?: string };
    };
    const platform = nav.userAgentData?.platform || nav.platform || "";
    if (/mac|iphone|ipad|ipod/i.test(platform)) setLabel("\u2318K");
  }, []);
  return label;
}

export default function SearchBar(): React.ReactElement {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PagefindResultData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const history = useHistory();
  const shortcut = useShortcutLabel();

  const openModal = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setQuery("");
    setResults([]);
  }, []);

  // Keyboard shortcut: Ctrl+K / Cmd+K
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // The exam view of a practice set covers the site, search included.
      if (isExamShown()) return;
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
      if (e.key === "Escape") {
        closeModal();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [closeModal]);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Search when query changes
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    let cancelled = false;
    setIsLoading(true);

    getPagefind().then(async (pf) => {
      if (!pf || cancelled) {
        setIsLoading(false);
        return;
      }
      const { results: rawResults } = await pf.search(query);
      const top = rawResults.slice(0, 8);
      const data = await Promise.all(top.map((r) => r.data()));
      if (!cancelled) {
        setResults(data);
        setIsLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [query]);

  const goTo = (result: PagefindResultData) => {
    closeModal();
    history.push(pageUrl(result.url));
  };

  // The up and down arrows move between the box and the results, and Enter in
  // the box opens the first one.
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" && event.target === inputRef.current) {
      if (results.length > 0 && !isLoading) goTo(results[0]);
      return;
    }
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!step) return;
    const stops = [
      inputRef.current,
      ...(modalRef.current?.querySelectorAll<HTMLElement>("[data-result]") ?? []),
    ];
    const next = stops[stops.indexOf(document.activeElement as HTMLInputElement) + step];
    event.preventDefault();
    next?.focus();
  };

  return (
    <>
      <button
        type="button"
        className={clsx("cpab-tap", styles.searchButton)}
        onClick={openModal}
        aria-label="Search"
        aria-keyshortcuts="Control+K Meta+K"
        title="Search"
      >
        <Search size={20} strokeWidth={2} aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          className={styles.overlay}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          <div ref={modalRef} className={styles.modal} onKeyDown={onKeyDown}>
            <div className={styles.inputWrapper}>
              <svg
                className={styles.inputIcon}
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                ref={inputRef}
                className={styles.input}
                type="search"
                aria-label="Search the book"
                placeholder="Search the book..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoComplete="off"
                spellCheck={false}
              />
              <kbd className={styles.shortcut} aria-hidden="true">
                {shortcut}
              </kbd>
              <button
                className={styles.closeButton}
                onClick={closeModal}
                aria-label="Close search"
              >
                <kbd>Esc</kbd>
              </button>
            </div>

            <div className={styles.results}>
              {isLoading && (
                <div className={styles.statusMessage}>Searching...</div>
              )}
              {!isLoading && query && results.length === 0 && (
                <div className={styles.statusMessage}>
                  No results for "{query}"
                </div>
              )}
              {!isLoading && !query && (
                <div className={styles.statusMessage}>
                  Type to search every chapter
                </div>
              )}
              {results.map((result, i) => (
                <button
                  key={i}
                  type="button"
                  className={styles.result}
                  data-result=""
                  onClick={() => goTo(result)}
                >
                  <div className={styles.resultTitle}>{withCodes(result.meta.title ?? "")}</div>
                  <div
                    className={styles.resultExcerpt}
                    // pagefind wraps matches in <mark> tags
                    dangerouslySetInnerHTML={{ __html: markCodes(result.excerpt) }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
