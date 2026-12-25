import Layers from "lucide-react-native/icons/layers";
import { countCards } from "@cpabear/core/flashcards/session";
import { plural } from "@cpabear/core/picks";
import { Dock, partChapters, PickRow, sectionChapters, usePicks } from "@/components/ChapterPicker";
import { Button, Switch } from "@/components/controls";
import SectionScreen from "@/components/SectionScreen";
import { useCatalog } from "@/content/store";
import { go } from "@/links";
import { flashcardsUrl } from "@/places";
import { changeSettings, useSettings } from "@/settings";

export default function Flashcards(): React.JSX.Element {
  const { catalog } = useCatalog();
  const { shuffleCards } = useSettings();
  const picks = usePicks(catalog);
  return (
    <SectionScreen
      kind="flashcards"
      count={(section) => plural(countCards(sectionChapters(section)), "card")}
      marked={picks.marked}
      options={
        <Switch
          label="Shuffle"
          on={shuffleCards}
          onChange={(on) => changeSettings({ shuffleCards: on })}
        />
      }
      first={(section) => {
        const chapters = sectionChapters(section);
        const label = `All of ${section.id.toUpperCase()}`;
        return (
          <PickRow heading label={label} chapters={chapters} count={countCards(chapters)} picks={picks} />
        );
      }}
      partRow={(part) => (
        <PickRow
          heading
          label={part.label}
          {...partChapters(part, (chapter) => chapter.cards)}
          picks={picks}
        />
      )}
      row={(chapter) => (
        <PickRow
          key={chapter.uid}
          label={chapter.title}
          chapters={[chapter]}
          count={chapter.cards}
          picks={picks}
        />
      )}
      dock={
        catalog ? (
          <Dock catalog={catalog} picks={picks} count={plural(countCards(picks.chapters), "card")}>
            <Button
              label="Study"
              icon={Layers}
              onPress={() => go(flashcardsUrl(catalog, picks.picked, shuffleCards))}
            />
          </Dock>
        ) : null
      }
    />
  );
}
