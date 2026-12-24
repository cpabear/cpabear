import useIsBrowser from "@docusaurus/useIsBrowser";
import { useLocation } from "@docusaurus/router";
import { BookOpen, Layers, PencilLine, type LucideIcon } from "lucide-react";
import { EXAM_SECTIONS } from "@site/src/components/sections";

// The three ways to study an exam section, each a menu in the navbar and a
// link in the phone drawer. Each is named after the field of ExamSection
// that holds its address.

export type SectionKind = "textbook" | "practice" | "flashcards";

export const SECTION_KINDS: { id: SectionKind; label: string; icon: LucideIcon }[] = [
  { id: "textbook", label: "Textbook", icon: BookOpen },
  { id: "practice", label: "Practice", icon: PencilLine },
  { id: "flashcards", label: "Flashcards", icon: Layers },
];

/** Which section the reader is in, and which way they are studying it. A
 *  section's practice sets (/practice/far/assets/inventory) count as its
 *  practice. The flashcards pages show the section in their address, which a
 *  study session, whose cards can come from several, does not have. */
export function useCurrentSection(): { section?: string; kind?: SectionKind } {
  const isBrowser = useIsBrowser();
  const { pathname, search } = useLocation();
  const path = pathname.replace(/\/+$/, "");
  if (path === "/flashcards" || path.startsWith("/flashcards/")) {
    // The static page has no query, so the first render cannot read it.
    const section = isBrowser ? new URLSearchParams(search).get("section") : null;
    return { section: section ?? undefined, kind: "flashcards" };
  }
  // The pages that lead to all six sections, and a practice session.
  if (path === "/textbook") return { kind: "textbook" };
  if (path === "/practice" || path === "/practice/session") return { kind: "practice" };
  const within = (home: string) => path === home || path.startsWith(`${home}/`);
  for (const { id, textbook, practice } of EXAM_SECTIONS) {
    if (within(practice)) return { section: id, kind: "practice" };
    if (within(textbook)) return { section: id, kind: "textbook" };
  }
  return {};
}
