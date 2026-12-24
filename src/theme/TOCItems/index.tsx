import React from "react";
import TOCItems from "@theme-original/TOCItems";
import type { Props } from "@theme/TOCItems";
import { useContents } from "@site/src/components/Practice/contents";

// Swizzled (wrapped) links of a page's table of contents, on desktop and on
// phones alike. On a practice set they include the headings that came with its
// chapter's questions (src/components/Practice/contents.ts).

export default function TOCItemsWrapper(props: Props): React.JSX.Element {
  const contents = useContents();
  return <TOCItems {...props} toc={contents ?? props.toc} />;
}
