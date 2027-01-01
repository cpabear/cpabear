import React, { useId, useRef, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import clsx from "clsx";
import InfoTip from "@site/src/components/InfoTip";
import styles from "./pages.module.css";

// A setting that is one of a few choices, for the options on the practice pages
// and the exam view's settings.

export type Option<T extends string> = {
  value: T;
  label: string;
  /** What a short label stands for, for screen readers and on hover. */
  name?: string;
  icon?: LucideIcon;
};

/** A setting's name, after its icon. */
export function Name({ icon: Icon, children }: { icon?: LucideIcon; children: ReactNode }) {
  return (
    <>
      {Icon ? <Icon className={styles.settingIcon} aria-hidden /> : null}
      {children}
    </>
  );
}

/** One of a few choices, side by side on a gray track. */
export function Segments<T extends string>({
  icon,
  label,
  info,
  options,
  value,
  onChange,
  disabled = false,
  children,
}: {
  icon?: LucideIcon;
  label: string;
  /** What it does, in a popover beside its name. */
  info?: ReactNode;
  options: Option<T>[];
  value: T;
  onChange: (value: T, byPointer: boolean) => void;
  disabled?: boolean;
  /** Takes the place of the last choice's label while it is picked. */
  children?: ReactNode;
}) {
  const id = useId();
  const pointer = useRef(false);
  return (
    <div className={styles.setting} data-disabled={disabled ? "" : undefined}>
      <span className={styles.settingName}>
        <span id={id} className={styles.settingLabel}>
          <Name icon={icon}>{label}</Name>
        </span>
        {info ? (
          <InfoTip label={`About "${label}"`} className={styles.info}>
            {info}
          </InfoTip>
        ) : null}
      </span>
      <span className={styles.segments} role="radiogroup" aria-labelledby={id}>
        {options.map(({ value: option, label: text, name, icon: Icon }, i) => {
          const replaced = children && i === options.length - 1 && value === option;
          return (
            <span key={option} className={styles.segment}>
              <label
                title={name}
                className={clsx(replaced && styles.replaced)}
                onPointerDown={() => (pointer.current = true)}
              >
                <input
                  type="radio"
                  name={id}
                  checked={value === option}
                  disabled={disabled}
                  aria-label={name ? `${text}: ${name}` : undefined}
                  onChange={() => {
                    onChange(option, pointer.current);
                    pointer.current = false;
                  }}
                />
                <span>
                  {Icon ? <Icon aria-hidden /> : null}
                  {text}
                </span>
              </label>
              {replaced ? children : null}
            </span>
          );
        })}
      </span>
    </div>
  );
}
