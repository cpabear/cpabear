import React, { useEffect, useId, useMemo, useState, type ReactNode } from "react";
import clsx from "clsx";
import { Check, ChevronRight, ClipboardList, RotateCcw, X } from "lucide-react";
import AskAIButton from "@site/src/components/AskAI/AskAIButton";
import type { SimulationWork } from "@cpabear/core/ask-ai/protocol";
import { onLeaveToSignIn, reportWork } from "@site/src/components/AskAI/store";
import { formatNumber, parseEntry, storeNumber } from "@cpabear/core/simulation/format";
import { Rich } from "@site/src/components/Exam/simulation/RichText";
import { WhyView } from "@site/src/components/Exam/simulation/Why";
import { noteSimulation } from "@site/src/components/SiteData/collect";
import {
  answerKey,
  cellAddress,
  columnLetter,
  gridResponseId,
  journalLineIds,
  journalNoneId,
  journalTableIds,
  markResponses,
  reviewResponseId,
  reviewText,
  type AnswerSection,
} from "@cpabear/core/simulation/responses";
import type {
  Align,
  DocBlock,
  GridBlock,
  JournalBlock,
  NumberFormat,
  ResponseChanges,
  Responses,
  ReviewDocument,
  ReviewInline,
  ReviewSegment,
  RichText,
  TbsQuestion,
} from "@cpabear/core/simulation/types";
import { keepWork, useKeptWork } from "./keptWork";
import styles from "./simulation.module.css";

// A task-based simulation in the study view: the task the exam view shows
// (src/components/Exam/simulation), from the same data and checked by the same
// rules, set like a practice question on the page. Its exhibits fold open above
// the task, and its responses are ordinary fields, which work on a phone.
// "Check answers" marks each response and explains every answer.

/** What the fields need to know: the responses, and that they are checked,
 *  which locks them. */
interface Work {
  responses: Responses;
  respond: (changes: ResponseChanges) => void;
  checked: boolean;
}

const AMOUNT: NumberFormat = { style: "number" };

export default function Simulation({
  question,
  badge,
  onResult,
}: {
  question: TbsQuestion;
  /** Its label, "Question 12". */
  badge: string;
  onResult?: (score: { correct: number; total: number }) => void;
}): React.JSX.Element {
  const { id } = question;
  // What the reader had entered, back from signing in to Ask AI.
  const kept = useKeptWork<SimulationWork>(id);
  const [responses, setResponses] = useState<Responses>(kept?.responses ?? {});
  const [checked, setChecked] = useState(kept?.checked ?? false);
  useEffect(() => {
    const now: SimulationWork = { responses, checked };
    // So that Ask AI knows how far the reader is.
    reportWork(id, now);
    if (Object.keys(responses).length === 0) return;
    return onLeaveToSignIn(() => keepWork(id, now));
  }, [id, responses, checked]);
  const respond = (changes: ResponseChanges) =>
    setResponses((before) => {
      const next = { ...before };
      for (const [id, value] of Object.entries(changes)) {
        if (value === null) delete next[id];
        else next[id] = value;
      }
      return next;
    });
  const work: Work = { responses, respond, checked };
  const marks = useMemo(() => markResponses(question, responses), [question, responses]);
  const all = marks.flat();
  const score = { correct: all.filter(Boolean).length, total: all.length };

  const check = () => {
    setChecked(true);
    if (Object.keys(responses).length === 0) return;
    noteSimulation(id, responses, "study");
    onResult?.(score);
  };
  const startOver = () => {
    setChecked(false);
    setResponses({});
  };

  let area = -1;
  let entries = 0;
  return (
    <section
      id={id}
      className={styles.simulation}
      aria-label={badge}
      data-question="simulation"
      data-question-label={badge}
      data-pagefind-ignore="all"
    >
      <header className={styles.header}>
        <span className={styles.badge}>
          <ClipboardList aria-hidden />
          {badge}
        </span>
        <span className={styles.rule} aria-hidden />
        <AskAIButton compact question={{ id, kind: "simulation", label: badge }} />
      </header>
      <p className={styles.id}>{id}</p>

      <p className={styles.exhibitsLabel}>Exhibits</p>
      <div className={styles.exhibits}>
        {question.exhibits.map((exhibit) => (
          <details key={exhibit.id} className={styles.exhibit}>
            <summary>
              <ChevronRight size={16} aria-hidden />
              {exhibit.title}
            </summary>
            <div className={styles.document}>
              <Blocks blocks={exhibit.blocks} />
            </div>
          </details>
        ))}
      </div>

      {question.body.map((block, i) => {
        if (block.kind === "grid" || block.kind === "review" || block.kind === "journal") area += 1;
        const right = checked ? marks[area] : undefined;
        switch (block.kind) {
          case "grid":
            return <Grid key={i} grid={block} work={work} right={right} />;
          case "review":
            return <Review key={i} review={block} work={work} right={right} />;
          case "journal":
            entries += 1;
            return <Journal key={i} journal={block} number={entries} work={work} />;
          default:
            return <Block key={i} block={block} />;
        }
      })}

      {checked ? (
        <div className={styles.answers}>
          <p className={styles.score} role="status">
            {score.correct} of {score.total} responses are right.
            <button type="button" className={styles.again} onClick={startOver}>
              <RotateCcw size={13} aria-hidden />
              Start over
            </button>
          </p>
          {answerKey(question).map((section, i) => (
            <Answers key={i} section={section} right={marks[i]} />
          ))}
        </div>
      ) : (
        <button type="button" className={styles.check} onClick={check}>
          Check answers
        </button>
      )}
    </section>
  );
}

