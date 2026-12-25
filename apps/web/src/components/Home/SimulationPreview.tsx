import React, { useState } from "react";
import Link from "@docusaurus/Link";
import { ArrowRight, Check, ClipboardList, FileText, RotateCcw, X } from "lucide-react";
import { ShimmerBorder } from "@site/src/components/magicui/shimmer-border";
import { SectionPicker } from "./HeroInteractive";
import SectionCode from "@site/src/components/SectionCode";
import { SESSION_PATH } from "@site/src/components/Practice/session";
import { SectionHeading, sectionById, useHomeContent, type SectionId } from "./shared";
import { SIMULATIONS, type Simulation } from "./simulations";
import styles from "./styles.module.css";

// A short task-based simulation to try, in place of Dataslope's "Try the
// playground": a window on a striped shell, with a light moving around its
// border, that holds a sample for the section picked above it. Under it, a
// link opens the section's full simulations (simulations/).

function ExhibitView({ simulation }: { simulation: Simulation }) {
  const [index, setIndex] = useState(0);
  const exhibit = simulation.exhibits[index];
  return (
    <div className={styles.tbsExhibits}>
      <div className={styles.tbsExhibitTabs} role="tablist" aria-label="Exhibits">
        {simulation.exhibits.map((e, i) => (
          <button
            key={e.title}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={styles.tbsExhibitTab}
            data-active={i === index || undefined}
            onClick={() => setIndex(i)}
          >
            <FileText size={14} aria-hidden="true" />
            Exhibit {i + 1}: {e.title}
          </button>
        ))}
      </div>
      <div className={styles.tbsExhibitBody} role="tabpanel">
        {exhibit.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {exhibit.table ? (
          <div className={styles.tbsTableWrap}>
            <table className={styles.tbsTable}>
              <thead>
                <tr>
                  {exhibit.table.head.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {exhibit.table.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td key={i}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** The sample simulation, with exhibits on the left and the response grid on
 *  the right. */
function MockSimulation({ simulation }: { simulation: Simulation }) {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const right = simulation.rows.filter((row, i) => answers[i] === row.answer).length;
  const complete = simulation.rows.every((_, i) => answers[i]);

  return (
    <div className={styles.tbs}>
      <div className={styles.tbsGrid}>
        <ExhibitView simulation={simulation} />
        <div className={styles.tbsResponse}>
          <h3 className={styles.tbsTitle}>{simulation.title}</h3>
          <p className={styles.tbsInstructions}>{simulation.instructions}</p>
          <ol className={styles.tbsRows}>
            {simulation.rows.map((row, i) => {
              const state = checked ? (answers[i] === row.answer ? "right" : "wrong") : undefined;
              return (
                <li key={row.label} className={styles.tbsRow} data-state={state}>
                  <div className={styles.tbsRowMain}>
                    <span className={styles.tbsRowText}>
                      <span className={styles.tbsRowLabel}>{row.label}</span> {row.text}
                    </span>
                    <span className={styles.tbsRowControl}>
                      {state ? (
                        <span className={styles.tbsMark} data-state={state}>
                          {state === "right" ? (
                            <Check size={12} strokeWidth={3.5} aria-label="Right" />
                          ) : (
                            <X size={12} strokeWidth={3.5} aria-label="Wrong" />
                          )}
                        </span>
                      ) : null}
                      <select
                        className={styles.tbsSelect}
                        value={answers[i] ?? ""}
                        disabled={checked}
                        aria-label={`${row.label}: ${row.text}`}
                        onChange={(event) => setAnswers({ ...answers, [i]: event.target.value })}
                      >
                        <option value="" disabled>
                          Select
                        </option>
                        {simulation.options.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </span>
                  </div>
                  {checked ? (
                    <p className={styles.tbsWhy}>
                      {state === "wrong" ? <strong>{row.answer}. </strong> : null}
                      {row.why}
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ol>
          <div className={styles.tbsActions}>
            {checked ? (
              <>
                <span className={styles.tbsScore} role="status">
                  {right} of {simulation.rows.length} right
                </span>
                <button
                  type="button"
                  className={styles.tbsReset}
                  onClick={() => {
                    setAnswers({});
                    setChecked(false);
                  }}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  Try again
                </button>
              </>
            ) : (
              <button
                type="button"
                className={styles.tbsCheck}
                disabled={!complete}
                onClick={() => setChecked(true)}
              >
                Check answers
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SimulationPreview() {
  const [section, setSection] = useState<SectionId>("far");
  const [linkHover, setLinkHover] = useState(false);
  const simulation = SIMULATIONS.find((s) => s.section === section) ?? SIMULATIONS[0];
  const { name } = sectionById(section);
  const { simulations } = useHomeContent().counts;
  const total = Object.values(simulations).reduce((sum, count) => sum + count, 0);

  return (
    <div className={styles.simulation}>
      <SectionHeading id="simulations" title="Try a simulation">
        On the exam, a task-based simulation gives you a case with exhibits and
        asks for a response to each part of it. Try a short one for any of the
        core sections, then practice with {total} longer ones across all six.
      </SectionHeading>

      <div className={styles.simulationPicker}>
        <SectionPicker
          value={section}
          onValueChange={setSection}
          options={["far", "aud", "reg"]}
        />
      </div>

      <div className={styles.stripedShell}>
        <div className={styles.window}>
          <div className={styles.windowChrome}>
            <span className={styles.windowDots} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className={styles.windowTitle}>
              {name}: {simulation.title}
            </span>
          </div>
          <MockSimulation key={section} simulation={simulation} />
        </div>
        {/* Slower than on Magic UI's button, since it has farther to go. */}
        <ShimmerBorder shimmerColor="var(--cpab-link-accent)" shimmerDuration="8s" />
      </div>

      {/* A line from the window down to a dot over the link, which follows
          the link's color and grows while it is hovered. */}
      <div className={styles.connector}>
        <div className={styles.connectorTrack} aria-hidden="true">
          <span className={styles.connectorLine} data-hover={linkHover || undefined} />
          <span className={styles.connectorDot} data-hover={linkHover || undefined} />
        </div>
        <Link
          to={`${SESSION_PATH}?from=${section}&type=tbs`}
          className={styles.connectorLink}
          onMouseEnter={() => setLinkHover(true)}
          onMouseLeave={() => setLinkHover(false)}
        >
          <ClipboardList size={18} aria-hidden="true" />
          <span>
            Practice {simulations[section]} <SectionCode>{section.toUpperCase()}</SectionCode> simulations
          </span>
          <ArrowRight size={18} className={styles.connectorArrow} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
