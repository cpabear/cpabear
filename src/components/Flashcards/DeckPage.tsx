import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import {
  ArrowLeft,
  BookOpen,
  Check,
  Lightbulb,
  ListChecks,
  NotebookPen,
  RotateCcw,
  Undo2,
  X,
  type LucideIcon,
} from "lucide-react";
import type { DeckPageProps } from "@site/plugins/flashcards";
import { examSection } from "@site/src/components/sections";
import CardText from "./CardText";
import { KIND_LABELS, deckLine, loadCards, number, plural, type CardKind, type StudyCard } from "./cards";
import {
  GRADES,
  isDue,
  loadStore,
  preview,
  saveStore,
  schedule,
  whenDue,
  type CardState,
  type Grade,
  type Store,
} from "./schedule";
import styles from "./styles.module.css";

/**
 * /flashcards/<chapter> (a prototype): study one chapter's deck.
 *
 * The start screen counts the deck's new, due, and learned cards and keeps
 * the reader's options. A session then shows one card at a time: a key idea
 * or an open-ended question flips to its answer, and a multiple-choice
 * question is answered by picking a choice, as in the book. After each card
 * the reader grades their recall (Again, Hard, Good, Easy), which sets when
 * it comes back (schedule.ts); a card graded Again comes back a few cards
 * later. On phones a revealed card can be swiped: right for Good, left for
 * Again. The end screen sums up the session.
 */

type Options = { kinds: Record<CardKind, boolean>; newLimit: number; shuffle: boolean };

const OPTIONS_KEY = "cpabear-flashcards-options";
const DEFAULT_OPTIONS: Options = {
  kinds: { recall: true, problem: true, question: true },
  newLimit: 20,
  shuffle: false,
};
/** New cards per session; 0 is all of them. */
const NEW_LIMITS = [10, 20, 50, 0];
/** A card graded Again comes back after this many others. */
const AGAIN_GAP = 3;
/** How far a card is swiped, in pixels, before letting go grades it. */
const SWIPE = 90;
const KINDS: CardKind[] = ["recall", "problem", "question"];
const KIND_ICONS: Record<CardKind, LucideIcon> = {
  recall: Lightbulb,
  problem: NotebookPen,
  question: ListChecks,
};
const KIND_NAMES: Record<CardKind, string> = {
  recall: "Key idea",
  problem: "Open-ended question",
  question: "Multiple choice",
};

type Snapshot = {
  queue: StudyCard[];
  pos: number;
  revealed: boolean;
  picked: number | null;
  first: Record<string, Grade>;
  firstRight: Record<string, boolean>;
  key: string;
  prev: CardState | undefined;
};

type Session = {
  queue: StudyCard[];
  pos: number;
  revealed: boolean;
  /** The choice picked on a multiple-choice card. */
  picked: number | null;
  /** Each card's first grade this session. */
  first: Record<string, Grade>;
  /** Whether each multiple-choice card was answered right the first time. */
  firstRight: Record<string, boolean>;
  undo: Snapshot[];
};

function loadOptions(): Options {
  try {
    const saved = JSON.parse(window.localStorage.getItem(OPTIONS_KEY) ?? "null") as Partial<Options> | null;
    if (saved) {
      return {
        kinds: { ...DEFAULT_OPTIONS.kinds, ...saved.kinds },
        newLimit: NEW_LIMITS.includes(saved.newLimit ?? -1) ? (saved.newLimit as number) : DEFAULT_OPTIONS.newLimit,
        shuffle: saved.shuffle === true,
      };
    }
  } catch {
    // Unreadable options fall back to the defaults.
  }
  return DEFAULT_OPTIONS;
}

function shuffled<T>(items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const change = () => setReduced(query.matches);
    query.addEventListener("change", change);
    return () => query.removeEventListener("change", change);
  }, []);
  return reduced;
}

/** Keys typed into a field, or with a modifier, are not shortcuts. */
function ignoreKey(event: KeyboardEvent): boolean {
  if (event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) return true;
  const target = event.target as HTMLElement | null;
  return !!target?.closest("input, textarea, select, [contenteditable='true']");
}

