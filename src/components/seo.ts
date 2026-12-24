import { EXAM_SECTIONS, examSection, type ExamSection } from "@site/src/components/sections";

/** Where a page of the book is, from its address: its exam section, and
 *  whether it is a practice set (/practice/far/assets/inventory) or a chapter
 *  (/far/assets/inventory). */
export function placeOf(permalink: string): { exam: ExamSection; practice: boolean } {
  const [first, second] = permalink.split("/").filter(Boolean);
  const practice = first === "practice";
  return { exam: examSection(practice ? second : first), practice };
}

/** The structured data of the home page: the site's name, as search results
 *  should show it, who publishes it, and that it is free. */
export const homeData = (url: string, description: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${url}/#site`,
      name: "CPA Bear",
      url: `${url}/`,
      description,
      inLanguage: "en",
      isAccessibleForFree: true,
      publisher: { "@id": `${url}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${url}/#organization`,
      name: "CPA Bear",
      url: `${url}/`,
      logo: `${url}/img/apple-touch-icon.png`,
      sameAs: ["https://github.com/cpabear/cpabear"],
    },
    ...EXAM_SECTIONS.map(({ code, name, textbook }) => ({
      "@type": "Book",
      name: `${name} (${code})`,
      url: url + textbook,
      about: `${code} section of the Uniform CPA Examination`,
      inLanguage: "en",
      isAccessibleForFree: true,
      license: "https://creativecommons.org/licenses/by-nc/4.0/",
      publisher: { "@id": `${url}/#organization` },
    })),
  ],
});
