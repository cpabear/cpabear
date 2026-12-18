import React, { useEffect, useMemo, useRef, useState } from "react";
import Head from "@docusaurus/Head";
import Layout from "@theme/Layout";
import { Check, ChevronLeft, ChevronRight, Copy, X } from "lucide-react";
import type { Bear } from "@site/plugins/bear-gallery";
import styles from "./styles.module.css";

// The bear illustrations in brand/bears, for browsing while working on the
// book (/dev/bears). plugins/bear-gallery.ts reads the files and adds this
// page.

// The illustration the logo is drawn from (the site shows its 3D version)
const SITE_LOGO = "213";

type Backdrop = "page" | "light" | "dark";

const BACKDROPS: { value: Backdrop; label: string }[] = [
  { value: "page", label: "Page" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

const SIZES = [32, 64, 128, 192];

// The sizes a mark is seen at as a favicon, avatar, or navbar logo
const SMALL_SIZES = [16, 24, 32, 48];

function Art({
  bear,
  size,
  backdrop,
}: {
  bear: Bear;
  size: number;
  backdrop: Backdrop;
}) {
  return (
    <span
      className={styles.art}
      data-backdrop={backdrop}
      style={{ width: size, height: size }}
      dangerouslySetInnerHTML={{ __html: bear.svg }}
    />
  );
}

/** Segments on a gray track, the current one raised. The illustration
 *  styles page (src/components/IllustrationStyles) uses it too. */
export function Segmented<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className={styles.control}>
      <span className={styles.controlLabel}>{label}</span>
      <div className={styles.segmented} role="group" aria-label={label}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={styles.segment}
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Detail({
  bear,
  onClose,
  onStep,
}: {
  bear: Bear;
  onClose: () => void;
  onStep: (by: number) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const filePath = `brand/bears/${bear.file}`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  useEffect(() => setCopied(false), [bear]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") onStep(-1);
      if (event.key === "ArrowRight") onStep(1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onStep]);

  const copy = async () => {
    await navigator.clipboard.writeText(filePath);
    setCopied(true);
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={`Bear ${bear.number}, ${bear.name.replace(/-/g, " ")}`}
      onClose={onClose}
      onClick={(event) => {
        // A click on the dimmed backdrop lands on the dialog itself
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
    >
      <div className={styles.dialogBody}>
        <div className={styles.dialogHeader}>
          <h2 className={styles.dialogTitle}>
            <span className={styles.number}>{bear.number}</span>{" "}
            {bear.name.replace(/-/g, " ")}
            {bear.number === SITE_LOGO && (
              <span className={styles.badge}>Site logo</span>
            )}
          </h2>
          <div className={styles.dialogActions}>
            <button
              type="button"
              className={styles.iconButton}
              aria-label="Previous"
              title="Previous (Left arrow)"
              onClick={() => onStep(-1)}
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              className={styles.iconButton}
              aria-label="Next"
              title="Next (Right arrow)"
              onClick={() => onStep(1)}
            >
              <ChevronRight />
            </button>
            <button
              type="button"
              className={styles.iconButton}
              aria-label="Close"
              title="Close (Esc)"
              onClick={() => dialogRef.current?.close()}
            >
              <X />
            </button>
          </div>
        </div>

        <div className={styles.previews}>
          {(["light", "dark"] as const).map((backdrop) => (
            <div key={backdrop} className={styles.preview} data-backdrop={backdrop}>
              <Art bear={bear} size={256} backdrop={backdrop} />
              <div className={styles.smalls}>
                {SMALL_SIZES.map((size) => (
                  <figure key={size} className={styles.small}>
                    <Art bear={bear} size={size} backdrop={backdrop} />
                    <figcaption>{size}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.path}>
          <code>{filePath}</code>
          <button type="button" className={styles.textButton} onClick={copy}>
            {copied ? <Check /> : <Copy />}
            {copied ? "Copied" : "Copy path"}
          </button>
        </div>
      </div>
    </dialog>
  );
}

export default function BearGallery({
  bears,
}: {
  bears: Bear[];
}): React.JSX.Element {
  const [query, setQuery] = useState("");
  const [backdrop, setBackdrop] = useState<Backdrop>("page");
  const [size, setSize] = useState(128);
  const [open, setOpen] = useState<string | null>(null);

  const shown = useMemo(() => {
    const words = query.toLowerCase().split(/[\s-]+/).filter(Boolean);
    if (!words.length) return bears;
    return bears.filter((bear) => {
      const text = `${bear.number} ${Number(bear.number)} ${bear.name}`;
      return words.every((word) => text.includes(word));
    });
  }, [bears, query]);

  const openIndex = shown.findIndex((bear) => bear.file === open);
  const openBear = openIndex >= 0 ? shown[openIndex] : null;
  const step = (by: number) => {
    if (openIndex < 0) return;
    const next = (openIndex + by + shown.length) % shown.length;
    setOpen(shown[next].file);
  };

  return (
    <Layout title="Bear illustrations">
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main className={styles.page} data-pagefind-ignore="all">
        <header className={styles.header}>
          <h1 className={styles.title}>Bear illustrations</h1>
          <p className={styles.lede}>
            The {bears.length} illustrations in <code>brand/bears</code>, each
            one shape in a single color. Click one to see it larger and at
            favicon sizes.
          </p>
        </header>

        <div className={styles.controls}>
          <input
            type="search"
            className={styles.filter}
            placeholder="Filter by number or name"
            aria-label="Filter by number or name"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <Segmented
            label="Background"
            options={BACKDROPS}
            value={backdrop}
            onChange={setBackdrop}
          />
          <Segmented
            label="Size"
            options={SIZES.map((value) => ({ value, label: String(value) }))}
            value={size}
            onChange={setSize}
          />
          <span className={styles.count}>
            {shown.length === bears.length
              ? `${bears.length} illustrations`
              : `${shown.length} of ${bears.length}`}
          </span>
        </div>

        <ul
          className={styles.grid}
          data-backdrop={backdrop}
          style={{ "--tile": `${Math.max(size, 96)}px` } as React.CSSProperties}
        >
          {shown.map((bear) => (
            <li key={bear.file}>
              <button
                type="button"
                className={styles.tile}
                data-backdrop={backdrop}
                onClick={() => setOpen(bear.file)}
              >
                <span className={styles.tileArt}>
                  <Art bear={bear} size={size} backdrop={backdrop} />
                </span>
                <span className={styles.caption}>
                  <span className={styles.number}>{bear.number}</span>{" "}
                  {bear.name.replace(/-/g, " ")}
                </span>
                {bear.number === SITE_LOGO && (
                  <span className={styles.badge}>Site logo</span>
                )}
              </button>
            </li>
          ))}
        </ul>
        {!shown.length && <p className={styles.empty}>No illustrations match.</p>}

        {openBear && (
          <Detail
            bear={openBear}
            onClose={() => setOpen(null)}
            onStep={step}
          />
        )}
      </main>
    </Layout>
  );
}