export default function DeckPage({ deck }: DeckPageProps): React.JSX.Element {
  const { code } = examSection(deck.exam);
  const [cards, setCards] = useState<StudyCard[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [store, setStore] = useState<Store | null>(null);
  const [options, setOptions] = useState<Options>(DEFAULT_OPTIONS);
  const [phase, setPhase] = useState<"start" | "study" | "done">("start");
  const [session, setSession] = useState<Session | null>(null);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    setStore(loadStore());
    setOptions(loadOptions());
    let live = true;
    loadCards(deck)
      .then((loaded) => live && setCards(loaded))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [deck]);

  const changeOptions = (next: Options) => {
    setOptions(next);
    try {
      window.localStorage.setItem(OPTIONS_KEY, JSON.stringify(next));
    } catch {
      // Options last for this visit only.
    }
  };

  const eligible = useMemo(
    () => (cards ?? []).filter((card) => options.kinds[card.kind]),
    [cards, options.kinds],
  );
  const counts = useMemo(() => {
    const due: StudyCard[] = [];
    const fresh: StudyCard[] = [];
    let learned = 0;
    for (const card of eligible) {
      const state = store?.cards[card.key];
      if (!state) fresh.push(card);
      else if (isDue(state, now)) due.push(card);
      else learned++;
    }
    due.sort((a, b) => (store!.cards[a.key].due ?? 0) - (store!.cards[b.key].due ?? 0));
    return { due, fresh, learned };
  }, [eligible, store, now]);

  const start = (queue: StudyCard[]) => {
    if (queue.length === 0) return;
    setSession({ queue, pos: 0, revealed: false, picked: null, first: {}, firstRight: {}, undo: [] });
    setPhase("study");
    window.scrollTo({ top: 0 });
  };

  const startDue = () => {
    const limit = options.newLimit || counts.fresh.length;
    const fresh = (options.shuffle ? shuffled(counts.fresh) : counts.fresh).slice(0, limit);
    const queue = [...counts.due, ...fresh];
    start(options.shuffle ? shuffled(queue) : queue);
  };
  const startAll = () => start(options.shuffle ? shuffled(eligible) : eligible);

  /** Ends a session: to the summary, or back to the start screen when
   *  nothing was graded. */
  const finish = (ended: Session) => {
    setNow(Date.now());
    setPhase(Object.keys(ended.first).length > 0 ? "done" : "start");
  };

  return (
    <Layout title={`${deck.title} flashcards`} description={`Flashcards for ${deck.title}.`} noFooter>
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main className={clsx(styles.page, styles.deckPage)} data-pagefind-ignore="all">
        {phase === "study" && session && store ? (
          <Study
            deck={deck}
            session={session}
            setSession={setSession}
            store={store}
            setStore={setStore}
            onFinish={finish}
          />
        ) : phase === "done" && session && store ? (
          <Done
            deck={deck}
            session={session}
            store={store}
            onReview={(queue) => start(queue)}
            onRestart={() => {
              setNow(Date.now());
              setPhase("start");
            }}
          />
        ) : (
          <>
            <Link to={`/flashcards?section=${deck.exam}`} className={styles.backLink}>
              <ArrowLeft size={14} aria-hidden />
              {code} flashcards
            </Link>
            <header className={styles.header}>
              <h1 className={styles.title}>{deck.title}</h1>
              <p className={styles.lead}>
                Flashcards for the <Link to={deck.chapterUrl}>{deck.title}</Link> chapter:{" "}
                {deckLine(deck)}.
              </p>
            </header>

            {failed ? (
              <p className={styles.message}>The cards could not be loaded. Try reloading the page.</p>
            ) : !cards || !store ? (
              <p className={styles.message}>Loading cards...</p>
            ) : (
              <StartScreen
                cards={cards}
                options={options}
                onOptions={changeOptions}
                due={counts.due.length}
                fresh={counts.fresh.length}
                learned={counts.learned}
                eligible={eligible.length}
                onStart={startDue}
                onStartAll={startAll}
              />
            )}
          </>
        )}
      </main>
    </Layout>
  );
}

