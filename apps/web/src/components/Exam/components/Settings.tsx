import { type RefObject, useId } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";

import PictureChoice, { type Picture } from "@site/src/components/Practice/PictureChoice";
import {
  type ExamLook,
  setExamLook,
  showExamTool,
  useExamLook,
  useExamTools,
} from "@site/src/components/Practice/settings";
import { ExamThumbnail, TestThumbnail } from "@site/src/components/Practice/thumbnails";
import { TimerKind, TimerPace } from "@site/src/components/Practice/TimerOptions";
import {
  ASK_AI_FLAG,
  SettingsSheet,
  SwitchSetting,
  TextSizeSetting,
} from "@site/src/components/ReaderSettings";
import Switch from "@site/src/components/Switch";
import { useSmallScreen } from "../screen";
import styles from "./Settings.module.css";
import { TOOLS } from "./tools";

const LAYOUTS: Picture<ExamLook>[] = [
  { id: "exam", name: "CPA exam", about: "Laid out like the real exam", Thumbnail: ExamThumbnail },
  { id: "book", name: "CPA Bear", about: "Simpler, with one bar at the top", Thumbnail: TestThumbnail },
];

function LayoutSetting() {
  const label = useId();
  return (
    <section className={styles.setting}>
      <h3 id={label} className={styles.label}>
        Layout
      </h3>
      <PictureChoice
        aria-labelledby={label}
        options={LAYOUTS}
        value={useExamLook()}
        onChange={setExamLook}
      />
      <p className={styles.hint}>
        Your answers stay as they are. Neither layout is affiliated with or endorsed by the AICPA,
        NASBA, or Prometric.
      </p>
    </section>
  );
}

/** The same choices as on the practice pages. */
function TimerSetting() {
  return (
    <section className={styles.setting} aria-label="Timer">
      <TimerKind />
      <TimerPace />
    </section>
  );
}

/** Which tools the bar shows. The CPA exam's look keeps all of its own, like the
 *  exam; the option stays in its place there, so that nothing moves under the
 *  reader who is trying the layouts. */
function ToolsSetting() {
  const label = useId();
  const hint = useId();
  const all = useExamLook() === "exam";
  const isShown = useExamTools();
  const small = useSmallScreen();
  return (
    <section className={styles.setting}>
      <h3 id={label} className={styles.label}>
        Tools
      </h3>
      <div role="group" aria-labelledby={label} aria-describedby={hint} className={styles.tools}>
        {TOOLS.filter(({ id }) => !small || id !== "spreadsheet").map(({ id, name, Icon }) => (
          <label key={id} className={styles.tool} data-disabled={all || undefined}>
            <Icon aria-hidden />
            <span>{name}</span>
            <Switch
              on={all || isShown(id)}
              onChange={(on) => showExamTool(id, on)}
              disabled={all}
            />
          </label>
        ))}
      </div>
      <p id={hint} className={styles.hint}>
        {all
          ? "The CPA exam layout always shows them all."
          : "Turn off the ones you do not want in the bar."}
      </p>
    </section>
  );
}

/** Text size and Ask AI are the reader settings' own, and the same choice in both places. */
function SettingsList() {
  return (
    <div className={styles.list}>
      <LayoutSetting />
      <TimerSetting />
      <TextSizeSetting />
      <ToolsSetting />
      <SwitchSetting
        flag={ASK_AI_FLAG}
        label="Ask AI"
        description="Turn off to hide the Ask AI buttons across the site."
      />
    </div>
  );
}

interface SettingsProps {
  open: boolean;
  onClose: () => void;
  /** The gear that opens it, which is another button once the layout changes. */
  gear: RefObject<HTMLButtonElement | null>;
}

/**
 * The exam view's settings: a dialog, or on a phone a sheet from the bottom of
 * the screen, like the reader settings in the chapters. It is the same in both
 * looks, and a change shows at once behind it.
 */
export function Settings({ open, onClose, gear }: SettingsProps) {
  const small = useSmallScreen();
  const onOpenChange = (next: boolean) => {
    if (!next) onClose();
  };
  if (small) {
    return (
      <SettingsSheet title="Settings" open={open} onOpenChange={onOpenChange} finalFocus={gear}>
        <SettingsList />
      </SettingsSheet>
    );
  }
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className={styles.backdrop} />
        <Dialog.Popup className={styles.dialog} finalFocus={gear}>
          <div className={styles.header}>
            <Dialog.Title className={styles.title}>Settings</Dialog.Title>
            <Dialog.Close className={styles.close} aria-label="Close settings">
              <X aria-hidden />
            </Dialog.Close>
          </div>
          <SettingsList />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
