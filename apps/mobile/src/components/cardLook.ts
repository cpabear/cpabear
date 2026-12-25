import { inlineText, type Block, type RichText } from "@cpabear/core/rich-text";

// How a side of a card is set, by the rules of the site's (settingOf in
// apps/web/src/components/Flashcards/CardText.tsx): most are a few lines, set
// large and centered. A longer one, or one with an entry, a table, or a formula
// of its own, is at the chapters' size, and one with a list reads from the
// left.

/** Past this many characters, text set large would fill the screen. */
const LONG = 200;

const lengthOf = (blocks: Block[]): number =>
  blocks.reduce((sum, block) => sum + (block.kind === "p" ? inlineText(block.text).length : 0), 0);

export function cardLook(text: RichText): { size: number; centered: boolean } {
  if (text.some((block) => block.kind === "list")) return { size: 18, centered: false };
  const large = text.every((block) => block.kind === "p") && lengthOf(text) <= LONG;
  return { size: large ? 21 : 18, centered: true };
}