function StartScreen({
  cards,
  options,
  onOptions,
  due,
  fresh,
  learned,
  eligible,
  onStart,
  onStartAll,
}: {
  cards: StudyCard[];
  options: Options;
  onOptions: (options: Options) => void;
  due: number;
  fresh: number;
  learned: number;
  eligible: number;
  onStart: () => void;
  onStartAll: () => void;
}) {
  const kindCount = (kind: CardKind) => cards.filter((card) => card.kind === kind).length;
  const session = due + Math.min(fresh, options.newLimit || fresh);
  return (
    <>
      <dl className={styles.stats}>
        <div className={styles.stat}>
          <dt>New</dt>
          <dd>{number(fresh)}</dd>
        </div>
        <div className={styles.stat} data-due={due > 0 || undefined}>
          <dt>Due</dt>
          <dd>{number(due)}</dd>
        </div>
        <div className={styles.stat}>
          <dt>Learned</dt>
          <dd>{number(learned)}</dd>
        </div>
      </dl>

      <div className={styles.startActions}>
        <button type="button" className={styles.primary} onClick={onStart} disabled={session === 0}>
          {session > 0 ? `Study ${plural(session, "card")}` : "Nothing due"}
        </button>
        <button type="button" className={styles.secondary} onClick={onStartAll} disabled={eligible === 0}>
          Study all {number(eligible)}
        </button>
      </div>
      {session === 0 && eligible > 0 ? (
        <p className={styles.note}>
          Every card is learned and none is due yet. Study all to go through them again now.
        </p>
      ) : null}

      <section className={styles.options} aria-label="Options">
        <fieldset className={styles.option}>
          <legend>Cards</legend>
          {KINDS.map((kind) => {
            const count = kindCount(kind);
            const Icon = KIND_ICONS[kind];
            return (
              <label key={kind} className={styles.check} data-empty={count === 0 || undefined}>
                <input
                  type="checkbox"
                  checked={options.kinds[kind] && count > 0}
                  disabled={count === 0}
                  onChange={(event) =>
                    onOptions({ ...options, kinds: { ...options.kinds, [kind]: event.target.checked } })
                  }
                />
                <Icon size={16} aria-hidden className={styles.checkIcon} />
                <span className={styles.checkLabel}>{KIND_LABELS[kind]}</span>
                <span className={styles.checkCount}>{number(count)}</span>
              </label>
            );
          })}
        </fieldset>

        <div className={styles.option}>
          <span className={styles.optionLabel} id="new-cards">
            New cards per session
          </span>
          <div className={styles.segments} role="radiogroup" aria-labelledby="new-cards">
            {NEW_LIMITS.map((limit) => (
              <button
                key={limit}
                type="button"
                role="radio"
                aria-checked={options.newLimit === limit}
                className={styles.segment}
                onClick={() => onOptions({ ...options, newLimit: limit })}
              >
                {limit === 0 ? "All" : limit}
              </button>
            ))}
          </div>
        </div>

        <label className={clsx(styles.option, styles.check)}>
          <input
            type="checkbox"
            checked={options.shuffle}
            onChange={(event) => onOptions({ ...options, shuffle: event.target.checked })}
          />
          <span className={styles.checkLabel}>Shuffle the cards</span>
        </label>
      </section>

      <p className={styles.note}>
        Progress is saved in this browser. Cards you grade Good come back in a few days,
        then further apart each time you remember them.
      </p>
    </>
  );
}

/** Where a card is taught or asked in the book. */
function bookLink(deck: DeckPageProps["deck"], card: StudyCard): string {
  if (card.kind === "question" && card.inSet) return `/practice${deck.chapterUrl}#${card.id}`;
  if (card.kind !== "recall") return `${deck.chapterUrl}#${card.id}`;
  return card.section ? `${deck.chapterUrl}#${card.section}` : deck.chapterUrl;
}

