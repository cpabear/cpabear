import React, { useEffect, useState } from "react";
import clsx from "clsx";
import {
  SLIDES_IN_ROW,
  videoTime,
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
// time under it plays the video from where the slide starts.

export default function VideoSlides({
  file,
  time,
  onShow,
  onPlay,
}: {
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
  /** The one the video is on: the last that has started. */
  const now = (slides?.filter((s) => s.start <= time).length ?? 0) - 1;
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
          {slides.map(({ start, full }, i) => (
            <li key={start} aria-current={i === now || undefined}>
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
                onClick={() => onShow(full)}
              />
              <button
                type="button"
                className={clsx(styles.textButton, video.time, video.slideTime, "cpab-tap")}
                aria-label={`Play from ${videoTime(start)}`}
                title="Play from here"
                onClick={() => onPlay(start)}
              >
                {videoTime(start)}
              </button>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
