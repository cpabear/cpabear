import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import ErrorBoundary from "@docusaurus/ErrorBoundary";
import Link from "@docusaurus/Link";
import { ArrowRight, ClipboardList } from "lucide-react";
import { ShimmerBorder } from "@site/src/components/magicui/shimmer-border";
import { ExamLookContext } from "@site/src/components/Practice/settings";
import { SectionPicker } from "./HeroInteractive";
import SectionCode from "@site/src/components/SectionCode";
import { SESSION_PATH } from "@cpabear/core/practice/session";
import { SectionHeading, sectionById, useHomeContent } from "./shared";
import { SIMULATIONS, type SampleSection } from "./simulations";
import styles from "./styles.module.css";

// A short task-based simulation to try, in place of Dataslope's "Try the
// playground": a window on a striped shell, with a light moving around its
// border, that holds the exam view itself (src/components/Exam) in the CPA
// exam's look, on a sample for the section picked above it. Its code loads as
// the reader nears it. Under it, a link opens the section's full simulations
// (simulations/).

const ExamShell = lazy(() => import("@site/src/components/Exam/ExamShell"));

/** How far off the screen the window may be when its code starts to load. */
const NEAR = "600px";

/** The sample, as a test of one simulation. */
function Sample({ section, inView }: { section: SampleSection; inView: boolean }) {
  const sample = SIMULATIONS[section];
  const exam = useMemo(
    () => ({
      title: `${section.toUpperCase()}: ${sample.title}`,
      items: [{ id: sample.id, kind: sample.kind, summary: sample.title }],
    }),
    [section, sample],
  );
  return (
    <ExamLookContext.Provider value="exam">
      <ExamShell
        exam={exam}
        questionOf={() => sample}
        visible
        preview={{ running: inView, exhibits: [sample.exhibits[0].id] }}
      />
    </ExamLookContext.Provider>
  );
}

/** The window's contents: the exam's screen, or its bands until it has loaded. */
function Screen({ section }: { section: SampleSection }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const coming = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        coming.disconnect();
      },
      { rootMargin: NEAR },
    );
    const here = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.5 });
    coming.observe(box.current!);
    here.observe(box.current!);
    return () => {
      coming.disconnect();
      here.disconnect();
    };
  }, []);
  return (
    <div ref={box} className={styles.simulationScreen}>
      {near && (
        <ErrorBoundary
          fallback={() => <p className={styles.simulationFailed}>The sample could not be loaded. Try reloading the page.</p>}
        >
          <Suspense fallback={null}>
            <Sample key={section} section={section} inView={inView} />
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  );
}

export default function SimulationPreview() {
  const [section, setSection] = useState<SampleSection>("far");
  const [linkHover, setLinkHover] = useState(false);
  const { name } = sectionById(section);
  const { simulations } = useHomeContent().counts;
  const total = Object.values(simulations).reduce((sum, count) => sum + count, 0);

  return (
    <div className={styles.simulation}>
      <SectionHeading id="simulations" title="Try a simulation">
        On the exam, a task-based simulation gives you a case with exhibits and
        asks for a response to each part of it. Try a short one for any of the
        core sections, on a screen laid out like the exam's, then practice with{" "}
        {total} longer ones across all six.
      </SectionHeading>

      <div className={styles.simulationPicker}>
        <SectionPicker
          value={section}
          onValueChange={(picked) => setSection(picked as SampleSection)}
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
              {name}: {SIMULATIONS[section].title}
            </span>
          </div>
          <Screen section={section} />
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

      <p className={styles.affiliation}>
        Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
      </p>
    </div>
  );
}
