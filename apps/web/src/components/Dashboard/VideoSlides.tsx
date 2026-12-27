import React, { useEffect, useState } from "react";
import clsx from "clsx";
import { Check, Copy } from "lucide-react";
import {
  slideAt,
  slideId,
  SLIDES_IN_ROW,
  videoTime,
  type AdminVideo,
  type VideoSlide,
  type VideoSlides as Slides,
} from "@cpabear/core/account/videos";
import { request } from "./api";
import { styles } from "./shared";
import { Bone, rowsOf, Skeleton } from "./Skeletons";
import video from "./videos.module.css";

// Every slide of a video in a grid, each as full as it gets, so that all of
// them can be looked over at once (videos/tools/slides.mjs makes them). A
// slide shows itself in the player, stopped, ready for a note about it. The
// time under it plays the video from where the slide starts, and the ID beside
// the time copies itself, to name the slide in a request for a change.

export default function VideoSlides({
  video: v,
  file,
  time,
  onShow,
  onPlay,
}: {
  video: AdminVideo;
  /** Where the video's files are, up to their endings. */
  file: string;
  /** Where the video is now. */
  time: number;
  onShow: (seconds: number) => void;
  onPlay: (seconds: number) => void;
}): React.JSX.Element | null {
  /** null while they load. */
  const [slides, setSlides] = useState<VideoSlide[] | null>(null);
  useEffect(() => {
    let left = false;
    void request<Slides>(`${file}.json`).then((result) => {
      if (!left) setSlides(result.ok ? result.data.slides : []);
    });
    return () => {
      left = true;
    };
  }, [file]);

  // Without them, as for a video whose slides have not arrived, the page is
  // still all there.
  if (slides?.length === 0) return null;
  const rows = Math.ceil((slides?.length ?? 0) / SLIDES_IN_ROW);
  /** The one the video is on. */
  const now = slideAt(slides ?? [], time);
  /** Where a slide is in the picture of them all, in percent. */
  const place = (at: number, of: number) => `${of > 1 ? (at / (of - 1)) * 100 : 0}%`;

  return (
    <section className={video.slides} aria-label="Slides">
      <h2 className={styles.sectionTitle}>Slides</h2>
      {slides === null ? (
        <Skeleton>
          <div className={video.slideGrid}>
            {rowsOf(6).map((i) => (
              <div key={i}>
                <div className={clsx(video.slide, video.playerBone)} />
                <Bone width="2rem" />
              </div>
            ))}
          </div>
        </Skeleton>
      ) : (
        <ol className={clsx(styles.list, video.slideGrid)}>
          {slides.map((slide, i) => (
            <li key={slide.name} aria-current={slide === now || undefined}>
              <button
                type="button"
                className={video.slide}
                aria-label={`Show slide ${i + 1} in the player`}
                title="Show it in the player"
                style={{
                  backgroundImage: `url("${file}.webp")`,
                  backgroundPosition: `${place(i % SLIDES_IN_ROW, SLIDES_IN_ROW)} ${place(Math.floor(i / SLIDES_IN_ROW), rows)}`,
                  backgroundSize: `${SLIDES_IN_ROW * 100}% ${rows * 100}%`,
                }}
                onClick={() => onShow(slide.full)}
              />
              <div className={video.slideFoot}>
                <button
                  type="button"
                  className={clsx(styles.textButton, video.time, "cpab-tap")}
                  aria-label={`Play from ${videoTime(slide.start)}`}
                  title="Play from here"
                  onClick={() => onPlay(slide.start)}
                >
                  {videoTime(slide.start)}
                </button>
                <SlideId id={slideId(v, slide)} />
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function SlideId({ id }: { id: string }): React.JSX.Element {
  const [state, setState] = useState<"ready" | "copied" | "failed">("ready");
  useEffect(() => {
    if (state === "ready") return;
    const timer = window.setTimeout(() => setState("ready"), 1500);
    return () => window.clearTimeout(timer);
  }, [state]);
  const Icon = state === "copied" ? Check : Copy;
  return (
    <button
      type="button"
      className={clsx(styles.textButton, video.slideId, "cpab-tap")}
      aria-label={state === "copied" ? `Copied ${id}` : `Copy the ID ${id}`}
      title="Copy the slide's ID"
      onClick={() => {
        navigator.clipboard.writeText(id).then(
          () => setState("copied"),
          () => setState("failed"),
        );
      }}
    >
      <Icon size={12} aria-hidden />
      {state === "copied" ? "Copied" : state === "failed" ? "Could not copy" : id}
    </button>
  );
}
