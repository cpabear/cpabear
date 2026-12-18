import React, { useState } from "react";
import Link from "@docusaurus/Link";
import { ArrowRight, Check, Play, RotateCcw, X, FileText } from "lucide-react";
import clsx from "clsx";
import { ShimmerButton } from "@site/src/components/magicui/shimmer-button";
import { SectionPicker } from "./HeroInteractive";
import { SectionHeading, sectionById, usePalette, type SectionId } from "./shared";
import { SIMULATIONS, type Simulation } from "./simulations";
import styles from "./styles.module.css";

// A preview of a task-based simulation, in place of Dataslope's "Try the
// playground": a window on a striped shell that opens, at a click, a sample
// simulation for the section picked above it. CPA Bear has no simulations
// yet; the sample shows how they will work.

/** The closed window: a skeleton of a simulation behind the bears and the
 *  button that opens it, as Dataslope's playground facade is. */
function Facade({ section, onOpen }: { section: SectionId; onOpen: () => void }) {
  const palette = usePalette();
  const widths = [42, 68, 55, 30, 74, 48, 22, 61];
  return (
    <div className={styles.facade} onClick={onOpen}>
      <div className={styles.facadeLines} aria-hidden="true">
        {widths.map((w, i) => (
          <div key={i} className={styles.facadeLine}>
            <span className={styles.facadeNumber}>{i + 1}</span>
            <span
              className={styles.facadeBar}
              style={{ width: `${w}%`, animationDelay: `${i * 180}ms` }}
            />
          </div>
        ))}
      </div>
      <div className={styles.facadeCenter}>
        <img
          src="/img/home/bears-simulation.webp"
          width={720}
          height={477}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className={styles.facadeArt}
        />
        <ShimmerButton
          background="var(--cpab-page-background)"
          shimmerColor={palette.link}
          shimmerSize="0.15em"
          className={styles.facadeButton}
          onClick={(event) => {
            event.stopPropagation();
            onOpen();
          }}
        >
          <Play size={16} aria-hidden="true" />
          <span className={styles.facadeShort}>Preview a simulation</span>
          <span className={styles.facadeLong}>
            Preview a {sectionById(section).name} simulation
          </span>
        </ShimmerButton>
      </div>
    </div>
  );
}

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

/** The open window: the sample simulation, with exhibits on the left and the
 *  response grid on the right. */
function MockSimulation({ simulation }: { simulation: Simulation }) {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const right = simulation.rows.filter((row, i) => answers[i] === row.answer).length;
  const complete = simulation.rows.every((_, i) => answers[i]);

  return (
    <div className={styles.tbs}>
      <div className={styles.tbsNotice}>
        <span className={styles.tbsBadge}>Coming soon</span>
        Simulations are on their way. This sample shows how they will work.
      </div>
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
  const [open, setOpen] = useState(false);
  const [linkHover, setLinkHover] = useState(false);
  const simulation = SIMULATIONS.find((s) => s.section === section) ?? SIMULATIONS[0];
  const { name } = sectionById(section);

  return (
    <div className={styles.simulation}>
      <SectionHeading id="simulations" title="Preview a simulation">
        On the exam, a task-based simulation gives you a case with exhibits and
        asks for a response to each part of it. Simulations are coming to
        CPA Bear's practice environment: try a sample for any of the core
        sections.
      </SectionHeading>

      <div className={styles.simulationPicker}>
        <SectionPicker
          value={section}
          onValueChange={(next) => {
            setSection(next);
            setOpen(false);
          }}
          options={["far", "aud", "reg"]}
        />
      </div>

      <div className={clsx(styles.stripedShell, styles.stripedShellHover)}>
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
            {open ? (
              <button type="button" className={styles.windowClose} onClick={() => setOpen(false)}>
                Close
              </button>
            ) : null}
          </div>
          {open ? (
            <MockSimulation key={section} simulation={simulation} />
          ) : (
            <Facade section={section} onOpen={() => setOpen(true)} />
          )}
        </div>
      </div>

      {/* A line from the window down to a dot over the link, which follows
          the link's color and grows while it is hovered. */}
      <div className={styles.connector}>
        <div className={styles.connectorTrack} aria-hidden="true">
          <span className={styles.connectorLine} data-hover={linkHover || undefined} />
          <span className={styles.connectorDot} data-hover={linkHover || undefined} />
        </div>
        <Link
          to="/blueprint/2027"
          className={styles.connectorLink}
          onMouseEnter={() => setLinkHover(true)}
          onMouseLeave={() => setLinkHover(false)}
        >
          <FileText size={18} aria-hidden="true" />
          <span>See what the 2027 blueprints test</span>
          <ArrowRight size={18} className={styles.connectorArrow} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
