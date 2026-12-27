import React, { useEffect, useLayoutEffect, useRef } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { useHistory, useLocation } from "@docusaurus/router";
import { ChevronLeft, ChevronRight, CirclePlay } from "lucide-react";
import { withCodes } from "@site/src/components/SectionCode";
import {
  slideId,
  videoTime,
  type AdminVideo,
  type VideoSlide,
  type VideoStatus,
} from "@cpabear/core/account/videos";
import { EXAM_SECTIONS } from "@cpabear/core/sections";
import Shell from "./Shell";
import { Message, plural, styles, useDialog } from "./shared";
import { Bone, rowsOf, Skeleton } from "./Skeletons";
import { slidesUrl } from "./slideAddress";
import SlideId from "./SlideId";
import { filesOf, pictureOf, useSlides } from "./slides";
import SlideView, { type SlideOnPage } from "./SlideView";
import { sectionIn, sectionUrl, shownIn, useVideoList, VideoTabBones, VideoTabs } from "./videoLists";
import { Status, videoUrl } from "./VideoReview";
import video from "./videos.module.css";

// /admin/videos/slides: the slides of a section's videos, as wide as the
// window, a few videos to a page. A slide opens in a larger view
// (SlideView.tsx), its ID copies itself, and a link plays the video from it.
// The address says what is on screen: ?section=isc&page=2, with &show=review
// for the videos with one status, or ?video=isc/3-1-... for the page that has
// that video, at its slides.

const VIDEOS_ON_PAGE = 5;

export default function SlidesPage(): React.JSX.Element {
  const { search } = useLocation();
  // The page as it is built knows no address, and the first render has to
  // match it.
  const params = new URLSearchParams(useIsBrowser() ? search : "");
  const asked = params.get("video")?.slice(0, 3) ?? params.get("section");
  const section = EXAM_SECTIONS.find((s) => s.id === asked)?.id;
  return (
    <Shell
      page="videos"
      title="Slides"
      lead="Every slide of the videos, each as full as it gets. Select one for a larger view."
      description="The slides of the video series, for the book's admins to review."
      back={{ to: section ? sectionUrl(section, shownIn(params)) : "/admin/videos", label: "Videos" }}
      skeleton={<SlidesBones />}
    >
      <Slides />
    </Shell>
  );
}

function Slides(): React.JSX.Element {
  const { search } = useLocation();
  const { list, error } = useVideoList();
  if (!list) return error ? <Message kind="error">{error}</Message> : <SlidesBones />;

  const params = new URLSearchParams(search);
  const show = shownIn(params);
  const opened = list.videos.find((v) => v.id === params.get("video"));
  const section = opened?.section ?? sectionIn(params.get("section"), list.videos);
  const shown = list.videos.filter((v) => v.section === section && (!show || v.status === show));
  const pages = Math.max(1, Math.ceil(shown.length / VIDEOS_ON_PAGE));
  const place = opened ? shown.indexOf(opened) : -1;
  const page =
    place >= 0
      ? Math.floor(place / VIDEOS_ON_PAGE) + 1
      : Math.min(pages, Math.max(1, Math.floor(Number(params.get("page"))) || 1));

  return (
    <>
      <VideoTabs videos={list.videos} section={section} show={show} url={slidesUrl} />
      {/* A page of its own for each address, which starts afresh. */}
      <Page
        key={search}
        videos={shown.slice((page - 1) * VIDEOS_ON_PAGE, page * VIDEOS_ON_PAGE)}
        opened={place >= 0 ? opened : undefined}
        show={show}
        count={plural(shown.length, "video")}
        pager={(label) => (
          <Pages page={page} pages={pages} label={label} url={(n) => slidesUrl(section, show, n)} />
        )}
      />
    </>
  );
}

/** How far down each page the admin was, by its address, for coming back to it
 *  from a video. */
const places = new Map<string, number>();

