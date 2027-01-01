import React, { useMemo, useState } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { useHistory, useLocation } from "@docusaurus/router";
import SectionCode, { withCodes } from "@site/src/components/SectionCode";
import { EXAM_SECTIONS } from "@cpabear/core/sections";
import type { BearKind, BearModel } from "@site/plugins/bear-ids";
import type { Bear, BearCatalog } from "@site/plugins/bears";
import { CountTabs, finder, ListBones, pageOf, SearchField, Select, Summary, useTyped } from "./bookLists";
import CopyId from "./CopyId";
import { useKeptPlace } from "./keptPlace";
import Pages from "./Pages";
import Shell from "./Shell";
import { plural, styles } from "./shared";
import { Bone, rowsOf, Skeleton, vary } from "./Skeletons";
import { useVideoList } from "./videoLists";
import { videoUrl } from "./VideoReview";
import pageLinks from "./pages.module.css";
import css from "./bears.module.css";

// /admin/bears: every bear illustration, a few to a page, each with its ID,
// which copies itself, the image model that made it, and where it is used: the
// chapters, the videos, and the pages of the site. A video that is on
// /admin/videos is a link to it there; one that has not been rendered yet is
// named alone.
//
// The address says what is on screen: ?kind=site, &model=nano-banana-3 (or
// none), &used=far (or site or nowhere), &q= for words or for one or more IDs
// (?q=BEAR-00012,BEAR-01560), and &page=.
//
// plugins/bears.ts writes the list.

const BEARS_ON_PAGE = 24;
/** How many chapters, or videos, show before the button for the rest. */
const USES_SHOWN = 4;

const KINDS: { value: BearKind | null; label: string }[] = [
  { value: null, label: "All" },
  { value: "video", label: "Chapters and videos" },
  { value: "site", label: "Site" },
  { value: "outline", label: "Outlines" },
  { value: "style", label: "Style samples" },
];
const MADE_WITH: Record<BearModel, string> = {
  "gpt-image-2.6": "GPT Image 2.6 (OpenAI)",
  "nano-banana-3": "Nano Banana 3 (Antigravity)",
  "gpt-image-2.5": "GPT Image 2.5 (OpenAI)",
};
const NO_MODEL = "none";
const ON_SITE = "site";
const NOWHERE = "nowhere";

type Asked = { kind: string | null; model: string | null; used: string | null; q: string };

const bearsUrl = (asked: Asked, page = 1): string => {
  const params = new URLSearchParams();
  for (const key of ["kind", "model", "used", "q"] as const) if (asked[key]) params.set(key, asked[key]);
  if (page > 1) params.set("page", String(page));
  const search = params.toString().replaceAll("%2C", ",");
  return `/admin/bears${search ? `?${search}` : ""}`;
};

/** What a bear goes by: its file's name, which is what a chapter or a slide
 *  calls it, after its folder for one of the site's own, whose names repeat. */
const nameOf = ({ file }: Bear): string => file.replace(/^.*\/static\/img\/|^.*\/|\.\w+$/g, "");

const isUnused = (bear: Bear) => bear.chapters.length + bear.videos.length + bear.site.length === 0;

function isUsedIn(bear: Bear, where: string, { chapters, videos }: BearCatalog): boolean {
  if (where === NOWHERE) return isUnused(bear);
  if (where === ON_SITE) return bear.site.length > 0;
  return (
    bear.chapters.some((use) => chapters[use.chapter].section === where) ||
    bear.videos.some((use) => videos[use.video].section === where)
  );
}

export default function BearsPage({ catalog }: { catalog: BearCatalog }): React.JSX.Element {
  return (
    <Shell
      page="bears"
      title="Bear illustrations"
      lead="Every picture of a bear in the book, the videos, and the site, with the image model that made it and where it is used. Copy a bear's ID to name it in a request."
      description="The bear illustrations, for the book's admins to review."
      back={{ to: "/admin", label: "Admin" }}
      skeleton={<BearsBones />}
    >
      <Bears catalog={catalog} />
    </Shell>
  );
}

