import MDXComponents from "@theme-original/MDXComponents";
import MultipleChoice from "@site/src/components/MultipleChoice";
import PracticeQuestion from "@site/src/components/PracticeQuestion";

// Components every chapter can use without an import:
// <MultipleChoice> (src/components/MultipleChoice) for multiple-choice
// practice questions, and <PracticeQuestion>
// (src/components/PracticeQuestion), which plugins/remark-practice-answers.ts
// makes from each open-ended practice question and its answer.
export default {
  ...MDXComponents,
  MultipleChoice,
  PracticeQuestion,
};