/* ---- Prose, in the task and its exhibits --------------------------------- */

const aligned = (align: Align | undefined) =>
  align && align !== "left" ? { textAlign: align } : undefined;

function Blocks({ blocks }: { blocks: DocBlock[] }) {
  return blocks.map((block, i) => <Block key={i} block={block} />);
}

function FieldRows({ rows }: { rows: [label: string, value: RichText][] }) {
  return (
    <dl className={styles.fields}>
      {rows.map(([label, value]) => (
        <React.Fragment key={label}>
          <dt>{label}</dt>
          <dd>
            <Rich text={value} />
          </dd>
        </React.Fragment>
      ))}
    </dl>
  );
}

function Block({ block }: { block: DocBlock }) {
  switch (block.kind) {
    case "p":
      return (
        <p style={aligned(block.align)}>
          <Rich text={block.text} />
        </p>
      );
    case "ul":
    case "ol": {
      const List = block.kind;
      return (
        <List>
          {block.items.map((item, i) => (
            <li key={i}>
              <Rich text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "fields":
      return <FieldRows rows={block.rows} />;
    case "table":
      return (
        <table>
          {block.head ? (
            <thead>
              {block.head.map((cells, r) => (
                <tr key={r}>
                  {cells.map((cell, c) => (
                    <th key={c} scope="col" style={aligned(block.align?.[c])}>
                      <Rich text={cell} />
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
          ) : null}
          <tbody>
            {block.rows.map((cells, r) => (
              <tr key={r}>
                {cells.map((cell, c) => (
                  <td key={c} style={aligned(block.align?.[c])}>
                    <Rich text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
  }
}

/* ---- Responses ------------------------------------------------------------ */

/** The check or x beside a response once the answers are checked. */
function Mark({ right }: { right: boolean | undefined }) {
  if (right === undefined) return null;
  return (
    <span
      className={clsx(styles.mark, right ? styles.markRight : styles.markWrong)}
      role="img"
      aria-label={right ? "Right" : "Not right"}
    >
      {right ? <Check strokeWidth={3.5} aria-hidden /> : <X strokeWidth={3.5} aria-hidden />}
    </span>
  );
}

function OptionField({
  id,
  label,
  options,
  work,
  disabled = false,
}: {
  id: string;
  label: string;
  options: string[];
  work: Work;
  disabled?: boolean;
}) {
  const value = work.responses[id] ?? "";
  return (
    <select
      className={styles.field}
      aria-label={label}
      value={value}
      title={value === "" ? undefined : options[Number(value)]}
      disabled={work.checked || disabled}
      onChange={(event) => work.respond({ [id]: event.target.value || null })}
    >
      <option value="">Choose</option>
      {options.map((option, i) => (
        <option key={i} value={String(i)}>
          {option}
        </option>
      ))}
    </select>
  );
}

/** A number, read as the exam reads one, and shown as it was read once the
 *  reader leaves the field. */
function NumberField({
  id,
  label,
  format = AMOUNT,
  work,
  disabled = false,
}: {
  id: string;
  label: string;
  format?: NumberFormat;
  work: Work;
  disabled?: boolean;
}) {
  const stored = work.responses[id];
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <input
      className={clsx(styles.field, styles.number)}
      type="text"
      inputMode="decimal"
      autoComplete="off"
      aria-label={label}
      value={draft ?? (stored === undefined ? "" : formatNumber(Number(stored), format))}
      disabled={work.checked || disabled}
      onFocus={() => setDraft(stored ?? "")}
      onChange={(event) => {
        const text = event.target.value;
        setDraft(text);
        const value = parseEntry(text, format);
        work.respond({ [id]: value === null ? null : storeNumber(value) });
      }}
      onBlur={() => setDraft(null)}
    />
  );
}

/** A response table, lettered and numbered as the exam's are, since the task
 *  and the answers name its cells ("column B", "B2"). */
function Grid({ grid, work, right }: { grid: GridBlock; work: Work; right?: boolean[] }) {
  let response = -1;
  return (
    <div className={styles.scroll}>
      <table className={styles.grid} style={{ minWidth: `${grid.widths.length * 10}em` }}>
        <colgroup>
          <col className={styles.numbers} />
          {grid.widths.map((width, i) => (
            <col key={i} style={{ width: `${(width / grid.widths.reduce((a, b) => a + b, 0)) * 100}%` }} />
          ))}
        </colgroup>
        <tbody>
          <tr className={styles.letters}>
            <td />
            {grid.widths.map((_, column) => (
              <td key={column}>{columnLetter(column)}</td>
            ))}
          </tr>
          {grid.rows.map((cells, row) => (
            <tr key={row}>
              <td className={styles.letters}>{row + 1}</td>
              {cells.map((cell, column) => {
                const address = cellAddress(row, column);
                if (cell.kind === "head") {
                  return (
                    <th key={address} scope="col">
                      <Rich text={cell.text} />
                    </th>
                  );
                }
                if (cell.kind === "text") {
                  return (
                    <td key={address} style={aligned(cell.align)}>
                      <Rich text={cell.text} />
                    </td>
                  );
                }
                response += 1;
                const id = gridResponseId(grid, row, column);
                const label = `Cell ${address}`;
                return (
                  <td key={address} className={styles.response}>
                    <span>
                      {cell.kind === "options" ? (
                        <OptionField id={id} label={label} options={cell.options} work={work} />
                      ) : (
                        <NumberField id={id} label={label} format={cell.format} work={work} />
                      )}
                      <Mark right={right?.[response]} />
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A document to revise. Each passage opens its choices under it. */
function Review({ review, work, right }: { review: ReviewDocument; work: Work; right?: boolean[] }) {
  let response = -1;
  const inline = (parts: ReviewInline[]): ReactNode =>
    parts.map((part, i) => {
      if (typeof part === "string") return <Rich key={i} text={part} />;
      response += 1;
      return (
        <Passage
          key={part.id}
          id={reviewResponseId(review, part)}
          segment={part}
          work={work}
          right={right?.[response]}
        />
      );
    });
  return (
    <div className={styles.document}>
      {review.blocks.map((block, i) => {
        if (block.kind === "fields") return <FieldRows key={i} rows={block.rows} />;
        // A passage's choices are a block of their own, which a <p> cannot hold.
        if (block.kind === "p") {
          return (
            <div key={i} className={styles.paragraph}>
              {inline(block.parts)}
            </div>
          );
        }
        return (
          <ul key={i}>
            {block.items.map((item, j) => (
              <li key={j}>{inline(item)}</li>
            ))}
          </ul>
        );
      })}
    </div>
  );
}

function Passage({
  id,
  segment,
  work,
  right,
}: {
  id: string;
  segment: ReviewSegment;
  work: Work;
  right?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const group = useId();
  const response = work.responses[id];
  const text = reviewText(segment, response);
  const choices = [
    ["original", "Keep the original text"],
    ["delete", "Delete the text"],
    ...segment.alternatives.map((alternative, i) => [String(i), alternative]),
  ];
  const showing = open && !work.checked;
  return (
    <>
      <button
        type="button"
        className={clsx(styles.passage, response !== undefined && styles.passageDone)}
        aria-expanded={showing}
        disabled={work.checked}
        onClick={() => setOpen(!open)}
      >
        {text ?? <s>{segment.original}</s>}
      </button>
      <Mark right={right} />{" "}
      {showing ? (
        <span className={styles.choices} role="radiogroup" aria-label="Change this passage to">
          {choices.map(([value, label]) => (
            <label key={value}>
              <input
                type="radio"
                name={group}
                checked={response === value}
                onChange={() => work.respond({ [id]: value })}
              />
              <span>
                {label}
                {value === "original" && text !== segment.original ? `: ${segment.original}` : null}
              </span>
            </label>
          ))}
        </span>
      ) : null}
    </>
  );
}

function Journal({ journal, number, work }: { journal: JournalBlock; number: number; work: Work }) {
  const noneId = journalNoneId(journal);
  const none = work.responses[noneId] === "1";
  return (
    <div className={styles.journal}>
      <div className={styles.scroll}>
        <table className={styles.grid}>
          <colgroup>
            <col />
            <col className={styles.amount} />
            <col className={styles.amount} />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">Account</th>
              <th scope="col">Debit</th>
              <th scope="col">Credit</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: journal.lines }, (_, line) => {
              const ids = journalLineIds(journal, line);
              const label = `Journal entry ${number}, line ${line + 1}`;
              return (
                <tr key={line}>
                  <td className={styles.response}>
                    <OptionField
                      id={ids.account}
                      label={`${label}, account`}
                      options={journal.accounts}
                      work={work}
                      disabled={none}
                    />
                  </td>
                  <td className={styles.response}>
                    <NumberField id={ids.debit} label={`${label}, debit`} work={work} disabled={none} />
                  </td>
                  <td className={styles.response}>
                    <NumberField id={ids.credit} label={`${label}, credit`} work={work} disabled={none} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <label className={styles.none}>
        <input
          type="checkbox"
          checked={none}
          disabled={work.checked}
          onChange={() =>
            work.respond(
              none
                ? { [noneId]: null }
                : {
                    ...Object.fromEntries(journalTableIds(journal).map((id) => [id, null])),
                    [noneId]: "1",
                  },
            )
          }
        />
        No entry required
      </label>
    </div>
  );
}

/* ---- Answers -------------------------------------------------------------- */

function Answers({ section, right }: { section: AnswerSection; right: boolean[] }) {
  if (section.kind === "cells") {
    return (
      <ul className={styles.key}>
        {section.rows.map((row, i) => (
          <li key={i}>
            <Mark right={right[i]} />
            <p>
              {section.heading === "Cell" ? (
                <span className={styles.address}>{row.label}</span>
              ) : (
                <span className={styles.original}>{row.label}</span>
              )}
              <strong>
                <Rich text={row.answer} />
              </strong>
            </p>
            <WhyView why={row.why} />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className={styles.key}>
      <li>
        <Mark right={right[0]} />
        <p>
          <strong>
            Journal entry {section.number}
            {section.lines === "none" ? ": no entry required" : null}
          </strong>
        </p>
        {section.lines === "none" ? null : (
          <table className={styles.entry}>
            <thead>
              <tr>
                <th scope="col">Account</th>
                <th scope="col">Debit</th>
                <th scope="col">Credit</th>
              </tr>
            </thead>
            <tbody>
              {section.lines.map((line, i) => (
                <tr key={i}>
                  <td>{line.account}</td>
                  <td>{line.debit}</td>
                  <td>{line.credit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <WhyView why={section.why} />
      </li>
    </ul>
  );
}
