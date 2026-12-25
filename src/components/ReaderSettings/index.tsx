import React, {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import clsx from "clsx";
import { useColorMode } from "@docusaurus/theme-common";
import { useIsBookPage } from "@site/src/components/activeDoc";
import { Drawer } from "@base-ui/react/drawer";
import { Moon, Settings, Sun, X } from "lucide-react";
import styles from "./styles.module.css";

// Reader settings: a gear button in the navbar that opens the reader's text
// size, light or dark mode, whether practice questions show in chapters, and
// whether Ask AI's buttons show. On desktop they open in a small panel under the button; on phones, in a
// bottom sheet (Base UI's Drawer) that swipes down to close.
//
// Text size is a slider with thirteen stops, 5% apart, from 80% to 140%. The
// choice is stored in localStorage and applied as the --cpab-text-scale
// custom property on <html>, which src/css/custom.css uses to size chapter
// text, and the exam view its questions.
//
// Hiding questions sets data-questions="hidden" on <html>, which
// src/css/custom.css uses to hide every question card, the Review Questions
// heading and its opening sentence, and that heading's table of contents
// entry. Turning Ask AI off sets data-ask-ai="off", which hides every
// element marked data-ask-ai-control.
//
// A script in docusaurus.config.ts applies the saved choices before the page
// paints, so keep the storage keys, the stops, and the legacy mapping in sync
// with it.

export const TEXT_SIZE_KEY = "cpabear-text-size";
const TEXT_SIZE_EVENT = "cpabear-text-size-change";
const SCALE_PROPERTY = "--cpab-text-scale";

// Docusaurus's phone breakpoint: below it the navbar collapses into a drawer
const PHONE_QUERY = "(max-width: 996px)";

const STOPS = [
  0.8, 0.85, 0.9, 0.95, 1, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.35, 1.4,
];
const DEFAULT_INDEX = 4;

// Values saved by the earlier four-preset control
const LEGACY_VALUES: Record<string, number> = {
  small: 0.9,
  large: 1.1,
  xlarge: 1.3,
};

/* Text size */

function stopIndex(value: string | null): number {
  if (!value) return DEFAULT_INDEX;
  const scale = LEGACY_VALUES[value] ?? parseFloat(value);
  const index = STOPS.findIndex((stop) => Math.abs(stop - scale) < 0.001);
  return index === -1 ? DEFAULT_INDEX : index;
}

function readIndex(): number {
  return stopIndex(
    document.documentElement.style.getPropertyValue(SCALE_PROPERTY).trim() ||
      null,
  );
}

function applyIndex(index: number): void {
  const root = document.documentElement;
  const scale = STOPS[index];
  if (index === DEFAULT_INDEX) {
    root.style.removeProperty(SCALE_PROPERTY);
  } else {
    root.style.setProperty(SCALE_PROPERTY, String(scale));
  }
  try {
    if (index === DEFAULT_INDEX) {
      localStorage.removeItem(TEXT_SIZE_KEY);
    } else {
      localStorage.setItem(TEXT_SIZE_KEY, String(scale));
    }
  } catch {
    // Storage can be unavailable (private browsing); the size still applies
    // for this page view.
  }
  window.dispatchEvent(new CustomEvent(TEXT_SIZE_EVENT));
}

function useTextSizeIndex(): [number, (index: number) => void] {
  // Render the default on the server and first client render, then read the
  // real value, so hydration matches.
  const [index, setIndex] = useState(DEFAULT_INDEX);

  useEffect(() => {
    const sync = () => setIndex(readIndex());
    const syncFromStorage = (event: StorageEvent) => {
      if (event.key === TEXT_SIZE_KEY) applyIndex(stopIndex(event.newValue));
    };
    sync();
    window.addEventListener(TEXT_SIZE_EVENT, sync);
    window.addEventListener("storage", syncFromStorage);
    return () => {
      window.removeEventListener(TEXT_SIZE_EVENT, sync);
      window.removeEventListener("storage", syncFromStorage);
    };
  }, []);

  return [index, applyIndex];
}

function percent(index: number): string {
  return `${Math.round(STOPS[index] * 100)}%`;
}

/* Switches: practice questions and Ask AI */

/** A setting that is on by default. Off, it stores `off` under `key` and
 *  sets `attribute` to `off` on <html>, which src/css/custom.css reads. */
type Flag = { key: string; attribute: string; off: string; event: string };

export const QUESTIONS_FLAG: Flag = {
  key: "cpabear-questions",
  attribute: "data-questions",
  off: "hidden",
  event: "cpabear-questions-change",
};

/** Ask AI's buttons: in the navbar and on practice questions.
 *  src/components/AskAI closes its panel when this goes off. */
export const ASK_AI_FLAG: Flag = {
  key: "cpabear-ask-ai",
  attribute: "data-ask-ai",
  off: "off",
  event: "cpabear-ask-ai-change",
};

export function isFlagOn(flag: Flag): boolean {
  return document.documentElement.getAttribute(flag.attribute) !== flag.off;
}

function applyFlag(flag: Flag, on: boolean): void {
  const root = document.documentElement;
  if (on) {
    root.removeAttribute(flag.attribute);
  } else {
    root.setAttribute(flag.attribute, flag.off);
  }
  try {
    if (on) {
      localStorage.removeItem(flag.key);
    } else {
      localStorage.setItem(flag.key, flag.off);
    }
  } catch {
    // As for text size: the choice still applies for this page view.
  }
  window.dispatchEvent(new CustomEvent(flag.event));
}

function useFlag(flag: Flag): [boolean, (on: boolean) => void] {
  const [on, setOn] = useState(true);

  useEffect(() => {
    const sync = () => setOn(isFlagOn(flag));
    const syncFromStorage = (event: StorageEvent) => {
      if (event.key === flag.key) applyFlag(flag, event.newValue !== flag.off);
    };
    sync();
    window.addEventListener(flag.event, sync);
    window.addEventListener("storage", syncFromStorage);
    return () => {
      window.removeEventListener(flag.event, sync);
      window.removeEventListener("storage", syncFromStorage);
    };
  }, [flag]);

  return [on, (value: boolean) => applyFlag(flag, value)];
}

/* The panel */

/** The text size, which the exam view's settings have too. */
export function TextSizeSetting(): React.JSX.Element {
  const [index, setIndex] = useTextSizeIndex();
  const labelId = useId();
  const fill = `${(index / (STOPS.length - 1)) * 100}%`;

  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader}>
        <span id={labelId} className={styles.label}>
          Text size
        </span>
        <span className={styles.value} aria-hidden="true">
          {percent(index)}
        </span>
      </div>

      <div className={styles.sliderRow}>
        <span className={styles.glyphSmall} aria-hidden="true">
          A
        </span>
        <div className={styles.sliderTrack}>
          {/* Horizontal drags move the slider; in the phone sheet, vertical
              drags still swipe the sheet closed. */}
          <input
            type="range"
            data-base-ui-swipe-ignore="x"
            className={styles.slider}
            min={0}
            max={STOPS.length - 1}
            step={1}
            value={index}
            aria-labelledby={labelId}
            aria-valuetext={percent(index)}
            style={{ "--fill": fill } as CSSProperties}
            onChange={(event) => setIndex(Number(event.target.value))}
          />
          <div className={styles.ticks} aria-hidden="true">
            {STOPS.map((stop, i) => (
              <span
                key={stop}
                className={clsx(
                  styles.tick,
                  i === DEFAULT_INDEX && styles.tickDefault,
                )}
              />
            ))}
          </div>
        </div>
        <span className={styles.glyphLarge} aria-hidden="true">
          A
        </span>
      </div>

      <button
        type="button"
        className={styles.reset}
        disabled={index === DEFAULT_INDEX}
        onClick={() => setIndex(DEFAULT_INDEX)}
      >
        Reset to 100%
      </button>
    </div>
  );
}