function Page({
  videos,
  opened,
  show,
  count,
  pager,
}: {
  videos: AdminVideo[];
  /** The one the address asks for. */
  opened: AdminVideo | undefined;
  show: VideoStatus | null;
  count: string;
  pager: (label: string) => React.JSX.Element | null;
}): React.JSX.Element {
  const { search } = useLocation();
  const { action } = useHistory();
  const slides = useSlides(videos.map(filesOf));
  const ready = videos.every((v) => slides[filesOf(v)]);
  const view = useDialog<number>();
  const target = useRef<HTMLElement>(null);

  // Each page starts at its top, or at the video asked for, which has its place
  // once the slides above it are there. Going back to a page returns to the
  // same place on it.
  const settled = useRef(false);
  useLayoutEffect(() => {
    if (!settled.current && action === "PUSH" && !opened) window.scrollTo(0, 0);
    if (!ready || settled.current) return;
    settled.current = true;
    const before = action === "POP" ? places.get(search) : undefined;
    if (before !== undefined) window.scrollTo(0, before);
    else target.current?.scrollIntoView();
  }, [ready]);
  useEffect(() => {
    if (!ready) return undefined;
    const keep = () => places.set(search, window.scrollY);
    window.addEventListener("scroll", keep, { passive: true });
    return () => window.removeEventListener("scroll", keep);
  }, [ready, search]);

  const all: SlideOnPage[] = videos.flatMap((v) =>
    (slides[filesOf(v)] ?? []).map((slide, at, own) => ({ video: v, slide, at, count: own.length })),
  );

  return (
    <>
      <div className={video.summary}>
        <span className={styles.count}>{videos.length > 0 ? count : null}</span>
        {pager("Pages, at the top")}
      </div>
      {videos.map((v) => {
        const own = slides[filesOf(v)];
        return (
          <section
            key={v.id}
            ref={v === opened ? target : undefined}
            className={video.slideGroup}
            aria-label={`${v.number} ${v.title}`}
          >
            <div className={video.slideGroupHead}>
              <h2 className={video.slideGroupTitle}>
                <span className={video.titleNumber}>{v.number}</span> {withCodes(v.title)}
              </h2>
              <span className={video.rowMeta}>
                {v.openNotes > 0 ? <span>{plural(v.openNotes, "note")}</span> : null}
                <Status status={v.status} />
                <span className={video.time}>{videoTime(v.seconds)}</span>
              </span>
            </div>
            {own === undefined ? (
              <Skeleton>
                <GridBones />
              </Skeleton>
            ) : own.length === 0 ? (
              <p className={styles.count}>Its slides could not be loaded. Reload the page to try again.</p>
            ) : (
              <ol className={clsx(styles.list, video.slideGrid, video.slideGridWide)}>
                {own.map((slide, i) => (
                  <li key={slide.name}>
                    <button
                      type="button"
                      className={video.slide}
                      aria-label={`Show slide ${i + 1} of ${v.number} larger`}
                      title="See it larger"
                      style={pictureOf(filesOf(v), i, own.length)}
                      onClick={() => view.show(all.findIndex((s) => s.slide === slide))}
                    />
                    <SlideFoot video={v} slide={slide} show={show} />
                  </li>
                ))}
              </ol>
            )}
          </section>
        );
      })}
      {videos.length === 0 ? <p className={styles.empty}>No videos here.</p> : null}
      <div className={video.pagesFoot}>{pager("Pages, at the bottom")}</div>
      {view.item !== null && all[view.item] ? (
        <SlideView
          slides={all}
          at={view.item}
          open={view.open}
          onOpenChange={view.setOpen}
          onGo={view.show}
          foot={<SlideFoot video={all[view.item].video} slide={all[view.item].slide} show={show} />}
        />
      ) : null}
    </>
  );
}

/** Under a slide: when it starts, its ID, and a link that plays the video from
 *  there. */
function SlideFoot({
  video: v,
  slide,
  show,
}: {
  video: AdminVideo;
  slide: VideoSlide;
  show: VideoStatus | null;
}): React.JSX.Element {
  const start = videoTime(slide.start);
  return (
    <div className={video.wideFoot}>
      <span className={clsx(styles.count, video.time)}>{start}</span>
      <SlideId id={slideId(v, slide)} />
      <Link
        to={videoUrl(v.id, show, slide.start)}
        className={clsx(styles.textButton, styles.textButtonLink, "cpab-tap")}
        aria-label={`Watch ${v.number} from ${start}`}
        title={`Watch the video from ${start}`}
      >
        <CirclePlay size={14} aria-hidden />
        Watch
      </Link>
    </div>
  );
}

/** The pages to give links to: the first, the last, and those around this one,
 *  always as many, so that the links stay where they are. A 0 is a gap. */
function pageLinks(page: number, pages: number): number[] {
  if (pages <= 7) return rowsOf(pages).map((n) => n + 1);
  const from = Math.min(Math.max(page - 1, 3), pages - 4);
  if (page <= 4) return [1, 2, 3, 4, 5, 0, pages];
  if (page >= pages - 3) return [1, 0, ...rowsOf(5).map((n) => pages - 4 + n)];
  return [1, 0, from, from + 1, from + 2, 0, pages];
}

function Pages({
  page,
  pages,
  label,
  url,
}: {
  /** From 1. */
  page: number;
  pages: number;
  label: string;
  url: (page: number) => string;
}): React.JSX.Element | null {
  if (pages <= 1) return null;
  const step = (to: number, children: React.ReactNode) =>
    to >= 1 && to <= pages ? (
      <Link to={url(to)} className={clsx(styles.textButton, "cpab-tap")}>
        {children}
      </Link>
    ) : (
      <span className={clsx(styles.textButton, video.pageOff)} aria-hidden>
        {children}
      </span>
    );
  return (
    <nav className={video.pages} aria-label={label}>
      {step(
        page - 1,
        <>
          <ChevronLeft size={15} aria-hidden />
          Previous
        </>,
      )}
      <span className={video.pageOf}>
        Page {page} of {pages}
      </span>
      <ol className={clsx(styles.list, video.pageLinks)}>
        {pageLinks(page, pages).map((n, i) => (
          <li key={n || `gap ${i}`}>
            {n ? (
              <Link
                to={url(n)}
                className={clsx(styles.textButton, video.page)}
                aria-label={`Page ${n}`}
                aria-current={n === page ? "page" : undefined}
              >
                {n}
              </Link>
            ) : (
              <span className={video.page} aria-hidden>
                ...
              </span>
            )}
          </li>
        ))}
      </ol>
      {step(
        page + 1,
        <>
          Next
          <ChevronRight size={15} aria-hidden />
        </>,
      )}
    </nav>
  );
}

function GridBones(): React.JSX.Element {
  return (
    <div className={clsx(video.slideGrid, video.slideGridWide)}>
      {rowsOf(12).map((i) => (
        <div key={i}>
          <div className={clsx(video.slide, video.playerBone)} />
          <div className={video.wideFoot}>
            <Bone width="8rem" />
          </div>
        </div>
      ))}
    </div>
  );
}

function SlidesBones(): React.JSX.Element {
  return (
    <Skeleton label="Loading the slides">
      <VideoTabBones />
      <div className={video.summary}>
        <span className={styles.count}>
          <Bone width="4rem" />
        </span>
      </div>
      <div className={video.slideGroupHead}>
        <span className={video.slideGroupTitle}>
          <Bone width="17rem" />
        </span>
      </div>
      <GridBones />
    </Skeleton>
  );
}
