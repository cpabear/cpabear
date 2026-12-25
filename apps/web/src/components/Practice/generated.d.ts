// plugins/practice-pages.ts writes this file: for each chapter's uid, functions
// that load its practice set's page, its own page, and its simulations.
declare module "@generated/practice-pages/default/loaders.js" {
  import type { ReactNode } from "react";
  import type { TbsQuestion } from "@site/src/components/Exam/simulation/types";

  type Page = { default: (props: Record<string, never>) => ReactNode };
  const loaders: Record<
    string,
    {
      set: () => Promise<Page>;
      chapter: () => Promise<Page>;
      simulations: () => Promise<{ default: TbsQuestion[] }>;
    }
  >;
  export default loaders;
}
