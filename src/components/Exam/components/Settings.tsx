import { type RefObject, useId } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";

import PictureChoice, { type Picture } from "@site/src/components/Practice/PictureChoice";
import { type ExamLook, setExamLook, useExamLook } from "@site/src/components/Practice/settings";
import { ExamThumbnail, TestThumbnail } from "@site/src/components/Practice/thumbnails";
import {
  ASK_AI_FLAG,
  SettingsSheet,
  SwitchSetting,
  TextSizeSetting,
} from "@site/src/components/ReaderSettings";
import { useSmallScreen } from "../screen";
import styles from "./Settings.module.css";

const LAYOUTS: Picture<ExamLook>[] = [
  { id: "book", name: "CPA Bear", about: "Simpler, with no clock", Thumbnail: TestThumbnail },
  { id: "exam", name: "CPA exam", about: "Like the real exam, with a clock", Thumbnail: ExamThumbnail },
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

/** Text size and Ask AI are the reader settings' own, and the same choice in both places. */
function SettingsList() {
  return (
    <div className={styles.list}>
      <LayoutSetting />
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
