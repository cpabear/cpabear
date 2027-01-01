// plugins/figures.ts writes this file: for each chapter's uid, a function that
// loads its compiled page.
declare module "@generated/cpabear-figures/default/loaders.js" {
  import type { ReactNode } from "react";

  const loaders: Record<
    string,
    () => Promise<{ default: (props: Record<string, never>) => ReactNode }>
  >;
  export default loaders;
}
