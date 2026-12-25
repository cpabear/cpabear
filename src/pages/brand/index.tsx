import React, { useEffect, useRef, useState, type CSSProperties } from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import { useBaseUrlUtils } from "@docusaurus/useBaseUrl";
import { Check, Copy, Download, X } from "lucide-react";
import SectionCode from "@site/src/components/SectionCode";
import Wordmark from "@site/src/components/Wordmark";
import styles from "./brand.module.css";

// The brand guidelines (/brand), linked in the footer: how to write the
// name, show the logo, and use the colors, type, and bears. It is the public
// side of DESIGN.md, so keep the two in step, and keep what it says about
// permission in step with /license. The profile pictures in brand/ are left
// out while they show the earlier logo.

const ISSUES = "https://github.com/cpabear/cpabear/issues";

const DESIGN = "https://github.com/cpabear/cpabear/blob/main/DESIGN.md#3d-bears";

const DESCRIPTION =
  "CPA Bear is a free, open-source textbook and practice environment for all six sections of the CPA Exam.";
const CREDIT = "CPA Bear (cpabear.com), licensed under CC BY-NC 4.0";

type Backdrop = "light" | "dark";

/** The logo's files, each shown on the page as the file itself. The brown
    bear is the logo; the other three are its variations. */
const LOGO = {
  brown: {
    light: "cpa-bear-logo-3d",
    dark: "cpa-bear-logo-3d-dark",
    type: "webp",
    width: 894,
    height: 904,
  },
  flat: {
    light: "cpa-bear-logo",
    dark: "cpa-bear-logo-white",
    type: "svg",
    width: 300,
    height: 296,
  },
  polar: {
    // Light fur and bright colors: one file reads on both
    light: "cpa-bear-logo-polar-bear",
    dark: "cpa-bear-logo-polar-bear",
    type: "webp",
    width: 865,
    height: 951,
  },
  panda: {
    light: "cpa-bear-logo-panda",
    dark: "cpa-bear-logo-panda-dark",
    type: "webp",
    width: 958,
    height: 913,
  },
  black: {
    light: "cpa-bear-logo-black-bear",
    dark: "cpa-bear-logo-black-bear-dark",
    type: "webp",
    width: 885,
    height: 909,
  },
} as const;

type Version = keyof typeof LOGO;

const logoPath = (file: string, type: string) => `/img/brand/${file}.${type}`;

const LOGO_VERSIONS: { name: string; version: Version; raster: "WebP" | "PNG" }[] = [
  { name: "Full color", version: "brown", raster: "WebP" },
  { name: "One color", version: "flat", raster: "PNG" },
];

const VARIATIONS: { name: string; version: Version; raster: "WebP" }[] = [
  { name: "Polar bear on skis", version: "polar", raster: "WebP" },
  { name: "Panda on a bamboo stalk", version: "panda", raster: "WebP" },
  { name: "Black bear on a hoverboard", version: "black", raster: "WebP" },
];

const MISUSES: {
  caption: string;
  backdrop?: Backdrop;
  version?: Version;
  className?: string;
}[] = [
  { caption: "Do not stretch or squash it.", className: styles.stretched },
  { caption: "Do not tilt or flip it. The bear flies to the right.", className: styles.flipped },
  { caption: "Do not recolor the full-color bear.", className: styles.recolored },
  { caption: "Do not add shadows, outlines, or glows.", className: styles.shadowed },
  { caption: "Do not set it on a busy background.", className: styles.busy },
  {
    caption: "Do not put a dark logo on a dark background.",
    backdrop: "dark",
    version: "flat",
  },
];

interface Color {
  name: string;
  use: string;
  /** The values in light and dark mode, from src/css/custom.css */
  light: string;
  dark: string;
}

const MAIN_COLORS: Color[] = [
  { name: "Green", use: "Links and other colored text", light: "#008940", dark: "#30c162" },
  { name: "Bright green", use: "Buttons, lines, and shapes", light: "#00ab4f", dark: "#30c162" },
  { name: "Lemon", use: "Highlights, always under dark text", light: "#fef925", dark: "#f1eb00" },
  { name: "Text", use: "Body text and headings", light: "#1c1e21", dark: "#f0f0f0" },
  { name: "Page", use: "The background", light: "#ffffff", dark: "#1b1b1d" },
];

