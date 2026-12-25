import Play from "lucide-react-native/icons/play";
import type { AppChapter } from "@cpabear/core/app-content";
import { plural } from "@cpabear/core/picks";
import { countQuestions, LENGTHS } from "@cpabear/core/practice/session";
import { Dock, partChapters, PickRow, sectionChapters, usePicks } from "@/components/ChapterPicker";
import { Button, Segments, Switch } from "@/components/controls";
import SectionScreen from "@/components/SectionScreen";
import { useCatalog } from "@/content/store";
import { go } from "@/links";
import { practiceUrl } from "@/places";
import { changeSettings, useSettings } from "@/settings";

const NUMBERS = [
  { value: "all", label: "All" },
  ...LENGTHS.map((length) => ({ value: length, label: length })),
] as const;

export default function Practice(): React.JSX.Element {
  const { catalog } = useCatalog();
  const settings = useSettings();
  const { length, textbook, shuffleQuestions } = settings;
  const picks = usePicks(catalog);
  const countOf = (chapters: AppChapter[]) => countQuestions(chapters, { kind: "mcq", textbook }).mcq;
  const available = countOf(picks.chapters);
  const count = length === "all" ? available : Math.min(Number(length), available);

  return (
    <SectionScreen
      kind="practice"
      count={(section) => plural(countOf(sectionChapters(section)), "question")}
      marked={picks.marked}
      options={
        <>
          <Segments
            label="Number of questions"
            value={length}
            options={NUMBERS}
            onChange={(value) => changeSettings({ length: value })}
          />
          <Switch
            label="Shuffle"
            on={shuffleQuestions}
            onChange={(on) => changeSettings({ shuffleQuestions: on })}
          />
          <Switch
            label="Include questions from the textbook"
            on={textbook}
            onChange={(on) => changeSettings({ textbook: on })}
          />
        </>
      }
      first={(section) => {
        const chapters = sectionChapters(section);
        const label = `All of ${section.id.toUpperCase()}`;
        return <PickRow heading label={label} chapters={chapters} count={countOf(chapters)} picks={picks} />;
      }}
      partRow={(part) => (
        <PickRow
          heading
          label={part.label}
          {...partChapters(part, (chapter) => countOf([chapter]))}
          picks={picks}
        />
      )}
      row={(chapter) => (
        <PickRow
          key={chapter.uid}
          label={chapter.title}
          chapters={[chapter]}
          count={countOf([chapter])}
          picks={picks}
        />
      )}
      dock={
        catalog ? (
          <Dock catalog={catalog} picks={picks} count={plural(count, "question")}>
            <Button
              label="Start"
              icon={Play}
              disabled={count === 0}
              onPress={() => go(practiceUrl(catalog, picks.picked, settings))}
            />
          </Dock>
        ) : null
      }
    />
  );
}
