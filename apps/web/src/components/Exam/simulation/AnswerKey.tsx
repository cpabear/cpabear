import { CheckIcon, CrossIcon } from "../icons";
import { Rich } from "./RichText";
import { answerKey, markResponses } from "@cpabear/core/simulation/responses";
import type { Responses, TbsQuestion } from "@cpabear/core/simulation/types";

/** A check or a cross beside an answer the reader has responded to. */
function Mark({ right }: { right: boolean | undefined }) {
  if (right === undefined) return null;
  return (
    <span className={`exam-key__mark exam-key__mark--${right ? "right" : "wrong"}`}>
      {right ? <CheckIcon /> : <CrossIcon />}
      <span className="exam-sr-only">{right ? "Your response is right. " : "Your response is not right. "}</span>
    </span>
  );
}

/**
 * The answers to a task and why they are right, as the contents of an exhibit.
 * Once the reader has responded, it opens with how many responses are right and
 * marks each.
 */
export function AnswerKey({ question, responses }: { question: TbsQuestion; responses: Responses }) {
  const responded = Object.keys(responses).length > 0;
  const marks = markResponses(question, responses);
  const all = marks.flat();
  const mark = (section: number, row: number) => (responded ? marks[section][row] : undefined);
  return (
    <>
      {responded && (
        <p className="exam-key__score">
          {all.filter(Boolean).length} of {all.length} responses are right.
        </p>
      )}
      {answerKey(question).map((section, i) => {
        if (section.kind === "cells") {
          return (
            <table
              key={i}
              className={`exam-doc__table exam-key${section.heading === "Cell" ? "" : " exam-key--text"}`}
            >
              <colgroup>
                <col
                  className={section.heading === "Cell" ? "exam-key__cell" : "exam-key__original"}
                />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th scope="col">{section.heading}</th>
                  <th scope="col">Answer and Rationale</th>
                </tr>
              </thead>
              <tbody>
                {section.rows.map((row, r) => (
                  <tr key={r}>
                    <th scope="row">{row.label}</th>
                    <td>
                      <p className="exam-key__answer">
                        <Mark right={mark(i, r)} />
                        <Rich text={row.answer} />
                      </p>
                      <p>
                        <Rich text={row.why} />
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          );
        }
        return (
          <section key={i} className="exam-key__journal">
            <h3>
              <Mark right={mark(i, 0)} />
              Journal Entry #{section.number}
            </h3>
            {section.lines === "none" ? (
              <p className="exam-key__answer">No Entry Required</p>
            ) : (
              <table className="exam-doc__table">
                <colgroup>
                  <col />
                  <col className="exam-key__amount" />
                  <col className="exam-key__amount" />
                </colgroup>
                <thead>
                  <tr>
                    <th scope="col">Account Name</th>
                    <th scope="col">Debit</th>
                    <th scope="col">Credit</th>
                  </tr>
                </thead>
                <tbody>
                  {section.lines.map((line, r) => (
                    <tr key={r}>
                      <td>{line.account}</td>
                      <td className="exam-doc--right">{line.debit}</td>
                      <td className="exam-doc--right">{line.credit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {section.why.map((text, r) => (
              <p key={r}>
                <Rich text={text} />
              </p>
            ))}
          </section>
        );
      })}
    </>
  );
}
