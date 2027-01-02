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
import SectionCode, { withCodes } from "@site/src/components/SectionCode";
import { loader } from "@site/src/components/loader";
import Drawing from "@site/src/components/Drawing";
import type { DrawnFigure } from "@cpabear/core/figure";
import { EXAM_SECTIONS } from "@cpabear/core/sections";
import { diagramId, isFigureRef } from "@site/plugins/figure-ids";
import type { Figure, FigureChapter } from "@site/plugins/figures";
import CopyId from "./CopyId";
import { useKeptPlace } from "./keptPlace";
import Pages from "./Pages";
import Shell from "./Shell";
import { CountTabs, finder, ListBones, pageOf, SearchField, Select, Summary, useTyped } from "./bookLists";
import { Message, styles } from "./shared";
import { Bone, rowsOf, Skeleton } from "./Skeletons";
import pageLinks from "./pages.module.css";
import css from "./figures.module.css";

// /admin/figures: every drawing and diagram in the chapters and in the
// explanations of questions, in the book's order, a few to a page, each as a
// wide column shows it beside how a phone does. Its ID copies itself, to name
// it in a request or to a coding agent, and a link leads to it on its page, or
// to its question, which shows it once answered.
//
// The address says what is on screen: ?section=aud, &chapter=aud-going-concern,
// &in=questions or &in=text, &q= for words in a title, a heading, or a chapter's name, or for one or more
// IDs (?q=FIG-AUD-00012,FIG-ISC-00003), and &page=.
//
// plugins/figures.ts writes the list. The figures themselves come from the
// chapters' and the practice sets' own compiled pages, which are read for them
// and never shown, and from the simulations.

const FIGURES_ON_PAGE = 20;

type Shown = { figure: Figure; chapter: FigureChapter };
/** Where the figures are: in the text, in questions, or both (null). */
type Place = "text" | "questions" | null;
type Asked = { section: string | null; chapter: string | null; place: Place; q: string };

const figuresUrl = ({ section, chapter, place, q }: Asked, page = 1): string => {
  const params = new URLSearchParams();
  if (section) params.set("section", section);
  if (chapter) params.set("chapter", chapter);
  if (place) params.set("in", place);
  if (q) params.set("q", q);
  if (page > 1) params.set("page", String(page));
  const search = params.toString().replaceAll("%2C", ",");
  return `/admin/figures${search ? `?${search}` : ""}`;
};

export default function FiguresPage({ catalog }: { catalog: FigureChapter[] }): React.JSX.Element {
  return (
    <Shell
      page="figures"
      title="Figures"
      lead="Every drawing and diagram in the textbooks and in the explanations of questions, as a desktop shows it and as a phone does. Copy a figure's ID to name it in a request."
      description="The textbooks' figures, for the book's admins to review."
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
  const place = (["text", "questions"] as const).find((p) => p === params.get("in")) ?? null;
  const isThere = (figure: Figure) => !place || (figure.question ? "questions" : "text") === place;
  // Of each chapter, the figures of the kind that is asked for
  const there = catalog
    .map((c) => ({ ...c, figures: c.figures.filter(isThere) }))
    .filter((c) => c.figures.length > 0);
  const own = there.filter((c) => !section || c.section === section);
  const chapter = own.find((c) => c.uid === params.get("chapter"))?.uid ?? null;

  const [typed, setTyped] = useTyped(q, (next) => history.replace(figuresUrl({ section, chapter, place, q: next })));

  const has = finder(q, /^fig-/);
  const found = own
    .filter((c) => !chapter || c.uid === chapter)
    .flatMap((c) => c.figures.map((figure) => ({ figure, chapter: c })))
    .filter(({ figure, chapter: c }) =>
      has({ id: figure.id, text: () => [figure.id, figure.title, figure.heading, figure.question, c.title].join(" ") }),
    );
  const { page, pages, shown, count } = pageOf(found, params.get("page"), FIGURES_ON_PAGE, "figure");

  const countOf = (id: string | null) =>
    there.reduce((sum, c) => sum + (!id || c.section === id ? c.figures.length : 0), 0);
  const options = (from: FigureChapter[]) =>
    from.map((c) => (
      <option key={c.uid} value={c.uid}>
        {c.title} ({c.figures.length})
      </option>
    ));
  const pager = (label: string) => (
    <Pages page={page} pages={pages} label={label} url={(n) => figuresUrl({ section, chapter, place, q }, n)} />
  );

  return (
    <>
      <CountTabs
        label="Exam section"
        one="figure"
        options={[null, ...EXAM_SECTIONS].map((s) => ({
          value: s?.id ?? null,
          name: s?.name ?? "All sections",
          label: s ? <SectionCode>{s.code}</SectionCode> : "All",
          count: countOf(s?.id ?? null),
        }))}
        value={section}
        onChange={(id) => history.push(figuresUrl({ section: id, chapter: null, place, q: typed.trim() }))}
      />
      <div className={styles.toolbar}>
        <SearchField
          label="Search figures"
          placeholder="Search by ID, title, or heading"
          value={typed}
          onChange={setTyped}
        />
        <Select
          label="Chapter"
          wide
          value={chapter}
          onChange={(uid) => history.push(figuresUrl({ section, chapter: uid, place, q: typed.trim() }))}
        >
          <option value="">All chapters</option>
          {section
            ? options(own)
            : EXAM_SECTIONS.map((s) => (
                <optgroup key={s.id} label={s.code}>
                  {options(own.filter((c) => c.section === s.id))}
                </optgroup>
              ))}
        </Select>
        <Select
          label="Where"
          value={place}
          onChange={(next) => history.push(figuresUrl({ section, chapter: null, place: next as Place, q: typed.trim() }))}
        >
          <option value="">Text and questions</option>
          <option value="text">The text</option>
          <option value="questions">Questions</option>
        </Select>
      </div>
      <Summary count={count}>{pager("Pages, at the top")}</Summary>
      {shown.length === 0 ? <p className={styles.empty}>No figures here.</p> : null}
      {/* A list of its own for each address, which starts afresh. */}
      <FigureList key={search} shown={shown} />
      <div className={pageLinks.foot}>{pager("Pages, at the bottom")}</div>
    </>
  );
}

/** A chapter's compiled page, a function that returns its elements, or a
 *  chapter's simulations. */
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
  const content = Array.isArray(page) ? null : page({});
  useEffect(() => {
    const figures = new Map<string, ReactElement>();
    if (Array.isArray(page)) collectDrawn(page, figures);
    else collect(content, figures);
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

/** Finds every drawing in the simulations' explanations. */
function collectDrawn(value: unknown, into: Map<string, ReactElement>): void {
  if (typeof value !== "object" || value === null) return;
  const { kind, drawn } = value as { kind?: unknown; drawn?: DrawnFigure };
  if (kind === "drawing" && drawn?.id) into.set(drawn.id, <Drawing {...drawn} id={undefined} size="question" />);
  else for (const inside of Object.values(value)) collectDrawn(inside, into);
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
        <Link
          to={`${chapter.url}#${figure.question ?? figure.id}`}
          title={figure.question ? "See its question, which shows it once answered" : "See it in its chapter"}
          className={css.place}
        >
          {withCodes(figure.heading ? `${chapter.title}: ${figure.heading}` : chapter.title)}
          {figure.question ? `, ${figure.question}` : null}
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
      <ListBones tabs={["3.5rem", ...rowsOf(6).map(() => "3.75rem")]} />
      <RowBones />
    </Skeleton>
  );
}
