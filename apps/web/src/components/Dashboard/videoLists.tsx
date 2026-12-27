import React, { useCallback, useEffect, useState } from "react";
import clsx from "clsx";
import { useHistory } from "@docusaurus/router";
import SectionCode from "@site/src/components/SectionCode";
import {
  VIDEOS_API,
  type AdminVideo,
  type AdminVideoList,
  type VideoStatus,
} from "@cpabear/core/account/videos";
import { EXAM_SECTIONS, type ExamSectionId } from "@cpabear/core/sections";
import { request } from "./api";
import { plural, styles, Tabs } from "./shared";
import { rowsOf, TabBones } from "./Skeletons";
import { STATUS_NAMES } from "./VideoReview";
import video from "./videos.module.css";

// What the list of videos (VideosPage.tsx) and the page of their slides
// (SlidesPage.tsx) share: the videos themselves, and the tabs that narrow them
// to an exam section and a status.

const SHOWN: { value: VideoStatus | null; label: string }[] = [
  { value: null, label: "All" },
  { value: "review", label: STATUS_NAMES.review },
  { value: "changes", label: STATUS_NAMES.changes },
  { value: "approved", label: STATUS_NAMES.approved },
];

/** The status an address narrows the videos to. */
export const shownIn = (params: URLSearchParams): VideoStatus | null =>
  SHOWN.find((s) => s.value === params.get("show"))?.value ?? null;

/** The section an address asks for, or else the first that has something to
 *  watch. */
export function sectionIn(asked: string | null | undefined, videos: AdminVideo[]): ExamSectionId {
  return (
    EXAM_SECTIONS.find((s) => s.id === asked)?.id ??
    EXAM_SECTIONS.find((s) => videos.some((v) => v.section === s.id))?.id ??
    "far"
  );
}

export const sectionUrl = (section: ExamSectionId, show: VideoStatus | null): string =>
  `/admin/videos?section=${section}${show ? `&show=${show}` : ""}`;

/** Every video there is to watch. */
export function useVideoList(): {
  list: AdminVideoList | null;
  error: string | null;
  load: () => Promise<void>;
  update: (id: string, change: Partial<AdminVideo>) => void;
} {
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

  return { list, error, load, update };
}

/** The exam sections, then the statuses, each with how many videos it has. */
export function VideoTabs({
  videos,
  section,
  show,
  url,
}: {
  /** The whole series. */
  videos: AdminVideo[];
  section: ExamSectionId;
  show: VideoStatus | null;
  /** Where a tab leads. */
  url: (section: ExamSectionId, show: VideoStatus | null) => string;
}): React.JSX.Element {
  const history = useHistory();
  const of = (id: ExamSectionId) => videos.filter((v) => v.section === id);
  const own = of(section);
  return (
    <>
      <div className={clsx(styles.tabs, video.sections)} role="tablist" aria-label="Exam section">
        {EXAM_SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={s.id === section}
            aria-label={`${s.name}, ${plural(of(s.id).length, "video")}`}
            className={clsx(styles.tab, s.id === section && styles.tabCurrent)}
            onClick={() => history.push(url(s.id, show))}
          >
            <SectionCode>{s.code}</SectionCode>{" "}
            <span className={video.tabCount}>{of(s.id).length}</span>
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
          onChange={(value) => history.replace(url(section, value))}
        />
      </div>
    </>
  );
}

export function VideoTabBones(): React.JSX.Element {
  return (
    <>
      <div className={video.sections}>
        <TabBones widths={rowsOf(6).map(() => "3.25rem")} />
      </div>
      <div className={video.statuses}>
        <TabBones widths={["2.5rem", "5rem", "7rem", "5rem"]} />
      </div>
    </>
  );
}