function ColorModeSetting(): React.JSX.Element {
  const { colorMode, setColorMode } = useColorMode();
  const labelId = useId();
  const modes = [
    { value: "light", label: "Light", Icon: Sun },
    { value: "dark", label: "Dark", Icon: Moon },
  ] as const;

  // Two states, light and dark. Until the reader picks one, the page follows
  // the system setting (respectPrefersColorScheme in docusaurus.config.ts).
  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader}>
        <span id={labelId} className={styles.label}>
          Appearance
        </span>
      </div>
      <div className={styles.segmented} role="group" aria-labelledby={labelId}>
        {modes.map(({ value, label, Icon }) => (
          <button
            key={value}
            type="button"
            className={styles.segment}
            aria-pressed={colorMode === value}
            onClick={() => setColorMode(value)}
          >
            <Icon aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

/** A label and a switch on one row, and under them a description of what
 *  turning the switch off does (the switch itself shows the state). */
export function SwitchSetting({
  flag,
  label,
  description,
}: {
  flag: Flag;
  label: string;
  description: string;
}): React.JSX.Element {
  const [on, setOn] = useFlag(flag);
  const labelId = useId();
  const hintId = useId();

  return (
    <div className={styles.section}>
      <div className={styles.switchRow}>
        <span id={labelId} className={styles.label}>
          {label}
        </span>
        <button
          type="button"
          role="switch"
          className={styles.switch}
          aria-checked={on}
          aria-labelledby={labelId}
          aria-describedby={hintId}
          onClick={() => setOn(!on)}
        >
          <span className={styles.switchThumb} />
        </button>
      </div>
      <span id={hintId} className={styles.hint}>
        {description}
      </span>
    </div>
  );
}

function SettingsList(): React.JSX.Element {
  return (
    <div className={styles.list}>
      <TextSizeSetting />
      <ColorModeSetting />
      <SwitchSetting
        flag={QUESTIONS_FLAG}
        label="Practice questions"
        description="Turn off to hide multiple-choice questions, including review questions. Open-ended questions and exercises stay."
      />
      <SwitchSetting
        flag={ASK_AI_FLAG}
        label="Ask AI"
        description="Turn off to hide the Ask AI buttons in the navbar and on practice questions."
      />
    </div>
  );
}

/** Phones: a bottom sheet with a drag handle, a title, and a close button.
 *  It swipes down to close, and a tap on the dimmed page closes it too. The
 *  exam view's settings (src/components/Exam) open in it as well. */
export function SettingsSheet({
  title,
  open,
  onOpenChange,
  finalFocus,
  children,
}: {
  title: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** What takes focus once it closes, if not what had it before. */
  finalFocus?: RefObject<HTMLElement | null>;
  children: ReactNode;
}): React.JSX.Element {
  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Backdrop className={styles.backdrop} />
        <Drawer.Viewport className={styles.viewport}>
          <Drawer.Popup className={styles.sheet} finalFocus={finalFocus}>
            <div className={styles.handle} aria-hidden="true" />
            <Drawer.Content className={styles.sheetContent}>
              <div className={styles.sheetHeader}>
                <Drawer.Title className={styles.sheetTitle}>
                  {title}
                </Drawer.Title>
                <Drawer.Close
                  className={clsx("clean-btn", styles.sheetClose)}
                  aria-label="Close settings"
                >
                  <X size={20} strokeWidth={1.8} aria-hidden="true" />
                </Drawer.Close>
              </div>
              {children}
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

function ReaderSettingsButton(): React.JSX.Element {
  // The desktop panel and the phone sheet have their own open states; the
  // button opens whichever fits the screen when it is pressed.
  const [open, setOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    // Move focus into the panel so arrow keys work on the slider right away
    panelRef.current?.querySelector<HTMLElement>("input, button")?.focus();
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) close(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close(true);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  const onClick = () => {
    if (window.matchMedia(PHONE_QUERY).matches) {
      setOpen(false);
      setSheetOpen(true);
    } else {
      setOpen((value) => !value);
    }
  };

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <button
        ref={buttonRef}
        type="button"
        className={clsx("clean-btn", "cpab-tap", styles.toggle)}
        aria-label="Reader settings"
        title="Reader settings"
        aria-haspopup="dialog"
        aria-expanded={open || sheetOpen}
        aria-controls={open ? panelId : undefined}
        onClick={onClick}
      >
        <Settings size={20} strokeWidth={1.8} aria-hidden="true" />
      </button>
      <div
        ref={panelRef}
        id={panelId}
        className={styles.panel}
        role="dialog"
        aria-label="Reader settings"
        hidden={!open}
      >
        <SettingsList />
      </div>
      <SettingsSheet title="Reader settings" open={sheetOpen} onOpenChange={setSheetOpen}>
        <SettingsList />
      </SettingsSheet>
    </div>
  );
}

/**
 * Navbar item registered as `custom-readerSettings` in
 * src/theme/NavbarItem/ComponentTypes.tsx. The same button shows in the navbar
 * on every screen size, next to search on phones, so it is one tap away while
 * reading. It is left out of the mobile drawer, where it would sit behind
 * "Back to main menu" on chapter pages.
 */
export default function ReaderSettingsNavbarItem({
  mobile = false,
}: {
  mobile?: boolean;
}): React.JSX.Element | null {
  // Only on book pages (the docs): the settings are about reading a chapter,
  // so the home page and the other pages outside the book have no gear.
  const onBookPage = useIsBookPage();
  return mobile || !onBookPage ? null : <ReaderSettingsButton />;
}
