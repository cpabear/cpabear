import React from "react";
import Head from "@docusaurus/Head";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { useDoc } from "@docusaurus/plugin-content-docs/client";
import { placeOf } from "@site/src/components/seo";

// Swizzled (ejected). The path a search result shows above a page: the
// textbooks, its exam section, then the chapter ("Textbooks > FAR > Inventory"),
// or the same through the practice pages. Docusaurus would list the parts of
// the sidebar that have a page, which here is the chapter alone.
export default function DocBreadcrumbsStructuredData(): React.JSX.Element {
  const { title, permalink } = useDoc().metadata;
  const { siteConfig } = useDocusaurusContext();
  const { exam, practice } = placeOf(permalink);
  const steps = practice
    ? [
        ["Practice", "/practice"],
        [exam.code, exam.practice],
      ]
    : [
        ["Textbooks", "/textbooks"],
        [exam.code, exam.textbook],
      ];
  if (permalink !== exam.textbook) steps.push([title, permalink]);
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: steps.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: siteConfig.url + path,
    })),
  };
  return (
    <Head>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Head>
  );
}
