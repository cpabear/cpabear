import React, {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useReducer,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { useHistory, useLocation } from "@docusaurus/router";
import MDXContent from "@theme/MDXContent";
import loaders from "@generated/cpabear-figures/default/loaders.js";
import { Search } from "lucide-react";
import SectionCode, { withCodes } from "@site/src/components/SectionCode";
import { loader } from "@site/src/components/loader";
import { EXAM_SECTIONS } from "@cpabear/core/sections";
import { diagramId, isFigureRef } from "@site/plugins/figure-ids";
import type { Figure, FigureChapter } from "@site/plugins/figures";
import CopyId from "./CopyId";
import { useKeptPlace } from "./keptPlace";
import Pages from "./Pages";
import Shell from "./Shell";
import { Message, plural, styles } from "./shared";
import { Bone, rowsOf, SearchBones, Skeleton, TabBones } from "./Skeletons";
import pageLinks from "./pages.module.css";
import css from "./figures.module.css";

// /admin/figures: every drawing and diagram in the chapters, in the book's
// order, a few to a page, each as a wide column shows it beside how a phone
// does. Its ID copies itself, to name it in a request or to a coding agent, and
// a link leads to it in its chapter.
//
// The address says what is on screen: ?section=aud, &chapter=aud-going-concern,
// &q= for words in a title, a heading, or a chapter's name, or for one or more
// IDs (?q=FIG-AUD-00012,FIG-ISC-00003), and &page=.
//
// plugins/figures.ts writes the list. The figures themselves come from the
// chapters' own compiled pages, which are read for them and never shown.

const FIGURES_ON_PAGE = 20;
const TYPING_DELAY = 250;

type Shown = { figure: Figure; chapter: FigureChapter };
type Asked = { section: string | null; chapter: string | null; q: string };

const figuresUrl = ({ section, chapter, q }: Asked, page = 1): string => {
  const params = new URLSearchParams();
  if (section) params.set("section", section);
  if (chapter) params.set("chapter", chapter);
  if (q) params.set("q", q);
  if (page > 1) params.set("page", String(page));
  const search = params.toString().replaceAll("%2C", ",");
  return `/admin/figures${search ? `?${search}` : ""}`;
};

/** Whether a figure has what was typed: one of the IDs, or every word. */
function finder(q: string): (shown: Shown) => boolean {
  const words = q.toLowerCase().split(/[\s,]+/).filter(Boolean);
  const ids = words.filter((word) => word.startsWith("fig-"));
  if (ids.length > 0) return ({ figure }) => ids.some((id) => figure.id.toLowerCase().startsWith(id));
  return ({ figure, chapter }) => {
    const text = [figure.id, figure.title, figure.heading, chapter.title].join(" ").toLowerCase();
    return words.every((word) => text.includes(word));
  };
}

export default function FiguresPage({ catalog }: { catalog: FigureChapter[] }): React.JSX.Element {
  return (
    <Shell
      page="figures"
      title="Figures"
      lead="Every drawing and diagram in the textbook, as a desktop shows it and as a phone does. Copy a figure's ID to name it in a request."
      description="The textbook's figures, for the book's admins to review."
      back={{ to: "/admin", label: "Admin" }}
      skeleton={<FiguresBones />}
    >
      <Figures catalog={catalog} />
    </Shell>
  );
}

function Figures({ catalog }: { catalog: FigureChapter[] }): React.JSX.Element {
  const { search } = useLocation();
  const history = useHistory();
  const params = new URLSearchParams(search);
  const q = params.get("q") ?? "";
  const section = EXAM_SECTIONS.find((s) => s.id === params.get("section"))?.id ?? null;
  const own = catalog.filter((c) => !section || c.section === section);
  const chapter = own.find((c) => c.uid === params.get("chapter"))?.uid ?? null;

  // What is typed goes into the address after a short rest.
  const [typed, setTyped] = useState(q);
  const sent = useRef(q);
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
      history.replace(figuresUrl({ section, chapter, q: next }));
    }, TYPING_DELAY);
    return () => window.clearTimeout(timer);
  }, [typed, section, chapter, history]);

  const has = finder(q);
  const shown = own
    .filter((c) => !chapter || c.uid === chapter)
    .flatMap((c) => c.figures.map((figure) => ({ figure, chapter: c })))
    .filter(has);
  const pages = Math.max(1, Math.ceil(shown.length / FIGURES_ON_PAGE));
  const page = Math.min(pages, Math.max(1, Math.floor(Number(params.get("page"))) || 1));
  const first = (page - 1) * FIGURES_ON_PAGE;
  const onPage = shown.slice(first, first + FIGURES_ON_PAGE);
  const count =
    pages > 1
      ? `${(first + 1).toLocaleString()} to ${(first + onPage.length).toLocaleString()} of ${plural(shown.length, "figure")}`
      : plural(shown.length, "figure");

  const countOf = (id: string | null) =>
    catalog.reduce((sum, c) => sum + (!id || c.section === id ? c.figures.length : 0), 0);
  const options = (from: FigureChapter[]) =>
    from.map((c) => (
      <option key={c.uid} value={c.uid}>
        {c.title} ({c.figures.length})
      </option>
    ));
  const pager = (label: string) => (
    <Pages page={page} pages={pages} label={label} url={(n) => figuresUrl({ section, chapter, q }, n)} />
  );

  return (
    <>
      <div className={clsx(styles.tabs, css.sections)} role="tablist" aria-label="Exam section">
        {[null, ...EXAM_SECTIONS].map((s) => {
          const id = s?.id ?? null;
          return (
            <button
              key={id ?? "all"}
              type="button"
              role="tab"
              aria-selected={id === section}
              aria-label={`${s?.name ?? "All sections"}, ${plural(countOf(id), "figure")}`}
              className={clsx(styles.tab, id === section && styles.tabCurrent)}
              onClick={() => history.push(figuresUrl({ section: id, chapter: null, q: typed.trim() }))}
            >
              {s ? <SectionCode>{s.code}</SectionCode> : "All"}{" "}
              <span className={css.tabCount}>{countOf(id).toLocaleString()}</span>
            </button>
          );
        })}
      </div>
      <div className={styles.toolbar}>
        <label className={clsx(styles.search, css.search)}>
          <Search size={15} aria-hidden />
          <input
            className={styles.input}
            type="search"
            placeholder="Search by ID, title, or heading"
            aria-label="Search figures"
            value={typed}
            onChange={(event) => setTyped(event.target.value)}
          />
        </label>
        <select
          className={clsx(styles.input, css.chapters)}
          aria-label="Chapter"
          value={chapter ?? ""}
          onChange={(event) =>
            history.push(figuresUrl({ section, chapter: event.target.value || null, q: typed.trim() }))
          }
        >
          <option value="">All chapters</option>
          {section
            ? options(own)
            : EXAM_SECTIONS.map((s) => (
                <optgroup key={s.id} label={s.code}>
                  {options(own.filter((c) => c.section === s.id))}
                </optgroup>
              ))}
        </select>
      </div>
      <div className={css.summary}>
        <span className={styles.count} role="status">
          {count}
        </span>
        {pager("Pages, at the top")}
      </div>
      {shown.length === 0 ? <p className={styles.empty}>No figures here.</p> : null}
      {/* A list of its own for each address, which starts afresh. */}
      <FigureList key={search} shown={onPage} />
      <div className={pageLinks.foot}>{pager("Pages, at the bottom")}</div>
    </>
  );
}

