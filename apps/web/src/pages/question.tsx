import React, { useEffect, useState, type FormEvent } from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";

// The /question page: finds a practice question by its ID and goes to it.
// A question's permanent link, /ref/MCQ-REG-00425, redirects here as
// /question?id=MCQ-REG-00425 (rules that plugins/book-refs.ts adds to
// _redirects). The build writes small lookup files, one per kind, exam
// section, and thousand, named for the ID without its last three digits
// (/questions/mcq-reg-00.json), mapping each ID, retired ones included, to
// its page and anchor. With no ID in the address, the page shows a box to
// type one into. IDs are matched in any case and with spaces for hyphens.

const QUESTION_ID = /^(MCQ|PRB|EX)-(FAR|AUD|REG|BAR|ISC|TCP)-\d{5}$/;

/** "mcq reg 425" or "mcq-reg-00425" as MCQ-REG-00425. */
function normalize(raw: string): string {
  const parts = raw.trim().toUpperCase().split(/[\s-]+/);
  if (parts.length === 3 && /^\d{1,5}$/.test(parts[2])) {
    parts[2] = parts[2].padStart(5, "0");
  }
  return parts.join("-");
}

type State =
  | { kind: "idle" }
  | { kind: "looking"; id: string }
  | { kind: "missing"; id: string }
  | { kind: "invalid"; id: string }
  | { kind: "error"; id: string };

async function find(id: string): Promise<string | null> {
  const response = await fetch(
    `/questions/${id.slice(0, -3).toLowerCase()}.json`,
  );
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const index = (await response.json()) as Record<string, string>;
  return index[id] ?? null;
}

export default function QuestionLookup(): React.JSX.Element {
  const [state, setState] = useState<State>({ kind: "idle" });
  const [input, setInput] = useState("");

  const go = (raw: string) => {
    const id = normalize(raw);
    if (!QUESTION_ID.test(id)) {
      setState({ kind: "invalid", id });
      return;
    }
    setState({ kind: "looking", id });
    find(id)
      .then((url) => {
        if (url) window.location.replace(url);
        else setState({ kind: "missing", id });
      })
      .catch(() => setState({ kind: "error", id }));
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") ?? window.location.hash.slice(1);
    if (id) {
      setInput(id);
      go(id);
    }
  }, []);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    go(input);
  };

  return (
    <Layout
      title="Find a question"
      description="Find a CPA Bear practice question by its ID."
    >
      <main className="container margin-vert--xl" style={{ maxWidth: 640 }}>
        <h1 style={{ fontSize: "2rem" }}>Find a question</h1>
        {state.kind === "looking" ? (
          <p>Finding question {state.id}...</p>
        ) : (
          <>
            <p>
              Every practice question has an ID, such as{" "}
              <code>MCQ-REG-00425</code>, shown under its label. Type one to go
              to it.
            </p>
            <form onSubmit={onSubmit} style={{ display: "flex", gap: "0.5rem" }}>
              <input
                aria-label="Question ID"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="MCQ-REG-00425"
                autoComplete="off"
                spellCheck={false}
                style={{
                  flex: 1,
                  padding: "0.5rem 0.75rem",
                  border: "1px solid var(--ifm-color-emphasis-400)",
                  borderRadius: "0.375rem",
                  background: "var(--ifm-background-color)",
                  color: "var(--ifm-font-color-base)",
                  font: "inherit",
                }}
              />
              {/* Filled like the site's other main buttons. */}
              <button
                type="submit"
                style={{
                  minWidth: "4rem",
                  border: 0,
                  borderRadius: "0.375rem",
                  background: "var(--cpab-link-accent)",
                  color: "var(--cpab-on-green)",
                  font: "500 0.9375rem var(--ifm-font-family-base)",
                  cursor: "pointer",
                }}
              >
                Go
              </button>
            </form>
            {state.kind === "invalid" ? (
              <p className="margin-top--md">
                "{state.id}" is not a question ID. An ID is MCQ, PRB, or EX,
                then the exam section and a five-digit number, such as
                MCQ-REG-00425. Simulations (TBS) cannot be looked up here yet.
              </p>
            ) : null}
            {state.kind === "missing" ? (
              <p className="margin-top--md">
                No question has the ID {state.id}. Check it against the
                question, or start from the <Link to="/">home page</Link>.
              </p>
            ) : null}
            {state.kind === "error" ? (
              <p className="margin-top--md">
                The question index could not be loaded. Check your connection
                and try again.
              </p>
            ) : null}
          </>
        )}
      </main>
    </Layout>
  );
}
