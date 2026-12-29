// The six exam sections as the site's pages and pickers show them: the
// textbook, practice, and flashcards pages, and the home page's section
// pickers.

export type ExamSectionId = "far" | "aud" | "reg" | "bar" | "isc" | "tcp";

export interface ExamSection {
  id: ExamSectionId;
  code: string;
  name: string;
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
): ExamSection => ({
  id,
  code: id.toUpperCase(),
  name,
  textbook: `/textbook/${id}`,
  practice: `/practice/${id}`,
  flashcards: `/flashcards/${id}`,
});

export const EXAM_SECTIONS: ExamSection[] = [
  section("far", "Financial Accounting and Reporting"),
  section("aud", "Auditing and Attestation"),
  section("reg", "Taxation and Regulation"),
  section("bar", "Business Analysis and Reporting"),
  section("isc", "Information Systems and Controls"),
  section("tcp", "Tax Compliance and Planning"),
];

/** The address of a chapter's practice set, from the chapter's own:
 *  /practice/far/assets/inventory for /textbook/far/assets/inventory. */
export const setUrl = (chapter: string): string => chapter.replace(/^\/textbook(?=\/)/, "/practice");

/** The address of the chapter that a practice set practices. */
export const chapterUrl = (set: string): string => set.replace(/^\/practice(?=\/)/, "/textbook");

export const examSection = (id: string): ExamSection =>
  EXAM_SECTIONS.find((s) => s.id === id) ?? EXAM_SECTIONS[0];
