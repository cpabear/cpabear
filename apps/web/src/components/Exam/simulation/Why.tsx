import type { Why, WhyBlock } from "@cpabear/core/simulation/types";
import { whyBlocks } from "@cpabear/core/simulation/why";
import Drawing from "@site/src/components/Drawing";
import SyntaxBreakdown from "@site/src/components/SyntaxBreakdown";
import { Rich } from "./RichText";

/**
 * Why a response is right, in the exam view's answer key and in the study view:
 * its paragraphs, and whatever else an explanation has in it (WhyBlock in
 * packages/core/src/simulation/types.ts).
 */
export function WhyView({ why }: { why: Why }) {
  return (
    <>
      {whyBlocks(why).map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </>
  );
}

function Block({ block }: { block: WhyBlock }) {
  if (typeof block === "string") {
    return (
      <p>
        <Rich text={block} />
      </p>
    );
  }
  switch (block.kind) {
    case "breakdown":
      return <SyntaxBreakdown code={block.code} />;
    case "drawing":
      return block.drawn ? <Drawing {...block.drawn} size="question" /> : null;
  }
}
