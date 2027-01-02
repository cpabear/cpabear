import { type RefObject, useId } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { Type, X } from "lucide-react";

import PictureChoice from "@site/src/components/Practice/PictureChoice";
import { type Option, Segments } from "@site/src/components/Practice/Segments";
import { type ExamText, setExamText, useExamText } from "@site/src/components/Practice/settings";
import { TimerKind, TimerPace } from "@site/src/components/Practice/TimerOptions";
import { VIEWS } from "@site/src/components/Practice/views";
import {
  ASK_AI_FLAG,
  SettingsSheet,
  SwitchSetting,
  TextSizeSetting,
} from "@site/src/components/ReaderSettings";
import { useSmallScreen } from "../screen";
import styles from "./Settings.module.css";

/** The same two views as on the practice pages. The other one takes the place
 *  of this screen as soon as it is picked. */
function LayoutSetting({ onSwitchView }: { onSwitchView: () => void }) {
  const label = useId();
  return (
    <section className={styles.setting}>
      <h3 id={label} className={styles.label}>
        Layout
      </h3>
      <PictureChoice
        aria-labelledby={label}
        options={VIEWS}
        value="exam"
        onChange={(view) => view === "book" && onSwitchView()}
      />
      <p className={styles.hint}>
        Your test waits while you are in the study view. The exam view is not affiliated with or
        endorsed by the AICPA, NASBA, or Prometric.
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

const TEXT_STYLES: Option<ExamText>[] = [
  { value: "modern", label: "Modern" },
  { value: "classic", label: "Classic" },
];

function TextStyleSetting() {
  return (
    <section className={styles.setting} aria-label="Text style">
      <Segments
        icon={Type}
        label="Text style"
        options={TEXT_STYLES}
        value={useExamText()}
        onChange={setExamText}
      />
      <p className={styles.hint}>
        Classic is plainer and tighter, with buttons in capitals, for practice closer to exam day.
      </p>
    </section>
  );
}

/** Text size and Ask AI are the reader settings' own, and the same choice in both places. */
function SettingsList({ onSwitchView }: { onSwitchView: () => void }) {
  return (
    <div className={styles.list}>
      <LayoutSetting onSwitchView={onSwitchView} />
      <TimerSetting />
      <TextStyleSetting />
      <TextSizeSetting />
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
  /** Leaves for the study view. */
  onSwitchView: () => void;
  /** The gear that opens it. */
  gear: RefObject<HTMLButtonElement | null>;
}

/**
 * The exam view's settings: a dialog, or on a phone a sheet from the bottom of
 * the screen, like the reader settings in the chapters. It has the reader's own
 * color mode, and a change shows at once behind it.
 */
export function Settings({ open, onClose, onSwitchView, gear }: SettingsProps) {
  const small = useSmallScreen();
  const onOpenChange = (next: boolean) => {
    if (!next) onClose();
  };
  const list = <SettingsList onSwitchView={onSwitchView} />;
  if (small) {
    return (
      <SettingsSheet title="Settings" open={open} onOpenChange={onOpenChange} finalFocus={gear}>
        {list}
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
          {list}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
