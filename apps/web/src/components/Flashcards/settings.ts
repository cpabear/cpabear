import { createChoice } from "@site/src/components/setting";

// Whether the picker starts the cards shuffled, which it does unless the
// reader turns it off. The study view has a button of its own, which changes
// the session under way and not this.

const order = createChoice("cpabear-flashcards-order", ["random", "book"]);

export const useShuffle = (): boolean => order.use() === "random";
export const setShuffle = (on: boolean): void => order.set(on ? "random" : "book");
