import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import { useHistory, useLocation } from "@docusaurus/router";
import { Check, Copy } from "lucide-react";
import SectionCode from "@site/src/components/SectionCode";
import {
  VIDEOS_API,
  slideAt,
  slideId,
  videoTime,
  type AdminVideo,
  type AdminVideoList,
  type VideoNote,
  type VideoNoteList,
  type VideoSlides,
  type VideoStatus,
} from "@cpabear/core/account/videos";
import { EXAM_SECTIONS, examSection, type ExamSectionId } from "@cpabear/core/sections";
import { request } from "./api";
import Shell from "./Shell";
import { Message, plural, Spinner, styles, Tabs } from "./shared";
import { Bone, rowsOf, Skeleton, TabBones, vary } from "./Skeletons";
import VideoReview, { Status, VideoBones, STATUS_NAMES, videoUrl } from "./VideoReview";
import video from "./videos.module.css";

// /admin/videos: the video series, to watch and mark before it is published,
// from /api/admin/videos (worker/videos.ts). The address says what is on
// screen: ?section=isc lists a section's videos, &show=review those with one
// status, and ?video=isc/3-1-... opens one (VideoReview.tsx). The videos come
// from the workflow in .github/workflows/video-review.yml.

export default function VideosPage(): React.JSX.Element {
  const open = new URLSearchParams(useLocation().search).has("video");
  return (
    <Shell
      page="videos"
      title="Videos"
      lead="Watch each video before it is published, leave notes at the moments that need work, and approve it once nothing does."
      description="The video series, for the book's admins to review."
      wide
      ownHeading={open}
      skeleton={<ListBones />}
    >
      <Videos />
    </Shell>
  );
}

const SHOWN: { value: VideoStatus | null; label: string }[] = [
  { value: null, label: "All" },
  { value: "review", label: STATUS_NAMES.review },
  { value: "changes", label: STATUS_NAMES.changes },
  { value: "approved", label: STATUS_NAMES.approved },
];

const sectionUrl = (section: ExamSectionId, show: VideoStatus | null): string =>
  `/admin/videos?section=${section}${show ? `&show=${show}` : ""}`;

