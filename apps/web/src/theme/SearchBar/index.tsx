import React, { useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { useHistory, useLocation } from "@docusaurus/router";
import { Search } from "lucide-react";
import SectionCode, { withCodes } from "@site/src/components/SectionCode";
import { markCodes } from "@cpabear/core/section-codes";
import { placeOfPage, type SearchPlace } from "@cpabear/core/search";
import { isExamShown, useTextbookQuestions } from "@site/src/components/Practice/settings";
import { loadIndex, search, type SearchResult, type SearchResults } from "./engine";
import Where, { PLACE_NAMES } from "./Where";
import styles from "./styles.module.css";

/** How many results show at first, and how many more each time. */
const PAGE = 8;

/** Where the reader last chose to search, for this visit alone: each part of
 *  the site has a page of the navbar, and so a copy of this component, of its
 *  own. A place chosen in one part of the site stands until the reader goes to
 *  another, whose own place a search then starts in. */
const kept: { from: SearchPlace | null; place: SearchPlace; sections: string[] } = {
  from: null,
  place: "textbook",
  sections: [],
};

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

/** What a search found: the results shown, and how many there are. `missing`
 *  is for a place with no index, as on the dev server. */
type Found = { shown: SearchResult[]; results: SearchResults | null; missing: boolean };

export default function SearchBar(): React.ReactElement {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const openModal = useCallback(() => setIsOpen(true), []);
  const closeModal = useCallback(() => setIsOpen(false), []);

  // Keyboard shortcut: Ctrl+K / Cmd+K
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // The exam view of a practice set covers the site, search included.
      if (isExamShown()) return;
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [closeModal]);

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
      {isOpen ? <SearchWindow from={placeOfPage(pathname)} onClose={closeModal} /> : null}
    </>
  );
}

function SearchWindow({
  from,
  onClose,
}: {
  /** The place the reader's page belongs to, where a search starts. */
  from: SearchPlace;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [place, setPlace] = useState(kept.from === from ? kept.place : from);
  const [sections, setSections] = useState(kept.sections);
  /** Null while the first results for this choice are on their way. */
  const [found, setFound] = useState<Found | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const history = useHistory();
  const shortcut = useShortcutLabel();
  const withTextbook = useTextbookQuestions();
  const asked = query.trim();

  useEffect(() => {
    Object.assign(kept, { from, place, sections });
  }, [from, place, sections]);

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 50);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    void loadIndex(place);
  }, [place]);

  // What was found stays while the reader types on, and goes when they look
  // somewhere else.
  useEffect(() => setFound(null), [place, sections]);
  useEffect(() => {
    if (!asked) {
      setFound(null);
      return undefined;
    }
    let current = true;
    void (async () => {
      const results = await search(place, sections, asked);
      const shown = (await results?.top(PAGE)) ?? [];
      if (current) setFound({ shown, results, missing: results === null });
    })();
    return () => {
      current = false;
    };
  }, [asked, place, sections]);

  const showMore = async () => {
    if (!found?.results) return;
    const first = found.shown.length;
    const shown = await found.results.top(first + PAGE);
    // Another search may have come in since.
    setFound((now) => (now === found ? { ...found, shown } : now));
    requestAnimationFrame(() => stops()[first + 1]?.focus());
  };

  /** A textbook question opens in its chapter for a reader who leaves such
   *  questions out of the practice sets. */
  const urlOf = ({ url, home }: SearchResult) => (home && !withTextbook ? home : url);

  /** The box, and the results under it. */
  const stops = (): (HTMLElement | null)[] => [
    inputRef.current,
    ...(modalRef.current?.querySelectorAll<HTMLElement>("[data-result]") ?? []),
  ];

  // The up and down arrows move between the box and the results, and Enter in
  // the box opens the first one. From the choices between them, down goes to
  // the results.
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" && event.target === inputRef.current) {
      const first = found?.shown[0];
      if (!first) return;
      onClose();
      history.push(urlOf(first));
      return;
    }
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!step) return;
    const list = stops();
    const at = list.indexOf(document.activeElement as HTMLElement);
    event.preventDefault();
    list[at < 0 ? Math.max(step, 0) : at + step]?.focus();
  };

  const name = PLACE_NAMES[place];
  return (
    <div
      className={styles.overlay}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Search"
    >
      <div ref={modalRef} className={styles.modal} onKeyDown={onKeyDown}>
        <div className={styles.inputWrapper}>
          <Search size={18} className={styles.inputIcon} aria-hidden="true" />
          <input
            ref={inputRef}
            className={styles.input}
            type="search"
            aria-label={`Search the ${name.toLowerCase()}`}
            placeholder={PLACEHOLDERS[place]}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
            spellCheck={false}
          />
          <kbd className={styles.shortcut} aria-hidden="true">
            {shortcut}
          </kbd>
          <button
            type="button"
            className={clsx("cpab-tap", styles.closeButton)}
            onClick={onClose}
            aria-label="Close search"
          >
            <kbd>Esc</kbd>
          </button>
        </div>

        <Where place={place} onPlace={setPlace} sections={sections} onSections={setSections} />

        <div className={styles.results}>
          <p className={styles.status} role="status" data-quiet={found?.shown.length ? "" : undefined}>
            {!asked
              ? HINTS[place]
              : !found
                ? "Searching..."
                : found.missing
                  ? "Search is not available right now."
                  : found.results!.total === 0
                    ? `Nothing in ${name} for "${asked}"`
                    : `${found.results!.total.toLocaleString("en-US")} in ${name}`}
          </p>
          {found?.shown.map((result) => (
            <Link
              key={result.url}
              to={urlOf(result)}
              className={styles.result}
              data-result=""
              onClick={onClose}
            >
              <span className={styles.resultHead}>
                <span className={styles.resultTitle}>{withCodes(result.title)}</span>
                {result.note ? <span className={styles.resultNote}>{withCodes(result.note)}</span> : null}
                {result.section ? (
                  <span className={styles.resultSection}>
                    <SectionCode>{result.section.toUpperCase()}</SectionCode>
                  </span>
                ) : null}
              </span>
              {/* Many cards have their title on the front. */}
              {plain(result.excerpt) === plain(result.title) ? null : (
                <span
                  className={styles.resultExcerpt}
                  // Pagefind wraps matches in <mark> tags
                  dangerouslySetInnerHTML={{ __html: markCodes(result.excerpt) }}
                />
              )}
            </Link>
          ))}
          {found?.results && found.shown.length < found.results.total ? (
            <button type="button" className={styles.more} data-result="" onClick={showMore}>
              Show more
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/** A text's words alone, to tell whether two say the same. */
const plain = (html: string): string => html.replace(/<[^>]+>|[^\p{L}\p{N}]+/gu, " ").trim().toLowerCase();

const PLACEHOLDERS: Record<SearchPlace, string> = {
  textbook: "Search the textbook...",
  practice: "Search the questions...",
  flashcards: "Search the flashcards...",
};

const HINTS: Record<SearchPlace, string> = {
  textbook: "Type to search every chapter",
  practice: "Type to search every practice question and simulation",
  flashcards: "Type to search every flashcard",
};
