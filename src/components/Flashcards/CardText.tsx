import React, { isValidElement, type ReactElement, type ReactNode } from "react";
import clsx from "clsx";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import JournalEntry from "@site/src/components/JournalEntry";
import FinancialStatement from "@site/src/components/FinancialStatement";
import styles from "./study.module.css";

// A card's text, in the book's Markdown: tables, math between single dollar
// signs (an escaped \$ is a dollar sign, as in the chapters), and `journal`
// and `statement` fences drawn with the book's own components. The text takes
// the chapters' styles (.markdown), in one of four settings (settingOf), or
// small, for the question over its answer.

function codeOf(children: ReactNode): { lang: string | null; text: string } {
  const child = Array.isArray(children) ? children[0] : children;
  if (!isValidElement(child)) return { lang: null, text: "" };
  const props = (child as ReactElement<{ className?: string; children?: ReactNode }>).props;
  const lang = /language-(\w+)/.exec(props.className ?? "")?.[1] ?? null;
  return { lang, text: String(props.children ?? "").replace(/\n$/, "") };
}

const components: Components = {
  pre({ children }) {
    const { lang, text } = codeOf(children);
    if (lang === "journal") return <JournalEntry code={text} />;
    if (lang === "statement") return <FinancialStatement code={text} />;
    return <pre>{text || children}</pre>;
  },
  table({ children }) {
    return (
      <div className={styles.tableWrap}>
        <table>{children}</table>
      </div>
    );
  },
  a({ href, children }) {
    return href ? (
      <a href={href} target="_blank" rel="noopener">
        {children}
      </a>
    ) : (
      <>{children}</>
    );
  },
  img() {
    return null;
  },
};

type Setting = "large" | "long" | "figure" | "prose";

/** Past this many characters, text set large would fill a phone. */
const LONG = 200;

/** Most cards are a few lines, set large and centered. A longer one is set at
 *  the chapters' size on phones, so it and the question over it fit the
 *  screen. One with an entry, a table, or a formula of its own is a "figure":
 *  at the chapters' size, still centered. A list reads as in a chapter: at its
 *  size, from the left. */
export function settingOf(text: string): Setting {
  const words = text.replace(/^```[\s\S]*?^```/gm, "").replace(/^\s*\|.*$/gm, "");
  if (/^\s*([-*]|\d+\.)\s/m.test(words)) return "prose";
  if (words !== text || text.includes("$$")) return "figure";
  return text.length > LONG ? "long" : "large";
}

export default function CardText({
  text,
  setting = settingOf(text),
  centered = setting !== "prose",
}: {
  text: string;
  setting?: Setting | "small";
  centered?: boolean;
}): React.JSX.Element {
  return (
    <div
      className={clsx("markdown", styles.text)}
      data-setting={setting}
      data-centered={centered ? "" : undefined}
    >
      <Markdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={components}
      >
        {text}
      </Markdown>
    </div>
  );
}
