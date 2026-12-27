import type { VideoStatus } from "@cpabear/core/account/videos";
import type { ExamSectionId } from "@cpabear/core/sections";

// Addresses of the page of slides (/admin/videos/slides, SlidesPage.tsx).

const SLIDES = "/admin/videos/slides";

/** The slides of a section's videos, or of those with one status. Pages count
 *  from 1. */
export const slidesUrl = (section: ExamSectionId, show: VideoStatus | null, page = 1): string =>
  `${SLIDES}?section=${section}${show ? `&show=${show}` : ""}${page > 1 ? `&page=${page}` : ""}`;

/** The same, at one video's, on whichever page that is. */
export const slidesOfUrl = (id: string, show: VideoStatus | null): string =>
  `${SLIDES}?video=${id}${show ? `&show=${show}` : ""}`;
