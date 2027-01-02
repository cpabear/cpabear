import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import ErrorBoundary from "@docusaurus/ErrorBoundary";
import Link from "@docusaurus/Link";
import { ArrowRight, ClipboardList } from "lucide-react";
import { ShimmerBorder } from "@site/src/components/magicui/shimmer-border";
import { SectionPicker } from "./HeroInteractive";
import SectionCode from "@site/src/components/SectionCode";
import { questionUrl, SESSION_PATH } from "@cpabear/core/practice/session";
import { EXAM_SECTIONS, type ExamSectionId } from "@cpabear/core/sections";
import type { TbsQuestion } from "@cpabear/core/simulation/types";
import { SectionHeading, sectionById, useHomeContent } from "./shared";
import styles from "./styles.module.css";

// A short task-based simulation to try, in place of Dataslope's "Try the
// playground": a window on a striped shell, with a light moving around its
// border, that holds the exam view itself (src/components/Exam), on a sample for
// the section picked above it. Its code loads as the reader nears it. A link in
// the exam's own header opens the same simulation alone in practice, and one
// under the window all of the section's simulations (simulations/).

/** How far off the screen the window may be when its code starts to load. */
const NEAR = "600px";

/** A practice session of a section's simulations. */
const practiceUrl = (section: ExamSectionId) => `${SESSION_PATH}?from=${section}&type=tbs`;

/** The samples (simulations.ts) and the exam's screen. */
const loadSamples = () => import("@generated/home-content/default/samples.json");
const loadShell = () => import("@site/src/components/Exam/ExamShell");

const Sample = lazy(async () => {
  const [{ default: samples }, { default: ExamShell }] = await Promise.all([loadSamples(), loadShell()]);
  return {
    default: (props: { section: ExamSectionId; inView: boolean }) => (
      <Test {...props} sample={samples[props.section]} ExamShell={ExamShell} />
    ),
  };
});

/** The sample, as a test of one simulation. */
function Test({
  section,
  sample,
  inView,
  ExamShell,
}: {
  section: ExamSectionId;
  sample: TbsQuestion;
  inView: boolean;
  ExamShell: Awaited<ReturnType<typeof loadShell>>["default"];
}) {
  const exam = useMemo(
    () => ({
      title: `${section.toUpperCase()}: ${sample.title}`,
      items: [{ id: sample.id, kind: sample.kind, summary: sample.title! }],
    }),
    [section, sample],
  );
  return (
    <ExamShell
      exam={exam}
      questionOf={() => sample}
      visible
      preview={{
        href: questionUrl(sample.id),
        running: inView,
        exhibits: [sample.exhibits[0].id],
      }}
    />
  );
}

/** The window's contents: the exam's screen, or its bands until it has loaded. */
function Screen({ section }: { section: ExamSectionId }) {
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
  const [section, setSection] = useState<ExamSectionId>("far");
  const { name } = sectionById(section);
  const {
    counts: { simulations },
    samples,
  } = useHomeContent();
  const total = Object.values(simulations).reduce((sum, count) => sum + count, 0);

  return (
    <div className={styles.simulation}>
      <SectionHeading id="simulations" title="Try a simulation">
        On the exam, a task-based simulation gives you a case with exhibits and
        asks for a response to each part of it. Try a short one for any of the
        six sections, on a screen laid out like the exam's, then practice with
        all {total}.
      </SectionHeading>

      <div className={styles.simulationPicker}>
        <SectionPicker
          value={section}
          onValueChange={(picked) => setSection(picked as ExamSectionId)}
          options={EXAM_SECTIONS.map(({ id }) => id)}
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
              {name}: {samples[section]}
            </span>
          </div>
          <Screen section={section} />
        </div>
        {/* Slower than on Magic UI's button, since it has farther to go. */}
        <ShimmerBorder shimmerColor="var(--cpab-link-accent)" shimmerDuration="8s" />
      </div>

      <div className={styles.more}>
        <Link to={practiceUrl(section)} className={styles.moreLink}>
          <ClipboardList size={18} aria-hidden="true" />
          <span>
            Practice {simulations[section]} <SectionCode>{section.toUpperCase()}</SectionCode> simulations
          </span>
          <ArrowRight size={18} className={styles.moreArrow} aria-hidden="true" />
        </Link>
      </div>

      <p className={styles.affiliation}>
        Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
      </p>
    </div>
  );
}