function Bears({ catalog }: { catalog: BearCatalog }): React.JSX.Element {
  const { search } = useLocation();
  const history = useHistory();
  const { list } = useVideoList();
  const rendered = useMemo(() => list && new Set(list.videos.map((v) => v.id)), [list]);
  const params = new URLSearchParams(search);
  const asked: Asked = {
    kind: KINDS.find((k) => k.value && k.value === params.get("kind"))?.value ?? null,
    model: [...Object.keys(MADE_WITH), NO_MODEL].find((m) => m === params.get("model")) ?? null,
    used: [...EXAM_SECTIONS.map((s) => s.id as string), ON_SITE, NOWHERE].find((u) => u === params.get("used")) ?? null,
    q: params.get("q") ?? "",
  };
  const [typed, setTyped] = useTyped(asked.q, (q) => history.replace(bearsUrl({ ...asked, q })));
  const go = (change: Partial<Asked>) => history.push(bearsUrl({ ...asked, q: typed.trim(), ...change }));

  const textOf = (bear: Bear) =>
    [
      bear.id,
      bear.file,
      nameOf(bear),
      bear.shows,
      ...bear.chapters.map((use) => `${catalog.chapters[use.chapter].title} ${use.heading ?? ""} ${use.anchor ?? ""}`),
      ...bear.videos.map(({ video }) => {
        const { section, number, title, chapter } = catalog.videos[video];
        return `${section}/${number} ${title} ${chapter}`;
      }),
      ...bear.site.map(({ label }) => label),
    ].join(" ");
  // The tabs count what the rest of the address leaves.
  const fitting = useMemo(() => {
    const has = finder(asked.q, /^bear-\d/);
    return catalog.bears.filter(
      (bear) =>
        (!asked.model || (bear.model ?? NO_MODEL) === asked.model) &&
        (!asked.used || isUsedIn(bear, asked.used, catalog)) &&
        has({ id: bear.id, text: () => textOf(bear) }),
    );
  }, [catalog, asked.model, asked.used, asked.q]);
  const found = fitting.filter((bear) => !asked.kind || bear.kind === asked.kind);
  const { page, pages, shown, count } = pageOf(found, params.get("page"), BEARS_ON_PAGE, "bear");
  const pager = (label: string) => (
    <Pages page={page} pages={pages} label={label} url={(n) => bearsUrl(asked, n)} />
  );

  return (
    <>
      <CountTabs
        label="Kind"
        one="bear"
        options={KINDS.map(({ value, label }) => ({
          value,
          name: label,
          label,
          count: value ? fitting.filter((bear) => bear.kind === value).length : fitting.length,
        }))}
        value={asked.kind as BearKind | null}
        onChange={(kind) => go({ kind })}
      />
      <div className={styles.toolbar}>
        <SearchField
          label="Search bears"
          placeholder="Search by ID, what it shows, or where it is used"
          value={typed}
          onChange={setTyped}
        />
        <Select label="Image model" value={asked.model} onChange={(model) => go({ model })}>
          <option value="">Any image model</option>
          {Object.entries(MADE_WITH).map(([model, label]) => (
            <option key={model} value={model}>
              {label}
            </option>
          ))}
          <option value={NO_MODEL}>Model not recorded</option>
        </Select>
        <Select label="Where it is used" value={asked.used} onChange={(used) => go({ used })}>
          <option value="">Used anywhere or not</option>
          {EXAM_SECTIONS.map((s) => (
            <option key={s.id} value={s.id}>
              In {s.code}
            </option>
          ))}
          <option value={ON_SITE}>On the site</option>
          <option value={NOWHERE}>Not used</option>
        </Select>
      </div>
      <Summary count={count}>{pager("Pages, at the top")}</Summary>
      {found.length === 0 ? <p className={styles.empty}>No bears here.</p> : null}
      {/* A list of its own for each address, which starts afresh. */}
      <BearList key={search} bears={shown} catalog={catalog} rendered={rendered} />
      <div className={pageLinks.foot}>{pager("Pages, at the bottom")}</div>
    </>
  );
}

/** The videos there are to watch, or null until that is known. */
type Rendered = Set<string> | null;

function BearList({
  bears,
  catalog,
  rendered,
}: {
  bears: Bear[];
  catalog: BearCatalog;
  rendered: Rendered;
}): React.JSX.Element {
  useKeptPlace(true);
  return (
    <ol className={clsx(styles.list, css.bears)}>
      {bears.map((bear) => (
        <Item key={bear.id} bear={bear} catalog={catalog} rendered={rendered} />
      ))}
    </ol>
  );
}