/** A chapter's compiled page: a function that returns its elements. */
type PageContent = (typeof loaders)[string] extends () => Promise<{ default: infer P }> ? P : never;

const pages = loader<PageContent>((uid) => loaders[uid]());
/** The figures read so far: each chapter's, by ID. */
const read = new Map<string, Map<string, ReactElement>>();

function FigureList({ shown }: { shown: Shown[] }): React.JSX.Element {
  const [, update] = useReducer((n: number) => n + 1, 0);
  const [failed, setFailed] = useState(false);
  const uids = [...new Set(shown.map(({ chapter }) => chapter.uid))];
  useEffect(() => {
    let here = true;
    Promise.all(uids.map(pages.load)).then(
      () => here && update(),
      () => here && setFailed(true),
    );
    return () => {
      here = false;
    };
  }, []);
  const ready = uids.every((uid) => read.has(uid));
  useKeptPlace(ready);

  if (failed) return <Message kind="error">The figures could not be loaded. Reload the page to try again.</Message>;
  return (
    <>
      <MDXContent>
        {uids.map((uid) => {
          const page = pages.peek(uid);
          return page && !read.has(uid) ? <Reader key={uid} uid={uid} page={page} onRead={update} /> : null;
        })}
      </MDXContent>
      {ready ? (
        <ol className={styles.list}>
          {shown.map(({ figure, chapter }) => (
            <Row key={figure.id} figure={figure} chapter={chapter} drawn={read.get(chapter.uid)?.get(figure.id)} />
          ))}
        </ol>
      ) : (
        <Skeleton label="Loading the figures">
          <RowBones />
        </Skeleton>
      )}
    </>
  );
}

