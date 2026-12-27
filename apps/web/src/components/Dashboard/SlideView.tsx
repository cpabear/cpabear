import React, { useEffect, useRef, useState, type ReactNode } from "react";
import clsx from "clsx";
import { Dialog } from "@base-ui/react/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { withCodes } from "@site/src/components/SectionCode";
import type { AdminVideo, VideoSlide } from "@cpabear/core/account/videos";
import { styles } from "./shared";
import { filesOf, pictureOf } from "./slides";
import video from "./videos.module.css";

// One slide of SlidesPage.tsx, as large as the window allows. The left and
// right arrow keys go to the slides before and after it on the page.

export type SlideOnPage = {
  video: AdminVideo;
  slide: VideoSlide;
  /** Its place among its video's slides, from 0, and how many those are. */
  at: number;
  count: number;
};

export default function SlideView({
  slides,
  at,
  open,
  onOpenChange,
  onGo,
  foot,
}: {
  /** Every slide on the page. */
  slides: SlideOnPage[];
  /** The one to show. */
  at: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onGo: (at: number) => void;
  foot: ReactNode;
}): React.JSX.Element {
  const popup = useRef<HTMLDivElement>(null);
  const { video: v, slide, at: place, count } = slides[at];
  const step = (by: number) => {
    if (slides[at + by]) onGo(at + by);
  };
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className={styles.backdrop} />
        <Dialog.Popup
          ref={popup}
          className={clsx(styles.dialog, video.view)}
          initialFocus={popup}
          onKeyDown={(event) => {
            if (event.ctrlKey || event.metaKey || event.altKey) return;
            if (event.key === "ArrowLeft") step(-1);
            if (event.key === "ArrowRight") step(1);
          }}
        >
          <div className={video.viewHead}>
            <Dialog.Title className={video.viewTitle}>
              <span className={video.titleNumber}>{v.number}</span> {withCodes(v.title)}
            </Dialog.Title>
            <Dialog.Close className={styles.iconButton} aria-label="Close" title="Close">
              <X size={18} aria-hidden />
            </Dialog.Close>
          </div>
          <Picture file={filesOf(v)} slide={slide} style={pictureOf(filesOf(v), place, count)} />
          <div className={video.viewFoot}>
            {foot}
            <span className={video.viewSteps}>
              <button
                type="button"
                className={styles.iconButton}
                aria-label="Previous slide"
                title="Previous slide"
                disabled={!slides[at - 1]}
                onClick={() => step(-1)}
              >
                <ChevronLeft size={18} aria-hidden />
              </button>
              <button
                type="button"
                className={styles.iconButton}
                aria-label="Next slide"
                title="Next slide"
                disabled={!slides[at + 1]}
                onClick={() => step(1)}
              >
                <ChevronRight size={18} aria-hidden />
              </button>
            </span>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** The slide's picture, and over it, once it has loaded, the same frame of the
 *  video itself, which is sharp at this size. */
function Picture({
  file,
  slide,
  style,
}: {
  file: string;
  slide: VideoSlide;
  style: React.CSSProperties;
}): React.JSX.Element {
  const player = useRef<HTMLVideoElement>(null);
  /** Where in the video the frame it shows is. */
  const [frame, setFrame] = useState<number | null>(null);
  const { full } = slide;
  useEffect(() => {
    if (player.current) player.current.currentTime = full;
  }, [file, full]);
  return (
    <div className={video.viewPicture} style={style} role="img" aria-label={`Slide ${slide.name}`}>
      <video
        key={file}
        ref={player}
        src={`${file}.mp4#t=${full}`}
        muted
        playsInline
        preload="auto"
        tabIndex={-1}
        aria-hidden
        data-shown={frame !== null && Math.abs(frame - full) < 0.05 ? "" : undefined}
        onSeeked={(event) => setFrame(event.currentTarget.currentTime)}
      />
    </div>
  );
}
