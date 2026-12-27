// What the videos' review page (apps/web/src/components/Dashboard/VideosPage.tsx),
// the Worker (apps/web/worker/videos.ts), and the script that uploads the
// videos (videos/tools/review.py) send each other. Keep it free of browser
// and Worker APIs.

import type { ExamSectionId } from "../sections";

export const VIDEOS_API = {
  /** The videos there are to watch. */
  list: "/api/admin/videos",
  /** Marks a video. */
  status: "/api/admin/videos/status",
  /** The notes: one video's, or a section's open ones. */
  notes: "/api/admin/videos/notes",
  /** A video's files, at files/<id>/<copy> and an ending: the video (.mp4), its
   *  captions (.vtt), one picture of all its slides (.webp), and the slides'
   *  times (.json, a VideoSlides). */
  files: "/api/admin/videos/files/",
  // For .github/workflows/video-review.yml, which proves itself with a token
  // from GitHub.
  /** Tells the site every video in the series, and says which copies it has. */
  series: "/api/videos/series",
  /** Uploads one of those files: upload/<id>/<copy>.mp4 and so on. */
  upload: "/api/videos/upload/",
  /** Shows a copy whose files have arrived, in place of the one before. */
  copies: "/api/videos/copies",
} as const;

/** Who the token from GitHub is for. */
export const VIDEOS_AUDIENCE = "cpabear-videos";

/** A note's longest text, in characters. */
export const NOTE_MAX = 4000;

/** review: not watched yet, or its words or pictures changed since. */
export const VIDEO_STATUSES = ["review", "changes", "approved"] as const;
export type VideoStatus = (typeof VIDEO_STATUSES)[number];

/** A video in the series, as its section's list.json gives it. */
export type SeriesVideo = {
  /** Its folder in videos/, such as "isc/3-1-four-tests-four-bugs". */
  id: string;
  section: ExamSectionId;
  /** Its number in the section, such as "3.1". */
  number: string;
  title: string;
  chapter: string;
  /** The chapter's path on the site. */
  page: string;
};

export type SeriesRequest = { videos: SeriesVideo[] };
/** The copy the site has of each video that has one, and whether its slides
 *  are there too. */
export type SeriesResponse = {
  copies: Record<string, { copy: string; content: string; slides: boolean }>;
};

export type CopyRequest = {
  id: string;
  /** A hash of everything the video is made from, which names its files. */
  copy: string;
  /** A hash of its own words, recordings, captions, and pictures. When this
   *  changes, the video goes back to be reviewed; when only the look that
   *  every video shares did, its status stays. */
  content: string;
  seconds: number;
};

export type AdminVideo = SeriesVideo & {
  copy: string;
  seconds: number;
  /** When this copy arrived. */
  copiedAt: number;
  status: VideoStatus;
  statusAt: number | null;
  /** Notes not done yet. */
  openNotes: number;
};

export type AdminVideoList = {
  /** In the series' order. */
  videos: AdminVideo[];
  /** How many videos of each section have no copy yet. */
  waiting: Partial<Record<ExamSectionId, number>>;
};

/** One screen of a video. */
export type VideoSlide = {
  /** Its scene's ID in the video's script, such as "envs", then "envs/2" for
   *  the scene's second slide. The title card's is "title", and the list of
   *  the video's parts is "contents". */
  name: string;
  /** Seconds from the start of the video to the start of the slide. */
  start: number;
  /** When it has everything on it, just before the next one. This is the
   *  moment in its picture. */
  full: number;
};

/** What videos/tools/slides.mjs writes beside the picture of the slides. */
export type VideoSlides = { slides: VideoSlide[] };

/** What to call a slide anywhere else, such as "isc/3.1/envs/2". AGENTS.md says
 *  how to find it from that. */
export const slideId = (
  video: Pick<SeriesVideo, "section" | "number">,
  slide: VideoSlide,
): string => `${video.section}/${video.number}/${slide.name}`;

/** The slide on screen at a moment: the last that has started. */
export const slideAt = (slides: VideoSlide[], seconds: number): VideoSlide | undefined =>
  slides.filter((s) => s.start <= seconds).at(-1);

/** The slides in each row of that picture, which are all of one size. */
export const SLIDES_IN_ROW = 3;

export type VideoStatusRequest = {
  id: string;
  /** The copy the admin watched. */
  copy: string;
  status: VideoStatus;
};

export type VideoNote = {
  id: number;
  videoId: string;
  /** The copy it was written about. */
  copy: string;
  /** Seconds from the start. */
  at: number;
  body: string;
  createdAt: number;
  doneAt: number | null;
};

export type VideoNoteList = { notes: VideoNote[] };
export type NewNoteRequest = { videoId: string; copy: string; at: number; body: string };
export type NoteDoneRequest = { id: number; done: boolean };

/** A time in a video: "3:05", or "1:02:09". */
export function videoTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const two = (n: number) => String(n).padStart(2, "0");
  return s >= 3600
    ? `${Math.floor(s / 3600)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`
    : `${Math.floor(s / 60)}:${two(s % 60)}`;
}
