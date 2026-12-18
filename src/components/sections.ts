import {
  Calculator,
  ChartColumnIncreasing,
  Gavel,
  LockKeyhole,
  NotebookTabs,
  SearchCheck,
  type LucideIcon,
} from "lucide-react";

// The six exam sections as the site's menus and pickers show them: the
// navbar's Textbook and Practice menus, the practice pages, and the home
// page's section pickers. The practice pages also show each section's lucide
// icon, which matches its 3D bear in the home page's beam diagram: FAR
// writes in a ledger, AUD looks through a magnifying glass, REG holds a
// gavel, BAR points at a rising bar chart, ISC works beside a padlock, and
// TCP holds a calculator.

export type ExamSectionId = "far" | "aud" | "reg" | "bar" | "isc" | "tcp";

export interface ExamSection {
  id: ExamSectionId;
  code: string;
  name: string;
  icon: LucideIcon;
  /** The section's first page in the book. */
  textbook: string;
  /** The section's practice page (plugins/practice-pages.ts). */
  practice: string;
}

const section = (
  id: ExamSectionId,
  name: string,
  icon: LucideIcon,
): ExamSection => ({
  id,
  code: id.toUpperCase(),
  name,
  icon,
  textbook: `/${id}`,
  practice: `/practice/${id}`,
});

export const EXAM_SECTIONS: ExamSection[] = [
  section("far", "Financial Accounting and Reporting", NotebookTabs),
  section("aud", "Auditing and Attestation", SearchCheck),
  section("reg", "Taxation and Regulation", Gavel),
  section("bar", "Business Analysis and Reporting", ChartColumnIncreasing),
  section("isc", "Information Systems and Controls", LockKeyhole),
  section("tcp", "Tax Compliance and Planning", Calculator),
];

export const examSection = (id: string): ExamSection =>
  EXAM_SECTIONS.find((s) => s.id === id) ?? EXAM_SECTIONS[0];
