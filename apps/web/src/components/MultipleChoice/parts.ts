import { Children, isValidElement, type ReactElement, type ReactNode } from "react";

// A question's parts, which plugins/remark-multiple-choice.ts splits it into
// at build time: one stem, the options (each with its note), and the overall
// explanation, as `div`s marked with `data-mcq`. The question card reads them
// (index.tsx), and so does the exam view of a practice set
// (src/components/Practice/questions.ts).

type PartProps = {
  "data-mcq"?: string;
  "data-correct"?: string;
  children?: ReactNode;
};

type Part = ReactElement<PartProps>;

export interface Option {
  label: ReactNode[];
  note: ReactNode;
  correct: boolean;
}

export interface QuestionParts {
  stem: ReactNode;
  options: Option[];
  explanation: ReactNode;
}

function isPart(child: ReactNode, kind: string): child is Part {
  return isValidElement<PartProps>(child) && child.props["data-mcq"] === kind;
}

function partsOf(children: ReactNode, kind: string): Part[] {
  return Children.toArray(children).filter((child): child is Part =>
    isPart(child, kind),
  );
}

function readOptions(children: ReactNode): Option[] {
  return partsOf(children, "option").map((option) => {
    const content = Children.toArray(option.props.children);
    const note = content.find((child) => isPart(child, "note")) as
      | Part
      | undefined;
    return {
      label: content.filter((child) => !isPart(child, "note")),
      note: note?.props.children ?? null,
      correct: option.props["data-correct"] === "true",
    };
  });
}

export function readParts(children: ReactNode): QuestionParts {
  return {
    stem: partsOf(children, "stem")[0]?.props.children,
    options: readOptions(children),
    explanation: partsOf(children, "explanation")[0]?.props.children,
  };
}
