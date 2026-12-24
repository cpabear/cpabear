import React from "react";
import Head from "@docusaurus/Head";
import { PageMetadata } from "@docusaurus/theme-common";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { useDoc } from "@docusaurus/plugin-content-docs/client";
import { placeOf } from "@site/src/components/seo";

// Swizzled (ejected). What a search engine reads about a chapter or a
// practice set. Its title says which exam section it is for and that it is
// free: "Inventory | Free FAR CPA Textbook | CPA Bear". Structured data
// (schema.org) says the same, with isAccessibleForFree, the property that
// marks a page as having no paywall.
export default function DocItemMetadata(): React.JSX.Element {
  const { metadata, frontMatter, assets } = useDoc();
  const { siteConfig } = useDocusaurusContext();
  const { title, description, permalink, lastUpdatedAt } = metadata;
  const { exam, practice } = placeOf(permalink);
  const page = (path: string) => siteConfig.url + path;

  let shown = title;
  if (permalink === exam.textbook) shown = `${title} | Free CPA Exam Textbook`;
  else if (practice) {
    shown = `${title.replace(/ Practice Set$/, "")} | Free ${exam.code} CPA Practice Questions`;
  } else shown = `${title} | Free ${exam.code} CPA Textbook`;

  const data = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: title,
    description,
    url: page(permalink),
    learningResourceType: practice ? "Practice questions" : "Textbook chapter",
    educationalUse: practice ? "practice" : "study",
    about: `${exam.name} (${exam.code}) section of the Uniform CPA Examination`,
    isAccessibleForFree: true,
    inLanguage: "en",
    license: "https://creativecommons.org/licenses/by-nc/4.0/",
    ...(lastUpdatedAt ? { dateModified: new Date(lastUpdatedAt).toISOString() } : {}),
    isPartOf: { "@type": "WebSite", name: siteConfig.title, url: page("/") },
    publisher: { "@type": "Organization", name: siteConfig.title, url: page("/") },
  };
  return (
    <>
      <PageMetadata
        title={shown}
        description={description}
        keywords={frontMatter.keywords}
        image={assets.image ?? frontMatter.image}
      />
      <Head>
        <script type="application/ld+json">{JSON.stringify(data)}</script>
      </Head>
    </>
  );
}