/** Takes the figures out of a chapter's page. The page gets its components from
 *  the MDX context through a hook, so it is called here, in a render. */
function Reader({ uid, page, onRead }: { uid: string; page: PageContent; onRead: () => void }): null {
  const content = page({});
  useEffect(() => {
    const figures = new Map<string, ReactElement>();
    collect(content, figures);
    read.set(uid, figures);
    onRead();
  }, []);
  return null;
}

/** Finds every figure under a node, however deep: some are in a real example,
 *  a solution, or a list. */
function collect(node: ReactNode, into: Map<string, ReactElement>): void {
  Children.forEach(node, (child) => {
    if (!isValidElement<{ id?: unknown; value?: unknown; children?: ReactNode }>(child)) return;
    const { id, value, children } = child.props;
    // Each is shown twice here, so neither keeps its ID, which is its anchor.
    const diagram = typeof value === "string" ? diagramId(value) : null;
    if (diagram) into.set(diagram, cloneElement(child, { value: String(value).replace(/^.*\n/, "") }));
    else if (typeof id === "string" && isFigureRef(id)) into.set(id, cloneElement(child, { id: undefined }));
    else collect(children, into);
  });
}

function Row({
  figure,
  chapter,
  drawn,
}: {
  figure: Figure;
  chapter: FigureChapter;
  drawn: ReactElement | undefined;
}): React.JSX.Element {
  return (
    <li className={css.row} aria-label={figure.title ?? `Diagram ${figure.id}`}>
      <div className={css.head}>
        <CopyId id={figure.id} of="figure" />
        <Link to={`${chapter.url}#${figure.id}`} title="See it in its chapter" className={css.place}>
          {withCodes(figure.heading ? `${chapter.title}: ${figure.heading}` : chapter.title)}
        </Link>
      </div>
      {drawn ? (
        <>
          <div className={clsx("markdown", css.desktop)}>{drawn}</div>
          <div className={clsx("markdown", css.phone)}>{drawn}</div>
        </>
      ) : (
        <p className={styles.count}>This figure is not on its chapter's page.</p>
      )}
    </li>
  );
}

function RowBones(): React.JSX.Element {
  return (
    <>
      {rowsOf(3).map((i) => (
        <div key={i} className={css.row}>
          <div className={css.head}>
            <Bone width="6.5rem" />
            <Bone width="18rem" />
          </div>
          <div className={css.desktop}>
            <Bone width="100%" height="20rem" />
          </div>
          <div className={css.phone}>
            <Bone width="100%" height="26rem" />
          </div>
        </div>
      ))}
    </>
  );
}

function FiguresBones(): React.JSX.Element {
  return (
    <Skeleton label="Loading the figures">
      <div className={css.sections}>
        <TabBones widths={["3.5rem", ...rowsOf(6).map(() => "3.75rem")]} />
      </div>
      <SearchBones />
      <div className={css.summary}>
        <span className={styles.count}>
          <Bone width="9rem" />
        </span>
      </div>
      <RowBones />
    </Skeleton>
  );
}
