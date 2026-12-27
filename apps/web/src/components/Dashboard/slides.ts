import { useEffect, useState } from "react";
import {
  SLIDES_IN_ROW,
  VIDEOS_API,
  type AdminVideo,
  type VideoSlide,
  type VideoSlides,
} from "@cpabear/core/account/videos";
import { request } from "./api";

// A video's slides: their times, and the one picture that holds them all
// (videos/tools/slides.mjs makes both).

/** Where a video's files are, up to their endings. A new copy has another
 *  address. */
export const filesOf = (video: AdminVideo): string =>
  `${VIDEOS_API.files}${video.id}/${video.copy}`;

/** Those loaded since the site was opened, so that a page the reader comes
 *  back to is as tall as they left it. */
const loaded = new Map<string, VideoSlide[]>();

async function load(file: string): Promise<VideoSlide[]> {
  const result = await request<VideoSlides>(`${file}.json`);
  // Without them, as for a video whose slides have not arrived, a page is
  // still all there.
  if (!result.ok) return [];
  loaded.set(file, result.data.slides);
  return result.data.slides;
}

const known = (files: string[]) =>
  Object.fromEntries(files.flatMap((f) => (loaded.has(f) ? [[f, loaded.get(f) as VideoSlide[]]] : [])));

/** The slides of one or more videos, by their files. One is missing while it
 *  loads, and empty when it could not be loaded. */
export function useSlides(files: string[]): Record<string, VideoSlide[]> {
  const [slides, setSlides] = useState<Record<string, VideoSlide[]>>(() => known(files));
  const all = files.join(" ");
  useEffect(() => {
    let left = false;
    const wanted = all ? all.split(" ") : [];
    setSlides(known(wanted));
    for (const file of wanted) {
      if (loaded.has(file)) continue;
      void load(file).then((its) => {
        if (!left) setSlides((prev) => ({ ...prev, [file]: its }));
      });
    }
    return () => {
      left = true;
    };
  }, [all]);
  return slides;
}

/** Shows the slide at a place in a video's list, out of the picture of them
 *  all, in an element of the slides' shape. */
export function pictureOf(file: string, at: number, count: number): React.CSSProperties {
  const rows = Math.ceil(count / SLIDES_IN_ROW);
  const percent = (n: number, of: number) => `${of > 1 ? (n / (of - 1)) * 100 : 0}%`;
  return {
    backgroundImage: `url("${file}.webp")`,
    backgroundPosition: `${percent(at % SLIDES_IN_ROW, SLIDES_IN_ROW)} ${percent(Math.floor(at / SLIDES_IN_ROW), rows)}`,
    backgroundSize: `${SLIDES_IN_ROW * 100}% ${rows * 100}%`,
  };
}
