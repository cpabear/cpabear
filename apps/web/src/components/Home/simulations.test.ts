import { describe, expect, it } from "vitest";

import { scoreSimulation } from "@cpabear/core/simulation/responses";
import { BANNED_CHARACTERS, perfectResponses, strings } from "@site/simulations/check";
import { SIMULATIONS } from "./simulations";

/** The preview's column has this much room for a table, its row numbers included. */
const ROOM = 544;

describe.each(Object.entries(SIMULATIONS))("the home page's sample for %s", (_section, sample) => {
  it("can be answered in full", () => {
    const { correct, total } = scoreSimulation(sample, perfectResponses(sample));
    expect(total).toBeGreaterThanOrEqual(4);
    expect(correct).toBe(total);
  });

  it("fits the preview and keeps to the characters we use", () => {
    for (const block of sample.body) {
      if (block.kind !== "grid") continue;
      expect(30 + block.widths.reduce((sum, width) => sum + width, 0)).toBeLessThanOrEqual(ROOM);
    }
    for (const text of strings(sample)) expect(text).not.toMatch(BANNED_CHARACTERS);
  });
});