/** "8 h 44 min", or "44 min". */
function hours(seconds: number): string {
  const minutes = Math.round(seconds / 60);
  return minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} h ${minutes % 60} min`;
}

function Videos(): React.JSX.Element {
  const params = new URLSearchParams(useLocation().search);
  const open = params.get("video");
  const show = SHOWN.find((s) => s.value === params.get("show"))?.value ?? null;
  const [list, setList] = useState<AdminVideoList | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    const result = await request<AdminVideoList>(VIDEOS_API.list);
    if (result.ok) {
      setList(result.data);
      setError(null);
    } else setError(result.message);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const update = useCallback((id: string, change: Partial<AdminVideo>) => {
    setList(
      (prev) =>
        prev && { ...prev, videos: prev.videos.map((v) => (v.id === id ? { ...v, ...change } : v)) },
    );
  }, []);

  // Opening a video starts at the top of the page, and going back to the list
  // returns to the same place in it.
  const listTop = useRef(0);
  const wasOpen = useRef(open);
  useLayoutEffect(() => {
    if (open !== wasOpen.current) window.scrollTo(0, open ? 0 : listTop.current);
    wasOpen.current = open;
    if (open) return undefined;
    const keep = () => {
      listTop.current = window.scrollY;
    };
    window.addEventListener("scroll", keep, { passive: true });
    return () => window.removeEventListener("scroll", keep);
  }, [open]);

  if (!list) {
    if (error) return <Message kind="error">{error}</Message>;
    return open ? <VideoBones /> : <ListBones />;
  }

  const current = open ? list.videos.find((v) => v.id === open) : undefined;
  if (current) {
    return (
      <VideoReview
        key={`${current.id}/${current.copy}`}
        video={current}
        videos={list.videos}
        show={show}
        backTo={sectionUrl(current.section, show)}
        onChange={(change) => update(current.id, change)}
        onReload={load}
      />
    );
  }

  const asked = open?.slice(0, 3) ?? params.get("section");
  const section =
    EXAM_SECTIONS.find((s) => s.id === asked)?.id ??
    // With nothing asked for, the first section that has something to watch.
    EXAM_SECTIONS.find((s) => list.videos.some((v) => v.section === s.id))?.id ??
    "far";
  return (
    <>
      {open ? (
        <>
          <h1 className={video.title}>There is no copy of that video to watch</h1>
          <p className={video.meta}>It may have been renamed, or not be voiced yet.</p>
        </>
      ) : null}
      <SectionList list={list} section={section} show={show} />
    </>
  );
}

function SectionList({
  list,
  section,
  show,
}: {
  list: AdminVideoList;
  section: ExamSectionId;
  show: VideoStatus | null;
}): React.JSX.Element {
  const history = useHistory();
  const own = useMemo(() => list.videos.filter((v) => v.section === section), [list, section]);
  const shown = show ? own.filter((v) => v.status === show) : own;
  const waiting = list.waiting[section] ?? 0;
  const chapters: { name: string; videos: AdminVideo[] }[] = [];
  for (const v of shown) {
    const last = chapters.at(-1);
    if (last?.name === v.chapter) last.videos.push(v);
    else chapters.push({ name: v.chapter, videos: [v] });
  }
  const { code } = examSection(section);

  return (
    <>
      <div className={clsx(styles.tabs, video.sections)} role="tablist" aria-label="Exam section">
        {EXAM_SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={s.id === section}
            aria-label={`${s.name}, ${plural(list.videos.filter((v) => v.section === s.id).length, "video")}`}
            className={clsx(styles.tab, s.id === section && styles.tabCurrent)}
            onClick={() => history.push(sectionUrl(s.id, show))}
          >
            <SectionCode>{s.code}</SectionCode>{" "}
            <span className={video.tabCount}>
              {list.videos.filter((v) => v.section === s.id).length}
            </span>
          </button>
        ))}
      </div>
      <div className={video.statuses}>
        <Tabs
          label="Status"
          options={SHOWN.map(({ value, label }) => ({
            value,
            label: `${label} ${value ? own.filter((v) => v.status === value).length : own.length}`,
          }))}
          value={show}
          onChange={(value) => history.replace(sectionUrl(section, value))}
        />
      </div>

      <div className={video.summary}>
        <span className={styles.count}>
          {shown.length > 0
            ? `${plural(shown.length, "video")}, ${hours(shown.reduce((sum, v) => sum + v.seconds, 0))}`
            : null}
        </span>
        <CopyNotes section={section} videos={own} />
      </div>

      {chapters.map(({ name, videos }) => (
        <section key={name} className={styles.day} aria-label={name}>
          <h2 className={styles.dayTitle}>{name}</h2>
          <ul className={styles.list}>
            {videos.map((v) => (
              <VideoRow key={v.id} video={v} show={show} />
            ))}
          </ul>
        </section>
      ))}
      {shown.length === 0 ? (
        <p className={styles.empty}>
          {own.length > 0 ? "No videos here." : `No ${code} videos are ready to watch yet.`}
        </p>
      ) : null}
      {waiting > 0 && !show ? (
        <p className={styles.footnote}>
          {waiting === 1
            ? `One more ${code} video is not here yet.`
            : `${waiting} more ${code} videos are not here yet.`}{" "}
          A video comes here once every word in it has been voiced.
        </p>
      ) : null}
    </>
  );
}

function VideoRow({
  video: v,
  show,
}: {
  video: AdminVideo;
  show: VideoStatus | null;
}): React.JSX.Element {
  const history = useHistory();
  const to = videoUrl(v.id, show);
  return (
    <li className={video.row}>
      <span className={video.number}>{v.number}</span>
      <a
        className={clsx(styles.entryTitle, video.rowTitle)}
        href={to}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          history.push(to);
        }}
      >
        {v.title}
      </a>
      <span className={video.rowMeta}>
        {v.openNotes > 0 ? <span>{plural(v.openNotes, "note")}</span> : null}
        <Status status={v.status} />
        <span className={video.length}>{videoTime(v.seconds)}</span>
      </span>
    </li>
  );
}

/** Copies a section's open notes as text, with each video's folder and the slide
 *  each note is about, to hand to whoever fixes them. */
function CopyNotes({
  section,
  videos,
}: {
  section: ExamSectionId;
  videos: AdminVideo[];
}): React.JSX.Element | null {
  const [state, setState] = useState<"ready" | "busy" | "copied" | "failed">("ready");
  const count = videos.reduce((sum, v) => sum + v.openNotes, 0);
  if (count === 0) return null;

  const copy = async () => {
    setState("busy");
    const result = await request<VideoNoteList>(`${VIDEOS_API.notes}?section=${section}`);
    if (!result.ok) return setState("failed");
    const parts = videos
      .map((v) => ({ v, notes: result.data.notes.filter((n) => n.videoId === v.id) }))
      .filter(({ notes }) => notes.length > 0)
      .map(async ({ v, notes }) => {
        const slides = await request<VideoSlides>(`${VIDEOS_API.files}${v.id}/${v.copy}.json`);
        /** The slide a note is about, unless it was written about an earlier
         *  copy, whose slides came at other times. */
        const on = (n: VideoNote) => {
          const slide = slides.ok && n.copy === v.copy ? slideAt(slides.data.slides, n.at) : undefined;
          return slide ? ` ${slideId(v, slide)}` : "";
        };
        return `${examSection(section).code} ${v.number} ${v.title} (videos/${v.id})\n${notes
          .map((n) => `- ${videoTime(n.at)}${on(n)}: ${n.body.replace(/\n/g, "\n  ")}`)
          .join("\n")}`;
      });
    try {
      await navigator.clipboard.writeText(`${(await Promise.all(parts)).join("\n\n")}\n`);
      setState("copied");
      window.setTimeout(() => setState("ready"), 2000);
    } catch {
      setState("failed");
    }
  };

  return (
    <button
      type="button"
      className={clsx(styles.textButton, styles.textButtonLink)}
      disabled={state === "busy"}
      onClick={() => void copy()}
    >
      {state === "busy" ? (
        <Spinner />
      ) : state === "copied" ? (
        <Check size={14} aria-hidden />
      ) : (
        <Copy size={14} aria-hidden />
      )}
      {state === "copied"
        ? "Copied"
        : state === "failed"
          ? "Could not copy. Try again"
          : `Copy ${plural(count, "open note")}`}
    </button>
  );
}

function ListBones(): React.JSX.Element {
  return (
    <Skeleton label="Loading the videos">
      <div className={video.sections}>
        <TabBones widths={rowsOf(6).map(() => "3.25rem")} />
      </div>
      <div className={video.statuses}>
        <TabBones widths={["2.5rem", "5rem", "7rem", "5rem"]} />
      </div>
      <div className={video.summary}>
        <span className={styles.count}>
          <Bone width="9rem" />
        </span>
      </div>
      <h2 className={styles.dayTitle}>
        <Bone width="12rem" />
      </h2>
      <div className={styles.list}>
        {rowsOf(9).map((row) => (
          <div key={row} className={video.row}>
            <span className={video.number}>
              <Bone width="1.5rem" />
            </span>
            <span className={clsx(styles.entryTitle, video.rowTitle)}>
              <Bone width={vary(row, "17rem", "13rem", "20rem", "15rem")} />
            </span>
            <span className={video.rowMeta}>
              <Bone width="4rem" />
              <span className={video.length}>
                <Bone width="2rem" />
              </span>
            </span>
          </div>
        ))}
      </div>
    </Skeleton>
  );
}
