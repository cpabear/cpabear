import MDXComponents from "@theme-original/MDXComponents";
import MultipleChoice from "@site/src/components/MultipleChoice";
import PracticeQuestion from "@site/src/components/PracticeQuestion";
import PracticeSet from "@site/src/components/Practice/PracticeSet";

// Components every chapter can use without an import:
// <MultipleChoice> (src/components/MultipleChoice) for multiple-choice
// practice questions; <PracticeQuestion> (src/components/PracticeQuestion),
// which plugins/remark-practice-answers.ts makes from each open-ended practice
// question and its answer; and <PracticeSet>
// (src/components/Practice/PracticeSet.tsx), which
// plugins/remark-practice-set.ts wraps around each practice set.
export default {
  ...MDXComponents,
  MultipleChoice,
  PracticeQuestion,
  PracticeSet,
};
