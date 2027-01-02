import { breakdownText, readBreakdown } from "../breakdown";
import { figureText } from "../figure";
import { plainText } from "./markup";
import type { Why, WhyBlock } from "./types";

// Why a response is right, for the answer key. Most are one paragraph, and one
// may be a list of blocks: paragraphs, and things that a component draws
// (WhyBlock in types.ts).

/** An explanation as its blocks. */
export const whyBlocks = (why: Why): WhyBlock[] => (typeof why === "string" ? [why] : why);

/** What a block says, for Ask AI, which gets the words alone. */
function blockText(block: WhyBlock): string {
  if (typeof block === "string") return plainText(block);
  switch (block.kind) {
    case "breakdown":
      return breakdownText(readBreakdown(block.code));
    case "drawing":
      return figureText(block.source);
  }
}

/** An explanation in words alone. */
export const whyText = (why: Why): string => whyBlocks(why).map(blockText).join(" ");
