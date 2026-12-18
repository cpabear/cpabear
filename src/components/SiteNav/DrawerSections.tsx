import React, { useEffect, useState } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { useLocation } from "@docusaurus/router";
import { BookOpen, PencilLine } from "lucide-react";
import { EXAM_SECTIONS, type ExamSection } from "@site/src/components/sections";
import styles from "./drawer.module.css";

/**
 * A trial of designs for the six sections in the phone drawer, which the
 * Textbook and Practice menus (two Docusaurus dropdowns of
 * `custom-sectionLink` items) show by default:
 *
 * - "menus": the two menus, each folding open to the six codes, three to a
 *   row, as before the trial.
 * - "icons": the two menus, with each section's icon over its code.
 * - "sections": one row per section, its code with borderless Textbook and
 *   Practice links (the default).
 * - "switch": a Textbook and Practice switch over the six sections as tiles.
 * - "books": the textbook as six book covers in the sections' colors, and
 *   practice as six index cards.
 *
 * `?drawer=<variant>` in the address picks one and keeps it for the tab
 * (sessionStorage), so the trial can be compared on a preview. This item,
 * `custom-drawerSections` in docusaurus.config.ts, shows only in the drawer,
 * and while it shows a design, its stylesheet hides the two menus there.
 * Remove the others once one is chosen.
 */
export type DrawerVariant = "menus" | "icons" | "sections" | "switch" | "books";

const VARIANTS: DrawerVariant[] = ["menus", "icons", "sections", "switch", "books"];
const DEFAULT_VARIANT: DrawerVariant = "sections";
const STORAGE_KEY = "cpabear-drawer";

function readVariant(): DrawerVariant {
  try {
    const param = new URLSearchParams(window.location.search).get("drawer");
    if (param && (VARIANTS as string[]).includes(param)) {
      window.sessionStorage.setItem(STORAGE_KEY, param);
      return param as DrawerVariant;
    }
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    if (stored && (VARIANTS as string[]).includes(stored)) return stored as DrawerVariant;
  } catch {
    // Storage blocked: the default.
  }
  return DEFAULT_VARIANT;
}

/** The trial's variant. The server renders the default; the address can
 *  change it once the page is running. */
export function useDrawerVariant(): DrawerVariant {
  const [variant, setVariant] = useState<DrawerVariant>(DEFAULT_VARIANT);
  useEffect(() => setVariant(readVariant()), []);
  return variant;
}

/** Which section and which kind of page the reader is on, if any. */
function useCurrent(): { section?: string; kind?: "textbook" | "practice" } {
  const path = useLocation().pathname.replace(/\/+$/, "");
  for (const s of EXAM_SECTIONS) {
    // A practice page, or one of its chapters' practice sets.
    if (path === s.practice || path.startsWith(`${s.practice}/`)) return { section: s.id, kind: "practice" };
    if (path === s.textbook || path.startsWith(`${s.textbook}/`)) return { section: s.id, kind: "textbook" };
  }
  return {};
}

type LinkProps = {
  section: ExamSection;
  kind: "textbook" | "practice";
  current: ReturnType<typeof useCurrent>;
  onClick?: () => void;
  className: string;
  children: React.ReactNode;
};

/** A link to a section's textbook or practice page, named in full for
 *  screen readers, since most designs show only its code. */
function SectionTo({ section, kind, current, onClick, className, children }: LinkProps) {
  const active = current.section === section.id && current.kind === kind;
  return (
    <Link
      to={kind === "textbook" ? section.textbook : section.practice}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      aria-label={`${section.name} (${section.code}), ${kind === "textbook" ? "textbook" : "practice"}`}
      className={className}
      data-section={section.id}
    >
      {children}
    </Link>
  );
}

function Sections({ current, onClick }: { current: ReturnType<typeof useCurrent>; onClick?: () => void }) {
  return (
    <ul className={styles.rows}>
      {EXAM_SECTIONS.map((s) => (
        <li key={s.id} className={styles.row} data-current={current.section === s.id || undefined}>
          <span className={styles.rowName} title={s.name}>
            <span className={styles.code}>{s.code}</span>
          </span>
          <SectionTo section={s} kind="textbook" current={current} onClick={onClick} className={styles.rowLink}>
            <BookOpen aria-hidden />
            Textbook
          </SectionTo>
          <SectionTo section={s} kind="practice" current={current} onClick={onClick} className={styles.rowLink}>
            <PencilLine aria-hidden />
            Practice
          </SectionTo>
        </li>
      ))}
    </ul>
  );
}

function Switch({ current, onClick }: { current: ReturnType<typeof useCurrent>; onClick?: () => void }) {
  const [kind, setKind] = useState<"textbook" | "practice">(current.kind ?? "textbook");
  return (
    <div>
      <div className={styles.switch} role="group" aria-label="Go to">
        {(["textbook", "practice"] as const).map((k) => (
          <button
            key={k}
            type="button"
            className={styles.switchItem}
            aria-pressed={kind === k}
            onClick={() => setKind(k)}
          >
            {k === "textbook" ? <BookOpen aria-hidden /> : <PencilLine aria-hidden />}
            {k === "textbook" ? "Textbook" : "Practice"}
          </button>
        ))}
      </div>
      <ul className={styles.tiles}>
        {EXAM_SECTIONS.map((s) => {
          const Icon = s.icon;
          return (
            <li key={s.id}>
              <SectionTo section={s} kind={kind} current={current} onClick={onClick} className={styles.tile}>
                <Icon className={styles.tileIcon} aria-hidden />
                <span className={styles.code}>{s.code}</span>
              </SectionTo>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Books({ current, onClick }: { current: ReturnType<typeof useCurrent>; onClick?: () => void }) {
  return (
    <div>
      <p className={styles.groupLabel}>Textbook</p>
      <ul className={styles.shelf}>
        {EXAM_SECTIONS.map((s) => {
          const Icon = s.icon;
          return (
            <li key={s.id}>
              <SectionTo section={s} kind="textbook" current={current} onClick={onClick} className={styles.book}>
                <Icon className={styles.bookIcon} aria-hidden />
                <span className={styles.bookCode}>{s.code}</span>
              </SectionTo>
            </li>
          );
        })}
      </ul>
      <p className={styles.groupLabel}>Practice</p>
      <ul className={styles.cards}>
        {EXAM_SECTIONS.map((s) => (
          <li key={s.id}>
            <SectionTo section={s} kind="practice" current={current} onClick={onClick} className={styles.card}>
              <span className={styles.code}>{s.code}</span>
            </SectionTo>
          </li>
        ))}
      </ul>
    </div>
  );
}

type Props = { mobile?: boolean; onClick?: () => void };

export default function DrawerSectionsNavbarItem({ mobile = false, onClick }: Props): React.JSX.Element | null {
  const variant = useDrawerVariant();
  const current = useCurrent();
  // The desktop navbar keeps its menus, and these two designs keep them in
  // the drawer too.
  if (!mobile || variant === "menus" || variant === "icons") return null;
  return (
    <li className={clsx("menu__list-item", styles.drawerSections)} data-variant={variant}>
      {variant === "sections" && <Sections current={current} onClick={onClick} />}
      {variant === "switch" && <Switch current={current} onClick={onClick} />}
      {variant === "books" && <Books current={current} onClick={onClick} />}
    </li>
  );
}
