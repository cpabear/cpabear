import ChevronRight from "lucide-react-native/icons/chevron-right";
import Info from "lucide-react-native/icons/info";
import { Pressable, View } from "react-native";
import { IconButton } from "@/components/controls";
import { withCodes } from "@/components/SectionCode";
import SectionScreen, { countChapters } from "@/components/SectionScreen";
import Text from "@/components/Text";
import { go } from "@/links";
import { TAP, useTheme } from "@/theme";

function ChapterRow({ title, href }: { title: string; href: string }): React.JSX.Element {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="link"
      onPress={() => go(href)}
      style={({ pressed }) => ({
        minHeight: TAP,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        paddingVertical: 6,
        opacity: pressed ? 0.6 : 1,
      })}
    >
      <Text size={16} style={{ flex: 1 }}>
        {withCodes(title)}
      </Text>
      <ChevronRight size={18} color={theme.questionId} />
    </Pressable>
  );
}

export default function Textbooks(): React.JSX.Element {
  return (
    <SectionScreen
      kind="textbook"
      count={countChapters}
      action={<IconButton icon={Info} label="About CPA Bear" onPress={() => go("/about")} />}
      first={(section) => (
        <View style={{ marginTop: 10 }}>
          <ChapterRow title={`About the ${section.id.toUpperCase()} section`} href={`/textbooks/${section.id}`} />
        </View>
      )}
      row={(chapter) => <ChapterRow key={chapter.uid} title={chapter.title} href={chapter.url} />}
    />
  );
}
