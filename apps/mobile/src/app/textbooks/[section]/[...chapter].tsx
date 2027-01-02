import { useLocalSearchParams } from "expo-router";
import ChapterPage from "@/components/ChapterPage";

/** A chapter, such as /textbooks/far/assets/inventory. */
export default function Chapter(): React.JSX.Element {
  const { section, chapter, "#": heading } = useLocalSearchParams<{
    section: string;
    chapter: string[];
    "#"?: string;
  }>();
  return <ChapterPage path={`/textbooks/${[section, ...chapter].join("/")}`} heading={heading} />;
}