/** Bears from the home page's hero, with their widths at 180px tall. */
const BEARS = [
  { file: "bicycle", width: 120 },
  { file: "camera", width: 134 },
  { file: "knitting", width: 155 },
  { file: "lantern", width: 140 },
  { file: "fishing", width: 183 },
  { file: "birthday-cake", width: 129 },
];

/** Text that copies itself when clicked, with an icon that says so. */
function CopyButton({
  text,
  label,
  className,
  children,
}: {
  text: string;
  /** What a screen reader calls it, such as "Copy #008940" */
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return; // No clipboard access: the text is on the page to select
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      className={clsx(styles.copy, className)}
      aria-label={copied ? "Copied" : label}
      onClick={copy}
    >
      {children}
      {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
    </button>
  );
}

function Logo({
  version = "brown",
  backdrop = "light",
  alt = "",
  className,
}: {
  version?: Version;
  backdrop?: Backdrop;
  alt?: string;
  className?: string;
}) {
  const { withBaseUrl } = useBaseUrlUtils();
  const { type, width, height, [backdrop]: file } = LOGO[version];
  return (
    <img
      className={clsx(styles.logo, className)}
      src={withBaseUrl(logoPath(file, type))}
      width={width}
      height={height}
      alt={alt}
      draggable={false}
    />
  );
}

/** Versions of the logo, each on a light and a dark page with its files. */
function LogoFiles({
  versions,
}: {
  versions: { name: string; version: Version; raster: "WebP" | "PNG" }[];
}) {
  const { withBaseUrl } = useBaseUrlUtils();
  return (
    <ul className={styles.logos}>
      {versions.flatMap(({ name, version, raster }) =>
        (["light", "dark"] as const).map((backdrop) => {
          const file = LOGO[version][backdrop];
          const label = `${name}, on ${backdrop}`;
          return (
            <li key={label}>
              <div className={styles.panel} data-backdrop={backdrop}>
                <Logo version={version} backdrop={backdrop} alt={`The CPA Bear logo: ${name.toLowerCase()}`} />
              </div>
              <div className={styles.caption}>
                <span>{label}</span>
                <span className={styles.files}>
                  {["SVG", raster].map((format) => (
                    <a
                      key={format}
                      href={withBaseUrl(logoPath(file, format.toLowerCase()))}
                      download={`${file}.${format.toLowerCase()}`}
                      aria-label={`Download ${label.toLowerCase()}, ${format}`}
                    >
                      <Download aria-hidden />
                      {format}
                    </a>
                  ))}
                </span>
              </div>
            </li>
          );
        }),
      )}
    </ul>
  );
}

/** The logo with the wordmark beside it, as in the navbar. */
function Lockup({ backdrop }: { backdrop: Backdrop }) {
  return (
    <span className={styles.lockup}>
      <Logo backdrop={backdrop} className={styles.lockupLogo} />
      <Wordmark className={styles.lockupName} />
    </span>
  );
}

function Swatches({ colors }: { colors: Color[] }) {
  return (
    <ul
      className={styles.swatches}
      style={{ "--columns": colors.length } as CSSProperties}
    >
      {colors.map((color) => (
        <li key={color.name}>
          <span
            className={styles.swatch}
            style={{ "--light": color.light, "--dark": color.dark } as CSSProperties}
            aria-hidden
          />
          <span className={styles.swatchName}>{color.name}</span>
          <span className={styles.quiet}>{color.use}</span>
          {(["light", "dark"] as const).map((mode) => (
            <span key={mode} className={styles.value}>
              <span className={styles.quiet}>{mode === "light" ? "Light" : "Dark"}</span>
              <CopyButton
                text={color[mode]}
                label={`Copy ${color[mode]}, ${color.name} in ${mode} mode`}
                className={styles.hex}
              >
                {color[mode]}
              </CopyButton>
            </span>
          ))}
        </li>
      ))}
    </ul>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <h2 id={id} className={styles.heading}>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function Brand(): React.JSX.Element {
  const { withBaseUrl } = useBaseUrlUtils();
  return (
    <Layout
      title="Brand guidelines"
      description="How to write the CPA Bear name, show its logo, and use its colors, typefaces, and bear illustrations."
    >
      <main className={styles.page}>
        <header>
          <h1 className={styles.title}>Brand guidelines</h1>
          <p className={styles.lead}>
            How to write the CPA Bear name, show its logo, and use its colors,
            typefaces, and bears, for anyone who writes about the book, shares
            it, or helps make it.
          </p>
        </header>

        <Section id="permission" title="What you may use">
          <p>
            The name, the logo, and the bear illustrations are not covered by
            the <Link to="/license">licenses</Link> on the code and the book's
            content.
          </p>
          <dl className={styles.terms}>
            <div>
              <dt>Go ahead</dt>
              <dd>
                Write the name to refer to the book, link to cpabear.com, and
                credit CPA Bear when you share or adapt its content under the
                license.
              </dd>
            </div>
            <div>
              <dt>Ask first</dt>
              <dd>
                Show the logo or a bear, or use the name on a product, course,
                event, or account of your own.{" "}
                <Link href={ISSUES}>Open an issue on GitHub</Link> and say where
                it would appear.
              </dd>
            </div>
            <div>
              <dt>Please do not</dt>
              <dd>
                Suggest that CPA Bear made, sponsors, or endorses something it
                does not, or use a name or logo that readers could mistake for
                CPA Bear's.
              </dd>
            </div>
          </dl>
        </Section>

        <Section id="name" title="Name">
          <p>
            In a sentence, the name is <strong>CPA Bear</strong>: two words,
            with CPA in capitals and a capital B. Do not run it together
            (CPABear), set it in all capitals (CPA BEAR), or shorten it to "the
            Bear". Only the wordmark that goes with the logo is one word in
            capitals, and only the web address, cpabear.com, is one lowercase
            word.
          </p>
          <dl className={styles.phrases}>
            <div>
              <dt>To describe it</dt>
              <dd>
                <CopyButton text={DESCRIPTION} label={`Copy: ${DESCRIPTION}`} className={styles.phrase}>
                  <span>{DESCRIPTION}</span>
                </CopyButton>
              </dd>
            </div>
            <div>
              <dt>To credit its content</dt>
              <dd>
                <CopyButton text={CREDIT} label={`Copy: ${CREDIT}`} className={styles.phrase}>
                  <span>{CREDIT}</span>
                </CopyButton>
                <p className={styles.quiet}>
                  Link to the{" "}
                  <Link href="https://creativecommons.org/licenses/by-nc/4.0/">license</Link>, and
                  say so if you changed anything.
                </p>
              </dd>
            </div>
          </dl>
        </Section>

        <Section id="logo" title="Logo">
          <p>
            The logo is a brown bear in a witch's hat riding a broomstick. Use
            the full-color bear wherever color is available, and the one-color
            bear where it is not, such as a stamp or a single-color print. The
            SVG files stay sharp at any size.
          </p>
          <LogoFiles versions={LOGO_VERSIONS} />
          <p>
            On a dark background, use the full-color bear made for it, whose hat
            has a light rim. The one-color bear may be near-black, white, or the
            color of the text around it.
          </p>

          <h3 className={styles.subheading}>Variations</h3>
          <p>
            Three more bears fly with the brown bear, each with its own ride and
            headwear. The brown bear is the primary logo: use it wherever the
            logo appears once, and wherever people meet CPA Bear for the first
            time. Use the others beside it, or for variety where it already
            appears.
          </p>
          <LogoFiles versions={VARIATIONS} />
          <p>
            The panda and the black bear have a light rim on their dark fur for
            dark backgrounds. The polar bear's file works on both.
          </p>

          <h3 className={styles.subheading}>With the wordmark</h3>
          <p>
            With the logo, the name is one word in capitals, in{" "}
            <Link href="https://fonts.google.com/specimen/Archivo">Archivo</Link> at weight 500
            with open letter spacing, 7% of the type size. Beside the bear, its type size is 45% of
            the bear's height, and the gap between them is 20%.
          </p>
          <div className={styles.pair}>
            <div className={styles.panel} data-backdrop="light">
              <Lockup backdrop="light" />
            </div>
            <div className={styles.panel} data-backdrop="dark">
              <Lockup backdrop="dark" />
            </div>
          </div>

          <h3 className={styles.subheading}>Space and size</h3>
          <div className={styles.pair}>
            <div>
              <div className={styles.panel} data-backdrop="light">
                <span className={styles.clearSpace}>
                  <Logo />
                </span>
              </div>
              <p className={styles.note}>
                Keep a quarter of the bear's height clear on every side.
              </p>
            </div>
            <div>
              <div className={styles.panel} data-backdrop="light">
                <span className={styles.sizes}>
                  <span>
                    <Logo className={styles.smallest3d} />
                    32px
                  </span>
                  <span>
                    <Logo version="flat" className={styles.smallestFlat} />
                    24px
                  </span>
                </span>
              </div>
              <p className={styles.note}>
                Show the full-color bear at least 32 pixels tall, and the
                one-color bear at least 24. Only the site's icon in a browser
                tab is smaller.
              </p>
            </div>
          </div>

          <h3 className={styles.subheading}>What to avoid</h3>
          <ul className={styles.misuses}>
            {MISUSES.map(({ caption, backdrop = "light", version = "brown", className }) => (
              <li key={caption}>
                <div className={clsx(styles.panel, className)} data-backdrop={backdrop}>
                  {/* Always the file for a light page: the last one shows why */}
                  <Logo version={version} />
                </div>
                <p className={clsx(styles.note, styles.avoid)}>
                  <X aria-hidden />
                  <span>{caption}</span>
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="colors" title="Colors">
          <p>
            The palette is called Glacier. The page and its text are neutral,
            and color marks meaning: a link, a highlight, a right or wrong
            answer. Each color has a value for light backgrounds and one for
            dark. Click a value to copy it.
          </p>
          <Swatches colors={MAIN_COLORS} />
          <p>
            Bright green is too pale for text on white, so keep it for shapes.
            Text on lemon is always dark ({MAIN_COLORS[3].light}), in dark mode
            too.
          </p>
        </Section>

        <Section id="type" title="Typefaces">
          <p>
            Two open-source typefaces, and a third for the wordmark and the exam
            sections' codes, all free to use under the SIL Open Font License.
          </p>
          <div className={styles.pair}>
            <div>
              <p className={clsx(styles.specimen, styles.sans)}>Debits on the left</p>
              <p className={styles.note}>
                <Link href="https://rsms.me/inter/">Inter</Link>, for headings,
                labels, buttons, and anything else that is not the text of a
                chapter. Headings are at weight 600, never heavier.
              </p>
            </div>
            <div>
              <p className={clsx(styles.specimen, styles.serif)}>Credits on the right</p>
              <p className={styles.note}>
                <Link href="https://fonts.google.com/specimen/Source+Serif+4">
                  Source Serif 4
                </Link>
                , for the text of the chapters and anything else meant to be
                read at length.
              </p>
            </div>
          </div>
          <p>
            The six sections' codes, such as <SectionCode>FAR</SectionCode> and{" "}
            <SectionCode>AUD</SectionCode>, are always in{" "}
            <Link href="https://fonts.google.com/specimen/Archivo">Archivo</Link> Expanded, at the
            size and weight of the text around them. The wordmark is in Archivo too, at its
            normal width. Nothing else is.
          </p>
          <p>
            Write labels in sentence case with normal letter spacing. Capitals
            are for names that have them, such as <SectionCode>FAR</SectionCode> and CPA, not for emphasis.
          </p>
        </Section>

        <Section id="bears" title="Bears">
          <p>
            Brown bears, polar bears, and giant pandas appear across the site,
            each doing one thing with one prop. They are grown bears, calm or
            quietly happy, in soft light on a clear background.
          </p>
          <ul className={styles.bears}>
            {BEARS.map(({ file, width }) => (
              <li key={file}>
                <img
                  src={withBaseUrl(`/img/home/marquee/bear-${file}.webp`)}
                  width={width}
                  height={180}
                  alt=""
                  loading="lazy"
                  draggable={false}
                />
              </li>
            ))}
          </ul>
          <p>
            They illustrate the book, and only the flying bears above are its
            logo. Do not redraw them, add to them, or make new ones to stand for
            CPA Bear. New bears for the site itself follow the look described in
            the <Link href={DESIGN}>design reference</Link>.
          </p>
        </Section>

        <Section id="questions" title="Questions">
          <p>
            If something here does not cover your case,{" "}
            <Link href={ISSUES}>ask on GitHub</Link>. For the code and the
            book's content, see the <Link to="/license">license page</Link>.
          </p>
        </Section>
      </main>
    </Layout>
  );
}