function Item({
  bear,
  catalog,
  rendered,
}: {
  bear: Bear;
  catalog: BearCatalog;
  rendered: Rendered;
}): React.JSX.Element {
  const name = nameOf(bear);
  return (
    <li className={css.bear}>
      <a href={bear.src} target="_blank" rel="noopener" className={css.picture} aria-label={`${name}, the picture alone`}>
        <img src={bear.src} alt="" loading="lazy" data-kind={bear.kind} />
      </a>
      <div className={css.about}>
        <h2 className={css.name}>{name}</h2>
        <div className={css.ids}>
          <CopyId id={bear.id} of="bear" />
          <span className={css.model} data-model={bear.model ?? undefined}>
            {bear.model ? MADE_WITH[bear.model] : "Model not recorded"}
          </span>
        </div>
        {bear.shows ? (
          <p className={css.shows} title={bear.shows}>
            {bear.shows}
          </p>
        ) : null}
        <Uses title="chapter" uses={bear.chapters}>
          {({ chapter, heading, anchor }) => {
            const { title, url, section } = catalog.chapters[chapter];
            return (
              <>
                <Code section={section} />{" "}
                <Link to={anchor ? `${url}#${anchor}` : url}>{withCodes(heading ? `${title}: ${heading}` : title)}</Link>
              </>
            );
          }}
        </Uses>
        <Uses title="video" uses={bear.videos}>
          {({ video, slides }) => {
            const { id, section, number, title, chapter } = catalog.videos[video];
            return (
              <>
                <Code section={section} /> {number}{" "}
                {rendered?.has(id) ? <Link to={videoUrl(id, null)}>{withCodes(title)}</Link> : withCodes(title)}
                <span className={css.more}>
                  {" "}
                  ({withCodes(chapter)}). {rendered && !rendered.has(id) ? "Not rendered yet. " : ""}
                  {slides.length > 1 ? "Slides" : "Slide"} {slides.map((slide) => `${section}/${number}/${slide}`).join(", ")}
                </span>
              </>
            );
          }}
        </Uses>
        <Uses title="place" name="On the site" uses={bear.site}>
          {({ label, to }) => (to ? <Link to={to}>{label}</Link> : label)}
        </Uses>
        {isUnused(bear) ? <p className={css.more}>Not used anywhere</p> : null}
      </div>
    </li>
  );
}

const Code = ({ section }: { section: string }) => <SectionCode>{section.toUpperCase()}</SectionCode>;

/** Where a bear is used, a line for each, the first few until asked for all. */
function Uses<T>({
  title,
  name,
  uses,
  children,
}: {
  title: string;
  name?: string;
  uses: T[];
  children: (use: T) => React.ReactNode;
}): React.JSX.Element | null {
  const [all, setAll] = useState(false);
  if (uses.length === 0) return null;
  // One more line than the button would take is no reason for a button.
  const shown = all || uses.length <= USES_SHOWN + 1 ? uses : uses.slice(0, USES_SHOWN);
  return (
    <div className={css.uses}>
      <h3 className={css.where}>{name ?? `In ${plural(uses.length, title)}`}</h3>
      <ul className={styles.list}>
        {shown.map((use, i) => (
          <li key={i}>{children(use)}</li>
        ))}
      </ul>
      {shown.length < uses.length ? (
        <button type="button" className={clsx(styles.textButton, css.all, "cpab-tap")} onClick={() => setAll(true)}>
          Show all {uses.length}
        </button>
      ) : null}
    </div>
  );
}

function BearsBones(): React.JSX.Element {
  return (
    <Skeleton label="Loading the bears">
      <ListBones tabs={["4rem", "10.5rem", "3.5rem", "5.5rem", "7.5rem"]} />
      <div className={css.bears}>
        {rowsOf(6).map((i) => (
          <div key={i} className={css.bear}>
            <div className={css.picture}>
              <Bone width="100%" height="100%" />
            </div>
            <div className={css.about}>
              <div className={css.name}>
                <Bone width={vary(i, "9rem", "7rem", "11rem")} />
              </div>
              <div className={css.ids}>
                <Bone width="14rem" />
              </div>
              <div className={css.shows}>
                <Bone width="100%" />
                <Bone width="70%" />
              </div>
              <div className={css.uses}>
                <Bone width="6rem" />
                <Bone width={vary(i, "90%", "75%", "82%")} />
                <Bone width={vary(i, "70%", "85%", "65%")} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Skeleton>
  );
}
