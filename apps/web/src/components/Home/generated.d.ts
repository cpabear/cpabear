// plugins/home-content.ts writes these files.

/** The simulations to try, by exam section, with their drawings drawn. */
declare module "@generated/home-content/default/samples.json" {
  import type { ExamSectionId } from "@cpabear/core/sections";
  import type { TbsQuestion } from "@cpabear/core/simulation/types";

  const samples: Record<ExamSectionId, TbsQuestion>;
  export default samples;
}

/** The two explanations with drawings. */
declare module "@generated/home-content/default/visuals.json" {
  import type { HomeVisuals } from "@site/plugins/home-content";

  const visuals: HomeVisuals;
  export default visuals;
}
