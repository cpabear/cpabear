import type { Plugin } from "@docusaurus/types";
import { EXAM_SECTIONS } from "@cpabear/core/sections";

// A page for each exam section, /far to /tcp, which leads to its textbook, its
// practice questions, and its flashcards (src/components/SectionHome). What
// each holds is counted in plugins/home-content.ts.

export default function sectionPages(): Plugin {
  return {
    name: "section-pages",

    contentLoaded({ actions }) {
      for (const { id, home } of EXAM_SECTIONS) {
        actions.addRoute({
          path: home,
          component: "@site/src/components/SectionHome/index.tsx",
          exact: true,
          props: { sectionId: id },
        });
      }
    },
  };
}
