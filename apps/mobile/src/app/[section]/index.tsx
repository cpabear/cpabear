import { useLocalSearchParams } from "expo-router";
import ChapterPage from "@/components/ChapterPage";

/** A section's first page, such as /far. */
export default function SectionPage(): React.JSX.Element {
  const { section, "#": heading } = useLocalSearchParams<{ section: string; "#"?: string }>();
  return <ChapterPage path={`/${section}`} heading={heading} />;
}
