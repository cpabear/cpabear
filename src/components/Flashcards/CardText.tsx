import React, { isValidElement, type ReactElement, type ReactNode } from "react";
import clsx from "clsx";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import JournalEntry from "@site/src/components/JournalEntry";
import FinancialStatement from "@site/src/components/FinancialStatement";
import styles from "./styles.module.css";

// A card's text, in the book's Markdown: tables, math between single dollar
// signs (an escaped \$ is a dollar sign, as in the chapters), and `journal`
// and `statement` fences drawn with the book's own components. The text takes
// the chapters' styles (.markdown) at the size of the part of the card it is
// in, which `className` sets on the wrapper.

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

export default function CardText({
  text,
  className,
}: {
  text: string;
  className?: string;
}): React.JSX.Element {
  return (
    <div className={className}>
      <div className={clsx("markdown", styles.text)}>
        <Markdown
          remarkPlugins={[remarkGfm, remarkMath]}
          rehypePlugins={[rehypeKatex]}
          components={components}
        >
          {text}
        </Markdown>
      </div>
    </div>
  );
}