function Study({
  deck,
  session,
  setSession,
  store,
  setStore,
  onFinish,
}: {
  deck: DeckPageProps["deck"];
  session: Session;
  setSession: (session: Session) => void;
  store: Store;
  setStore: (store: Store) => void;
  onFinish: (session: Session) => void;
}) {
  const reduced = useReducedMotion();
  const card = session.queue[session.pos];
  const state = store.cards[card.key];
  const suggested: Grade =
    card.kind === "question" && session.picked !== null
      ? card.choices[session.picked]?.correct
        ? "good"
        : "again"
      : "good";

  // Handlers read the latest state through refs, so the key listener,
  // added once, never acts on a stale card.
  const ref = useRef({ session, store, card, suggested, onFinish, busy: false });
  ref.current = { ...ref.current, session, store, card, suggested, onFinish };
  const end = useCallback(() => ref.current.onFinish(ref.current.session), []);

  const reveal = useCallback(() => {
    const { session: s } = ref.current;
    if (s.revealed) return;
    setSession({ ...s, revealed: true });
  }, [setSession]);

  const pick = useCallback(
    (index: number) => {
      const { session: s, card: c } = ref.current;
      if (c.kind !== "question" || s.picked !== null || !c.choices[index]) return;
      const firstRight =
        c.key in s.firstRight ? s.firstRight : { ...s.firstRight, [c.key]: c.choices[index].correct };
      setSession({ ...s, picked: index, revealed: true, firstRight });
    },
    [setSession],
  );

  const grade = useCallback(
    (g: Grade) => {
      const { session: s, store: st, card: c, busy } = ref.current;
      if (!s.revealed || busy) return;
      const prev = st.cards[c.key];
      const next: Store = { ...st, cards: { ...st.cards, [c.key]: schedule(prev, g, deck.uid) } };
      saveStore(next);
      setStore(next);
      const queue = [...s.queue];
      if (g === "again") queue.splice(Math.min(queue.length, s.pos + 1 + AGAIN_GAP), 0, c);
      const snapshot: Snapshot = {
        queue: s.queue,
        pos: s.pos,
        revealed: s.revealed,
        picked: s.picked,
        first: s.first,
        firstRight: s.firstRight,
        key: c.key,
        prev,
      };
      const after: Session = {
        queue,
        pos: s.pos + 1,
        revealed: false,
        picked: null,
        first: c.key in s.first ? s.first : { ...s.first, [c.key]: g },
        firstRight: s.firstRight,
        undo: [...s.undo, snapshot],
      };
      setSession(after);
      if (after.pos >= queue.length) ref.current.onFinish(after);
    },
    [deck.uid, setSession, setStore],
  );

  const undo = useCallback(() => {
    const { session: s, store: st } = ref.current;
    const last = s.undo[s.undo.length - 1];
    if (!last) return;
    const cardsState = { ...st.cards };
    if (last.prev) cardsState[last.key] = last.prev;
    else delete cardsState[last.key];
    const next: Store = { ...st, cards: cardsState };
    saveStore(next);
    setStore(next);
    const { key: _key, prev: _prev, ...restored } = last;
    setSession({ ...restored, undo: s.undo.slice(0, -1) });
  }, [setSession, setStore]);

  // Keys: Space or Enter shows the answer, then takes the suggested grade;
  // 1 to 4 (or A to D) pick a choice, then grade; Z or U undoes; Escape ends.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (ignoreKey(event)) return;
      const { session: s, card: c, suggested: g } = ref.current;
      const key = event.key.toLowerCase();
      const onControl = !!(event.target as HTMLElement | null)?.closest("button, a, summary");
      if (key === " " || key === "enter") {
        if (onControl) return;
        event.preventDefault();
        if (!s.revealed) {
          if (c.kind !== "question") reveal();
        } else grade(g);
      } else if (/^[1-4]$/.test(key)) {
        event.preventDefault();
        const n = Number(key) - 1;
        if (c.kind === "question" && s.picked === null) pick(n);
        else if (s.revealed) grade(GRADES[n].grade);
      } else if (/^[a-d]$/.test(key) && c.kind === "question" && s.picked === null) {
        event.preventDefault();
        pick(key.charCodeAt(0) - 97);
      } else if (key === "z" || key === "u") {
        event.preventDefault();
        undo();
      } else if (key === "escape") {
        end();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [end, grade, pick, reveal, undo]);

  // Each new card takes focus, so keyboard and screen reader users start
  // from its top; on a phone the page scrolls back up to it.
  const cardRef = useRef<HTMLDivElement>(null);
  const shown = `${session.pos}:${card.key}`;
  const firstCard = useRef(true);
  useEffect(() => {
    if (firstCard.current) {
      firstCard.current = false;
      return;
    }
    const element = cardRef.current;
    if (!element) return;
    element.focus({ preventScroll: true });
    if (element.getBoundingClientRect().top < 0) element.scrollIntoView({ block: "start" });
  }, [shown]);

  // Swiping a revealed card on a touch screen: right for Good, left for
  // Again. A mostly vertical move is left to scrolling.
  const drag = useRef<{ id: number; x: number; y: number; dx: number; active: boolean } | null>(null);
  const dragged = useRef(false);
  const [dx, setDx] = useState(0);
  const [leaving, setLeaving] = useState<"left" | "right" | null>(null);
  useEffect(() => {
    setDx(0);
    setLeaving(null);
  }, [shown]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragged.current = false;
    if (event.pointerType === "mouse" || !session.revealed || leaving) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dx: 0, active: false };
  };
  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const moveX = event.clientX - d.x;
    const moveY = event.clientY - d.y;
    if (!d.active) {
      if (Math.abs(moveX) < 8 && Math.abs(moveY) < 8) return;
      if (Math.abs(moveY) > Math.abs(moveX)) {
        drag.current = null;
        return;
      }
      d.active = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    d.dx = moveX;
    setDx(moveX);
  };
  const onPointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d?.active) return;
    dragged.current = true;
    if (event.type === "pointerup" && Math.abs(d.dx) > SWIPE) {
      const direction = d.dx > 0 ? "right" : "left";
      setLeaving(direction);
      ref.current.busy = true;
      window.setTimeout(() => {
        ref.current.busy = false;
        setLeaving(null);
        setDx(0);
        grade(direction === "right" ? "good" : "again");
      }, reduced ? 0 : 180);
    } else {
      setDx(0);
    }
  };

  const onCardClick = (event: React.MouseEvent) => {
    if (dragged.current || session.revealed || card.kind === "question") return;
    if ((event.target as HTMLElement).closest("a, button")) return;
    reveal();
  };

  const swipe = leaving ? (leaving === "right" ? 1 : -1) : Math.max(-1, Math.min(1, dx / SWIPE));
  const transform = leaving
    ? `translateX(${leaving === "right" ? 120 : -120}vw) rotate(${leaving === "right" ? 12 : -12}deg)`
    : dx
      ? `translateX(${dx}px) rotate(${dx / 24}deg)`
      : undefined;
  const Icon = KIND_ICONS[card.kind];
  const status = !state ? "New" : state.ivl === 0 ? "Learning" : "Review";

  return (
    <div className={styles.study}>
      <div className={styles.studyBar}>
        <button type="button" className={styles.iconButton} onClick={end} aria-label="End the session">
          <X size={20} aria-hidden />
        </button>
        <div className={styles.progress}>
          <div className={styles.progressText}>
            <span className={styles.progressTitle}>{deck.title}</span>
            <span aria-live="polite">
              {number(session.pos + 1)} of {number(session.queue.length)}
            </span>
          </div>
          <div
            className={styles.progressTrack}
            role="progressbar"
            aria-label="Cards done"
            aria-valuemin={0}
            aria-valuemax={session.queue.length}
            aria-valuenow={session.pos}
          >
            <div
              className={styles.progressFill}
              style={{ width: `${(session.pos / session.queue.length) * 100}%` }}
            />
          </div>
        </div>
        <button
          type="button"
          className={styles.iconButton}
          onClick={undo}
          disabled={session.undo.length === 0}
          aria-label="Undo the last grade"
          title="Undo (Z)"
        >
          <Undo2 size={18} aria-hidden />
        </button>
      </div>

      <div
        key={shown}
        ref={cardRef}
        tabIndex={-1}
        className={styles.stage}
        data-dragging={dx !== 0 && !leaving ? "" : undefined}
        style={{ transform }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onClick={onCardClick}
        aria-label={`${KIND_NAMES[card.kind]}, card ${session.pos + 1} of ${session.queue.length}`}
        role="group"
      >
        <span
          className={styles.swipeLabel}
          data-side={swipe >= 0 ? "right" : "left"}
          style={{ opacity: Math.abs(swipe) }}
          aria-hidden
        >
          {swipe >= 0 ? "Good" : "Again"}
        </span>
        <div className={styles.flipper} data-flipped={card.kind !== "question" && session.revealed}>
          {card.kind === "question" ? (
            <div className={styles.face}>
              <CardMeta icon={Icon} kind={card.kind} id={card.id} status={status} />
              <QuestionCard
                card={card}
                picked={session.picked}
                onPick={pick}
                bookUrl={bookLink(deck, card)}
              />
            </div>
          ) : (
            <>
              <div className={clsx(styles.face, styles.front)} inert={session.revealed}>
                <CardMeta icon={Icon} kind={card.kind} id={card.kind === "problem" ? card.id : null} status={status} />
                <CardText
                  text={card.front}
                  className={clsx(styles.frontText, card.kind === "recall" && styles.frontLarge)}
                />
              </div>
              <div className={clsx(styles.face, styles.back)} inert={!session.revealed}>
                <CardMeta icon={Icon} kind={card.kind} id={card.kind === "problem" ? card.id : null} status={status} />
                <CardText text={card.front} className={styles.echo} />
                <CardText text={card.back} className={styles.answer} />
                <BookLink
                  to={bookLink(deck, card)}
                  section={card.kind === "recall" && card.section ? deck.sections[card.section] : null}
                />
              </div>
            </>
          )}
        </div>
      </div>

      <div className={styles.actions}>
        {!session.revealed ? (
          card.kind === "question" ? (
            <p className={styles.hint}>
              Pick a choice<span className={styles.keys}>, or press 1 to 4</span>.
            </p>
          ) : (
            <>
              <button type="button" className={clsx(styles.primary, styles.showAnswer)} onClick={reveal}>
                Show answer
              </button>
              <p className={clsx(styles.hint, styles.keys)}>Space shows the answer.</p>
            </>
          )
        ) : (
          <>
            <p className={styles.hint}>
              <span className={styles.keys}>How well did you know it?</span>
              <span className={styles.touchOnly}>Swipe right for Good, left for Again.</span>
            </p>
            <div className={styles.grades} role="group" aria-label="Grade your recall">
              {GRADES.map(({ grade: g, label }) => (
                <button
                  key={g}
                  type="button"
                  className={styles.grade}
                  data-grade={g}
                  data-suggested={g === suggested || undefined}
                  onClick={() => grade(g)}
                  aria-label={`${label}, back in ${preview(state, g)}`}
                >
                  <span className={styles.gradeLabel}>{label}</span>
                  <span className={styles.gradeWhen}>{preview(state, g)}</span>
                </button>
              ))}
            </div>
            <p className={clsx(styles.hint, styles.keys)}>
              {suggested === "good" ? "Space for Good" : "Space for Again"}, 1 to 4 to grade, Z to undo.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

function CardMeta({
  icon: Icon,
  kind,
  id,
  status,
}: {
  icon: LucideIcon;
  kind: CardKind;
  id: string | null;
  status: string;
}) {
  return (
    <div className={styles.cardMeta}>
      <span className={styles.cardKind}>
        <Icon size={15} aria-hidden />
        {KIND_NAMES[kind]}
      </span>
      {id ? <span className={styles.cardId}>{id}</span> : null}
      <span className={styles.cardStatus} data-status={status.toLowerCase()}>
        {status}
      </span>
    </div>
  );
}

function BookLink({ to, section }: { to: string; section: string | null }) {
  return (
    <a href={to} target="_blank" rel="noopener" className={styles.bookLink}>
      <BookOpen size={14} aria-hidden />
      {section ? `Read ${section} in the book` : "Read it in the book"}
    </a>
  );
}

function QuestionCard({
  card,
  picked,
  onPick,
  bookUrl,
}: {
  card: Extract<StudyCard, { kind: "question" }>;
  picked: number | null;
  onPick: (index: number) => void;
  bookUrl: string;
}) {
  const answered = picked !== null;
  const right = answered && card.choices[picked].correct;
  return (
    <div className={styles.question}>
      <CardText text={card.stem} className={styles.stem} />
      <ul className={styles.choices}>
        {card.choices.map((choice, index) => {
          const verdict = !answered
            ? null
            : index === picked
              ? choice.correct
                ? "right"
                : "wrong"
              : choice.correct
                ? "missed"
                : "other";
          return (
            <li key={index} className={styles.choiceRow} data-verdict={verdict ?? undefined}>
              <button
                type="button"
                className={styles.choice}
                aria-disabled={answered || undefined}
                aria-pressed={index === picked}
                onClick={() => !answered && onPick(index)}
              >
                <span className={styles.choiceMark} aria-hidden>
                  {verdict === "right" || verdict === "missed" ? (
                    <Check size={11} strokeWidth={3.5} />
                  ) : verdict === "wrong" ? (
                    <X size={11} strokeWidth={3.5} />
                  ) : null}
                </span>
                <CardText text={choice.text} className={styles.choiceText} />
              </button>
              {answered ? (
                <div className={styles.choiceNote}>
                  {index === picked ? (
                    <p className={styles.verdict} data-right={right || undefined}>
                      {right ? "Correct!" : "Not quite"}
                    </p>
                  ) : null}
                  <CardText text={choice.note} />
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
      {answered ? (
        <div className={styles.explanation}>
          <p className={styles.explanationLabel}>Explanation</p>
          <CardText text={card.explanation} />
          <BookLink to={bookUrl} section={null} />
        </div>
      ) : null}
    </div>
  );
}

function Done({
  deck,
  session,
  store,
  onReview,
  onRestart,
}: {
  deck: DeckPageProps["deck"];
  session: Session;
  store: Store;
  onReview: (queue: StudyCard[]) => void;
  onRestart: () => void;
}) {
  const firsts = Object.values(session.first);
  const tally = (g: Grade) => firsts.filter((f) => f === g).length;
  const asked = Object.values(session.firstRight);
  const right = asked.filter(Boolean).length;
  const byKey = new Map(session.queue.map((card) => [card.key, card]));
  const missed = Object.entries(session.first)
    .filter(([key, g]) => g === "again" || session.firstRight[key] === false)
    .map(([key]) => byKey.get(key))
    .filter((card): card is StudyCard => card !== undefined);
  const now = Date.now();
  const upcoming = Object.values(store.cards)
    .filter((state) => state.deck === deck.uid && state.due > now)
    .reduce((soonest, state) => Math.min(soonest, state.due), Infinity);

  return (
    <div className={styles.done}>
      <h1 className={styles.title}>Session done</h1>
      <p className={styles.lead}>
        You studied {plural(firsts.length, "card")} from {deck.title}.
        {asked.length > 0
          ? ` You answered ${number(right)} of ${plural(asked.length, "multiple-choice question")} right the first time.`
          : ""}
        {Number.isFinite(upcoming) ? ` The next card is due ${whenDue(upcoming, now)}.` : ""}
      </p>
      <dl className={styles.stats}>
        {GRADES.map(({ grade: g, label }) => (
          <div key={g} className={styles.stat} data-grade={g}>
            <dt>{label}</dt>
            <dd>{number(tally(g))}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.startActions}>
        {missed.length > 0 ? (
          <button type="button" className={styles.primary} onClick={() => onReview(missed)}>
            <RotateCcw size={16} aria-hidden />
            Review the {number(missed.length)} you missed
          </button>
        ) : null}
        <button
          type="button"
          className={missed.length > 0 ? styles.secondary : styles.primary}
          onClick={onRestart}
        >
          Back to the deck
        </button>
        <Link to={`/flashcards?section=${deck.exam}`} className={styles.textLink}>
          All decks
        </Link>
      </div>
    </div>
  );
}
