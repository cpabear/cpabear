// The editor of a runnable query, which takes the place of the code that the
// page came with once the block is near the screen. It loads apart from the
// page (see index.tsx).

import { useEffect, useRef, type RefObject } from "react";
import { acceptCompletion, autocompletion, closeBrackets, closeBracketsKeymap, closeCompletion, completionKeymap } from "@codemirror/autocomplete";
import { defaultKeymap, history, historyKeymap } from "@codemirror/commands";
import { sql } from "@codemirror/lang-sql";
import { bracketMatching, syntaxHighlighting } from "@codemirror/language";
import { EditorState, Prec } from "@codemirror/state";
import { drawSelection, EditorView, highlightSpecialChars, keymap, lineNumbers } from "@codemirror/view";

import { dialect, highlighter } from "./language";

export type EditorHandle = {
  text(): string;
  replace(text: string): void;
};

export default function Editor({
  code,
  schema,
  label,
  handle,
  onRun,
}: {
  /** What it starts with. Later changes of this do nothing. */
  code: string;
  /** The tables and their columns, which it offers as the reader types. */
  schema: Record<string, string[]>;
  label: string;
  handle: RefObject<EditorHandle | null>;
  onRun(): void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const run = useRef(onRun);
  useEffect(() => {
    run.current = onRun;
  });

  useEffect(() => {
    const view = new EditorView({
      parent: host.current!,
      state: EditorState.create({
        doc: code,
        extensions: [
          lineNumbers(),
          highlightSpecialChars(),
          history(),
          drawSelection(),
          bracketMatching(),
          closeBrackets(),
          syntaxHighlighting(highlighter),
          sql({ dialect, schema, upperCaseKeywords: true }),
          // Enter is always a new line, and Tab takes a suggestion, or else
          // leaves the editor, so the keyboard is never caught in it.
          autocompletion({ icons: false, defaultKeymap: false }),
          Prec.highest(
            keymap.of([
              { key: "Mod-Enter", run: (view) => (closeCompletion(view), run.current(), true) },
              { key: "Tab", run: acceptCompletion },
            ]),
          ),
          keymap.of([
            ...closeBracketsKeymap,
            ...completionKeymap.filter(({ key }) => key !== "Enter"),
            ...defaultKeymap,
            ...historyKeymap,
          ]),
          EditorView.contentAttributes.of({
            "aria-label": label,
            autocapitalize: "off",
            autocorrect: "off",
            spellcheck: "false",
          }),
        ],
      }),
    });
    handle.current = {
      text: () => view.state.doc.toString(),
      replace: (text) =>
        view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: text }, selection: { anchor: 0 } }),
    };
    return () => {
      handle.current = null;
      view.destroy();
    };
    // The editor is made once, and keeps what the reader writes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={host} />;
}
