import MDXComponents from "@theme-original/MDXComponents";
import Drawing from "@site/src/components/Drawing";
import MultipleChoice from "@site/src/components/MultipleChoice";
import PracticeQuestion from "@site/src/components/PracticeQuestion";
import PracticeSet from "@site/src/components/Practice/PracticeSet";
import RealExample from "@site/src/components/RealExample";

// Components every chapter can use without an import:
// <MultipleChoice> (src/components/MultipleChoice) for multiple-choice
// practice questions; <PracticeQuestion> (src/components/PracticeQuestion),
// which plugins/remark-practice-answers.ts makes from each open-ended practice
// question and its answer; <Drawing> (src/components/Drawing), which
// plugins/remark-drawings.ts makes from each `drawing` fence;
// <RealExample> (src/components/RealExample), the heading of an example about a
// real company, whose logos' files and sizes come from
// plugins/remark-real-examples.ts; and <PracticeSet>
// (src/components/Practice/PracticeSet.tsx), which
// plugins/remark-practice-set.ts wraps around each practice set.
export default {
  ...MDXComponents,
  Drawing,
  MultipleChoice,
  PracticeQuestion,
  PracticeSet,
  RealExample,
};
