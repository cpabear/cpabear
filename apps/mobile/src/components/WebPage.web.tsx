import { useState } from "react";
import { pageUrl, type WebPageProps } from "./webPage";

/** WebPage.tsx for the app in a browser, which is only for working on it: links
 *  in the page open there, since the app cannot reach into it. */
export default function WebPage({ path, dark, onLoaded }: WebPageProps): React.JSX.Element {
  const [src] = useState(() => pageUrl(path, dark));
  return <iframe src={src} title="Chapter" onLoad={onLoaded} style={{ flex: 1, border: 0 }} />;
}
