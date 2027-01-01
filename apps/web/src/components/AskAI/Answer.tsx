import React, {
  Component,
  isValidElement,
  type ComponentType,
  type ErrorInfo,
  type ReactElement,
  type ReactNode,
} from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import Link from "@docusaurus/Link";
import { Check, X } from "lucide-react";
import JournalEntry from "@site/src/components/JournalEntry";
import FinancialStatement from "@site/src/components/FinancialStatement";
import SyntaxBreakdown from "@site/src/components/SyntaxBreakdown";
import rehypeSectionCodes from "@site/plugins/rehype-section-codes";
import type { ChoiceMarks } from "@cpabear/core/ask-ai/saved";
import styles from "./panel.module.css";

// An answer from Ask AI, in Markdown, set like the book: tables, math
// between double dollar signs (a single dollar sign is just a dollar sign),
// and `journal`, `statement`, and `breakdown` fences drawn with the book's own
// components. Links go only to the book's own pages.

/** A fence the model wrote wrongly is shown as plain text
 *  rather than breaking the answer. */
class Fallback extends Component<
  { text: string; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Shown as plain text; nothing to report.
  }

  render(): ReactNode {
    return this.state.failed ? (
      <pre className={styles.plainBlock}>{this.props.text}</pre>
    ) : (
      this.props.children
    );
  }
}

/** What draws each of the book's own fences. */
const BOOK_BLOCKS: Record<string, ComponentType<{ code: string }> | undefined> = {
  journal: JournalEntry,
  statement: FinancialStatement,
  breakdown: SyntaxBreakdown,
};

function codeOf(children: ReactNode): { lang: string | null; text: string } {
  const child = Array.isArray(children) ? children[0] : children;
  if (!isValidElement(child)) return { lang: null, text: "" };
  const props = (child as ReactElement<{ className?: string; children?: ReactNode }>).props;
  const lang = /language-(\w+)/.exec(props.className ?? "")?.[1] ?? null;
  const text = String(props.children ?? "").replace(/\n$/, "");
  return { lang, text };
}

type Position = { start?: { offset?: number }; end?: { offset?: number } };
type HastNode = {
  type: string;
  tagName?: string;
  position?: Position;
  children?: HastNode[];
};

/** The bold label a paragraph opens with, as the Markdown has it between
 *  its asterisks, or null. Read from the source by position, so it matches
 *  the keys of ChoiceMarks exactly. */
function openingLabel(node: HastNode | undefined, text: string): string | null {
  const first = node?.children?.[0];
  if (first?.type !== "element" || first.tagName !== "strong") return null;
  const start = first.position?.start?.offset;
  const end = first.position?.end?.offset;
  if (start === undefined || end === undefined) return null;
  const raw = text.slice(start, end);
  return raw.startsWith("**") && raw.endsWith("**") ? raw.slice(2, -2) : null;
}

export default function Answer({
  text,
  streaming,
  marks,
  onNavigate,
  newTab = false,
}: {
  text: string;
  /** While the answer is still arriving, a journal or statement may be
   *  half written, so it shows as plain text until the answer is done. */
  streaming: boolean;
  /** For an answer that explains each choice: each choice's paragraph gets
   *  a green check or a red x, and its bold label the same color. */
  marks?: ChoiceMarks | null;
  onNavigate?: () => void;
  /** Opens the answer's links in a new tab. */
  newTab?: boolean;
}): React.JSX.Element {
  const components: Components = {
    p({ node, children }) {
      const label = marks ? openingLabel(node as HastNode | undefined, text) : null;
      const mark = label !== null ? marks?.[label] : undefined;
      if (!mark) return <p>{children}</p>;
      return (
        <p className={styles.choiceItem} data-mark={mark}>
          <span
            className={styles.choiceMark}
            role="img"
            aria-label={mark === "right" ? "Correct choice:" : "Incorrect choice:"}
          >
            {mark === "right" ? (
              <Check strokeWidth={3.5} aria-hidden />
            ) : (
              <X strokeWidth={3.5} aria-hidden />
            )}
          </span>
          {children}
        </p>
      );
    },
    pre({ children }) {
      const { lang, text: code } = codeOf(children);
      const Block = lang && !streaming ? BOOK_BLOCKS[lang] : undefined;
      if (Block) {
        return (
          <Fallback key={code} text={code}>
            <div className={styles.bookBlock}>
              <Block code={code} />
            </div>
          </Fallback>
        );
      }
      return <pre className={styles.plainBlock}>{code || children}</pre>;
    },
    a({ href, children }) {
      if (href && href.startsWith("/") && !href.startsWith("//")) {
        return (
          <Link to={href} onClick={onNavigate} target={newTab ? "_blank" : undefined}>
            {children}
          </Link>
        );
      }
      return <>{children}</>;
    },
    table({ children }) {
      return (
        <div className={styles.tableWrap}>
          <table>{children}</table>
        </div>
      );
    },
    img() {
      return null;
    },
  };

  return (
    <div className={styles.answer}>
      <Markdown
        remarkPlugins={[remarkGfm, [remarkMath, { singleDollarTextMath: false }]]}
        rehypePlugins={[rehypeKatex, rehypeSectionCodes]}
        components={components}
      >
        {text}
      </Markdown>
    </div>
  );
}
