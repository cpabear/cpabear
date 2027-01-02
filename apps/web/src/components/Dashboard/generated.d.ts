// plugins/figures.ts writes this file: for each chapter's uid, a function that
// loads its compiled page, or its simulations.
declare module "@generated/cpabear-figures/default/loaders.js" {
  import type { ReactNode } from "react";
  import type { TbsQuestion } from "@cpabear/core/simulation/types";

  const loaders: Record<
    string,
    () => Promise<{ default: ((props: Record<string, never>) => ReactNode) | TbsQuestion[] }>
  >;
  export default loaders;
}
