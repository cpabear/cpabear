import React, { useId, useState } from "react";
import clsx from "clsx";
import { Check, ChevronDown, SlidersHorizontal } from "lucide-react";
import SectionCode, { withCodes } from "@site/src/components/SectionCode";
import { SEARCH_PLACES, type SearchPlace } from "@cpabear/core/search";
import { EXAM_SECTIONS } from "@cpabear/core/sections";
import styles from "./styles.module.css";

export const PLACE_NAMES: Record<SearchPlace, string> = {
  textbook: "Textbooks",
  practice: "Practice",
  flashcards: "Flashcards",
};

const GROUPS = [
  { label: "Core sections", exams: EXAM_SECTIONS.slice(0, 3) },
  { label: "Disciplines", exams: EXAM_SECTIONS.slice(3) },
];

/** What the button says once sections are ticked: "FAR, AUD". */
function chosen(sections: readonly string[]): string {
  const codes = EXAM_SECTIONS.filter(({ id }) => sections.includes(id)).map(({ code }) => code);
  return codes.length > 2 ? `${codes.length} sections` : codes.join(", ");
}

/**
 * Where to search: one of the three places, and behind Advanced, which exam
 * sections. None ticked means all of them. The button names the ones ticked,
 * so a reader who has closed the list still sees why some results are missing.
 */
export default function Where({
  place,
  onPlace,
  sections,
  onSections,
}: {
  place: SearchPlace;
  onPlace: (place: SearchPlace) => void;
  sections: readonly string[];
  onSections: (sections: string[]) => void;
}): React.JSX.Element {
  const id = useId();
  const [open, setOpen] = useState(false);
  const some = sections.length > 0;
  const toggle = (exam: string) =>
    onSections(
      sections.includes(exam) ? sections.filter((s) => s !== exam) : [...sections, exam],
    );
  return (
    <div className={styles.where}>
      <div className={styles.whereRow}>
        <div className={styles.places} role="radiogroup" aria-label="Search in">
          {SEARCH_PLACES.map((option) => (
            <label key={option} className={styles.place}>
              <input
                type="radio"
                name={id}
                checked={place === option}
                onChange={() => onPlace(option)}
              />
              <span>{PLACE_NAMES[option]}</span>
            </label>
          ))}
        </div>
        <button
          type="button"
          className={clsx(styles.advanced, some && styles.advancedOn)}
          aria-expanded={open}
          aria-controls={`${id}-sections`}
          aria-label={some ? `Advanced: ${chosen(sections)}` : "Advanced"}
          onClick={() => setOpen(!open)}
        >
          <SlidersHorizontal size={15} aria-hidden />
          <span className={styles.advancedName}>{some ? withCodes(chosen(sections)) : "Advanced"}</span>
          <ChevronDown size={15} className={styles.chevron} aria-hidden />
        </button>
      </div>
      <div id={`${id}-sections`} className={styles.sections} hidden={!open}>
        {GROUPS.map(({ label, exams }) => (
          <fieldset key={label} className={styles.group}>
            <legend>{label}</legend>
            {exams.map((exam) => (
              <label key={exam.id} className={styles.section}>
                <input
                  type="checkbox"
                  checked={sections.includes(exam.id)}
                  onChange={() => toggle(exam.id)}
                />
                <span className={styles.box} aria-hidden>
                  <Check size={12} strokeWidth={3} />
                </span>
                <span>
                  <SectionCode>{exam.code}</SectionCode>{" "}
                  <span className={styles.sectionName}>{exam.name}</span>
                </span>
              </label>
            ))}
          </fieldset>
        ))}
        <p className={styles.hint}>
          {some ? (
            <button type="button" className={styles.textButton} onClick={() => onSections([])}>
              Search all six sections
            </button>
          ) : (
            "Tick the sections to search. With none ticked, all six are."
          )}
        </p>
      </div>
    </div>
  );
}
