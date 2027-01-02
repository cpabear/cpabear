import type { Picture } from "./PictureChoice";
import type { PracticeView } from "./settings";
import { BookThumbnail, ExamThumbnail } from "./thumbnails";

/** The two views to pick from, on the practice pages and in the exam view's
 *  settings. */
export const VIEWS: Picture<PracticeView>[] = [
  {
    id: "exam",
    name: "Exam view",
    about: "Laid out like the CPA exam, with its tools",
    Thumbnail: ExamThumbnail,
  },
  {
    id: "book",
    name: "Study view",
    about: "Every question on one page to scroll",
    Thumbnail: BookThumbnail,
  },
];
