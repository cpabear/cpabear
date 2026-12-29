import React from "react";
import Footer from "@theme-original/DocItem/Footer";
import Link from "@docusaurus/Link";
import { useDoc } from "@docusaurus/plugin-content-docs/client";
import { Layers, PencilLine } from "lucide-react";
import { STUDY_PATH } from "@cpabear/core/flashcards/address";
import { setUrl } from "@cpabear/core/sections";
import SectionCode from "@site/src/components/SectionCode";
import { placeOf } from "@site/src/components/seo";
import styles from "./styles.module.css";

// Swizzled (wrapped). A chapter ends with links to its practice questions and
// its flashcards, above the date it was last updated, and a section's first
// page with links to the section's. They also let search engines find the
// practice sets, which no other page links to.
export default function DocItemFooter(): React.JSX.Element {
  const { metadata, frontMatter } = useDoc();
  const { permalink } = metadata;
  const { exam, practice } = placeOf(permalink);
  const index = permalink === exam.textbook;
  const { uid } = frontMatter as { uid?: string };
  return (
    <>
      {practice ? null : (
        <nav className={styles.next} aria-label={`Study ${index ? exam.code : "this chapter"}`}>
          <Link to={index ? exam.practice : setUrl(permalink)}>
            <PencilLine size={16} aria-hidden />
            {index ? (
              <span>
                <SectionCode>{exam.code}</SectionCode> practice questions
              </span>
            ) : (
              "Practice questions for this chapter"
            )}
          </Link>
          <Link to={index ? exam.flashcards : `${STUDY_PATH}?deck=${uid}`}>
            <Layers size={16} aria-hidden />
            {index ? (
              <span>
                <SectionCode>{exam.code}</SectionCode> flashcards
              </span>
            ) : (
              "Flashcards for this chapter"
            )}
          </Link>
        </nav>
      )}
      <Footer />
    </>
  );
}
