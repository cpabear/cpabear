// The six exam sections as the site's pages and pickers show them: each
// section's own page, the textbook, practice, and flashcards pages, and the
// home page's section pickers.

export type ExamSectionId = "far" | "aud" | "reg" | "bar" | "isc" | "tcp";

export interface ExamSection {
  id: ExamSectionId;
  code: string;
  name: string;
  /** One of the three disciplines, of which a candidate picks one, rather than
   *  a core section. */
  discipline: boolean;
  /** The section's own page, which leads to the next three
   *  (apps/web/plugins/section-pages.ts). */
  home: string;
  /** The section's first page in the book. */
  textbook: string;
  /** The section's practice page (apps/web/plugins/practice-pages.ts). */
  practice: string;
  /** The section's flashcards page (apps/web/plugins/flashcards.ts). */
  flashcards: string;
}

const section = (
  id: ExamSectionId,
  name: string,
  discipline = false,
): ExamSection => ({
  id,
  code: id.toUpperCase(),
  name,
  discipline,
  home: `/${id}`,
  textbook: `/textbooks/${id}`,
  practice: `/practice/${id}`,
  flashcards: `/flashcards/${id}`,
});

export const EXAM_SECTIONS: ExamSection[] = [
  section("far", "Financial Accounting and Reporting"),
  section("aud", "Auditing and Attestation"),
  section("reg", "Taxation and Regulation"),
  section("bar", "Business Analysis and Reporting", true),
  section("isc", "Information Systems and Controls", true),
  section("tcp", "Tax Compliance and Planning", true),
];

/** The address of a chapter's practice set, from the chapter's own:
 *  /practice/far/assets/inventory for /textbooks/far/assets/inventory. */
export const setUrl = (chapter: string): string => chapter.replace(/^\/textbooks(?=\/)/, "/practice");

/** The address of the chapter that a practice set practices. */
export const chapterUrl = (set: string): string => set.replace(/^\/practice(?=\/)/, "/textbooks");

export const examSection = (id: string): ExamSection =>
  EXAM_SECTIONS.find((s) => s.id === id) ?? EXAM_SECTIONS[0];
