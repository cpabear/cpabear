import React, { useCallback, useMemo, useRef, useState } from "react";
import MDXContent from "@theme/MDXContent";
import type { McqQuestion, Question as ExamQuestion } from "@site/src/components/Exam/types";
import { loadChapter, type ChapterSource } from "./data";
import { readQuestion } from "./questions";
import type { PracticeChapter, SessionOptions } from "@cpabear/core/practice/session";
import { PageReader, sectionQuestions, type Question } from "./textbook";

/** A question of a session once its chapter has loaded: for the exam view, and
 *  for the page, where a multiple-choice question is the book's own element. */
export type SessionQuestion =
  | { kind: "mcq"; exam: McqQuestion; element: Question }
  | { kind: "tbs"; exam: Extract<ExamQuestion, { kind: "tbs" }> };

/**
 * A session's questions, loaded a chapter at a time as they are asked for.
 * `reader` has to be on the page: a chapter is a page of the book, and reading
 * its questions takes a component's render (textbook.tsx).
 */
export function useQuestionStore({ kind, textbook }: SessionOptions) {
  const [sources, setSources] = useState<{ chapter: PracticeChapter; source: ChapterSource }[]>([]);
  const [questions, setQuestions] = useState<ReadonlyMap<string, SessionQuestion>>(new Map());
  const [failed, setFailed] = useState(false);
  const asked = useRef(new Set<string>());

  /** Loads the questions of these chapters, unless they are here already. */
  const request = useCallback(
    (chapters: PracticeChapter[]) => {
      for (const chapter of chapters) {
        const { uid } = chapter;
        if (asked.current.has(uid)) continue;
        asked.current.add(uid);
        loadChapter(uid, { mcq: kind !== "tbs", textbook, tbs: kind !== "mcq" }).then(
          (source) => {
            setSources((before) => [...before, { chapter, source }]);
            setFailed(false);
          },
          () => {
            // Not kept, so moving to another question tries again.
            asked.current.delete(uid);
            setFailed(true);
          },
        );
      }
    },
    [kind, textbook],
  );

  const read = (chapter: PracticeChapter, source: ChapterSource, elements: Question[]) => {
    setQuestions((before) => {
      const next = new Map(before);
      for (const task of source.simulations) next.set(task.id, { kind: "tbs", exam: task });
      for (const element of elements) {
        const exam = readQuestion(element.props, chapter.url);
        if (exam) next.set(exam.id, { kind: "mcq", exam, element });
      }
      return next;
    });
    setSources((before) => before.filter((other) => other.chapter.uid !== chapter.uid));
  };

  const reader = (
    <MDXContent>
      {sources.map(({ chapter, source }) => (
        <PageReader
          key={chapter.uid}
          pages={source.chapter ? [source.set, source.chapter] : [source.set]}
          onRead={(pages) =>
            read(
              chapter,
              source,
              pages.flat().flatMap((section) => sectionQuestions(section, chapter.title)),
            )
          }
        />
      ))}
    </MDXContent>
  );
  return useMemo(
    () => ({ questions, request, failed, reader }),
    [questions, request, failed, sources],
  );
}
