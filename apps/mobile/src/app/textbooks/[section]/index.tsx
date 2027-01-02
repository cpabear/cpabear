import { useLocalSearchParams } from "expo-router";
import ChapterPage from "@/components/ChapterPage";

/** A section's first page, such as /textbooks/far. */
export default function SectionPage(): React.JSX.Element {
  const { section, "#": heading } = useLocalSearchParams<{ section: string; "#"?: string }>();
  return <ChapterPage path={`/textbooks/${section}`} heading={heading} />;
}
