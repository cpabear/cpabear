import MDXComponents from "@theme-original/MDXComponents";
import Drawing from "@site/src/components/Drawing";
import MultipleChoice from "@site/src/components/MultipleChoice";
import Picture from "@site/src/components/Picture";
import PracticeQuestion from "@site/src/components/PracticeQuestion";
import PracticeSet from "@site/src/components/Practice/PracticeSet";
import RealExample from "@site/src/components/RealExample";
import Solution from "@site/src/components/Solution";

// Components every chapter can use without an import:
// <MultipleChoice> (src/components/MultipleChoice) for multiple-choice
// practice questions; <PracticeQuestion> (src/components/PracticeQuestion),
// which plugins/remark-practice-answers.ts makes from each open-ended practice
// question and its answer; <Drawing> (src/components/Drawing), which
// plugins/remark-drawings.ts makes from each `drawing` fence; <Picture>
// (src/components/Picture), a picture beside the text, whose file and size
// come from plugins/remark-pictures.ts; <RealExample>
// (src/components/RealExample), an example about a real company, whose logos'
// files and sizes come from plugins/remark-real-examples.ts; <Solution>
// (src/components/Solution), the solution of a practice problem, behind a
// "Show answer" toggle; and <PracticeSet>
// (src/components/Practice/PracticeSet.tsx), which
// plugins/remark-practice-set.ts wraps around each practice set.
export default {
  ...MDXComponents,
  Drawing,
  MultipleChoice,
  Picture,
  PracticeQuestion,
  PracticeSet,
  RealExample,
  Solution,
};
