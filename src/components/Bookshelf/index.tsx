import React from "react";
import clsx from "clsx";
import Head from "@docusaurus/Head";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import { useBaseUrlUtils } from "@docusaurus/useBaseUrl";
import { plural } from "@site/src/components/ChapterPicker/picks";
import { useHomeContent } from "@site/src/components/Home/shared";
import { EXAM_SECTIONS } from "@site/src/components/sections";
import CoverPattern from "./CoverPattern";
import styles from "./styles.module.css";

// /textbook, the way into all six sections of the book: a shelf of six books,
// one for each, in one binding with the section's bear on the cover, over a
// pattern that is filled for a core section and outlined for a discipline. A
// book opens a little under the mouse, or while it has the keyboard's focus or
// a finger on it.

// The typeface of the codes on the covers, which only this page uses: its
// widest cut at one weight, with the codes' letters alone.
const LETTERS = [...new Set(EXAM_SECTIONS.flatMap(({ code }) => [...code]))].sort().join("");
const COVER_FONT = `https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,600&display=swap&text=${LETTERS}`;

const SHELVES = [
  {
    label: "Core sections",
    note: "Everyone takes all three.",
    exams: EXAM_SECTIONS.slice(0, 3),
    outlined: false,
  },
  { label: "Disciplines", note: "You choose one.", exams: EXAM_SECTIONS.slice(3), outlined: true },
];

export default function Bookshelf({
  title,
  tabTitle,
  lead,
  description,
}: {
  title: string;
  /** The title in the browser's tab and in search results. */
  tabTitle: string;
  lead: string;
  description: string;
}): React.JSX.Element {
  const { counts } = useHomeContent();
  const { withBaseUrl } = useBaseUrlUtils();
  return (
    <Layout title={tabTitle} description={description}>
      <Head>
        <link rel="stylesheet" href={COVER_FONT} />
      </Head>
      <main className={styles.page}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.lead}>{lead}</p>
        <div className={styles.shelves}>
          {SHELVES.map(({ label, note, exams, outlined }) => (
            <section key={label} className={styles.shelf} aria-label={label}>
              <h2 className={styles.label}>
                {label} <span>{note}</span>
              </h2>
              <ul className={styles.books}>
                {exams.map(({ id, code, name, textbook }) => (
                  <li key={id}>
                    <Link to={textbook} className={styles.link}>
                      <span className={styles.book}>
                        {/* From the back cover up; the cover and the first two
                            leaves turn on the spine. */}
                        <span className={styles.pages} />
                        <span className={styles.leaf} />
                        <span className={styles.leaf} />
                        <span className={styles.cover}>
                          <span className={styles.front}>
                            <CoverPattern
                              book={id}
                              outlined={outlined}
                              className={clsx(styles.pattern, outlined && styles.outlined)}
                            />
                            <span className={styles.code}>{code}</span>
                            <span className={styles.name}>{name}</span>
                            <img
                              className={styles.bear}
                              src={withBaseUrl(`/img/home/sections/bear-${id}.webp`)}
                              alt=""
                              width={112}
                              height={112}
                            />
                          </span>
                          <span className={styles.inside} />
                        </span>
                      </span>
                      {/* On phones, a cover is too small for the name. */}
                      <span className={styles.caption}>{name}</span>
                      <span className={styles.detail}>{plural(counts.chapters[id], "chapter")}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
    </Layout>
  );
}
