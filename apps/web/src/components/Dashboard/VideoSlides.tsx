import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { LayoutGrid } from "lucide-react";
import {
  slideAt,
  slideId,
  videoTime,
  type AdminVideo,
  type VideoStatus,
} from "@cpabear/core/account/videos";
import CopyId from "./CopyId";
import { styles } from "./shared";
import { Bone, rowsOf, Skeleton } from "./Skeletons";
import { slidesOfUrl } from "./slideAddress";
import { pictureOf, useSlides } from "./slides";
import video from "./videos.module.css";

// Every slide of a video in a grid under its player, each as full as it gets,
// so that all of them can be looked over at once. A slide shows itself in the
// player, stopped, ready for a note about it. The time under it plays the
// video from where the slide starts, and the ID beside the time copies itself.
// SlidesPage.tsx has them larger, with those of the videos around this one.

export default function VideoSlides({
  video: v,
  file,
  show,
  time,
  onShow,
  onPlay,
}: {
  video: AdminVideo;
  /** Where the video's files are, up to their endings. */
  file: string;
  show: VideoStatus | null;
  /** Where the video is now. */
  time: number;
  onShow: (seconds: number) => void;
  onPlay: (seconds: number) => void;
}): React.JSX.Element | null {
  const slides = useSlides([file])[file];
  if (slides?.length === 0) return null;
  /** The one the video is on. */
  const now = slideAt(slides ?? [], time);

  return (
    <section className={video.slides} aria-label="Slides">
      <div className={video.slidesHead}>
        <h2 className={styles.sectionTitle}>Slides</h2>
        <Link
          to={slidesOfUrl(v.id, show)}
          className={clsx(styles.textButton, styles.textButtonLink, "cpab-tap")}
        >
          <LayoutGrid size={14} aria-hidden />
          See them larger
        </Link>
      </div>
      {slides === undefined ? (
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
                style={pictureOf(file, i, slides.length)}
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
                <CopyId id={slideId(v, slide)} of="slide" />
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
