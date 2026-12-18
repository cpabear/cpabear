import React from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import { BlurFade } from "@site/src/components/magicui/blur-fade";
import { FlickeringGrid } from "@site/src/components/magicui/flickering-grid";
import { Highlighter } from "@site/src/components/magicui/highlighter";
import { AnimatedShinyText } from "@site/src/components/magicui/animated-shiny-text";
import HeroMarquee from "@site/src/components/Home/HeroMarquee";
import HeroInteractive from "@site/src/components/Home/HeroInteractive";
import SectionsBeam from "@site/src/components/Home/SectionsBeam";
import StatsBento from "@site/src/components/Home/StatsBento";
import SimulationPreview from "@site/src/components/Home/SimulationPreview";
import Pricing from "@site/src/components/Home/Pricing";
import Faq from "@site/src/components/Home/Faq";
import { AnimationPauseGate, SectionHeading, usePalette } from "@site/src/components/Home/shared";
import styles from "@site/src/components/Home/styles.module.css";

// The home page, after Dataslope's: two scrolling rows and a question to try
// from the book, the six exam sections joined to the logo, CPA Bear at a
// glance, a preview of a task-based simulation, pricing, and questions
// readers ask. The parts are in src/components/Home, and the Magic UI
// components they use in src/components/magicui.

/** Words underlined in the link color as they come into view, kept on one
 *  line with the punctuation after them. The underline is drawn under the
 *  line box, so a negative padding brings it up toward the descenders. */
function Underline({ children, after }: { children: React.ReactNode; after?: string }) {
  const palette = usePalette();
  return (
    <span className={styles.nowrap}>
      <Highlighter action="underline" color={palette.link} padding={-2} isView>
        {children}
      </Highlighter>
      {after}
    </span>
  );
}

function Hero() {
  const palette = usePalette();
  return (
    <section className={styles.heroSection}>
      {/* The rows are the visible heading; this is the page's h1. */}
      <h1 className={styles.srOnly}>
        CPA Bear: a free textbook and practice environment for all six sections of the CPA exam
      </h1>
      <AnimationPauseGate>
        <BlurFade delay={0.05}>
          <HeroMarquee />
        </BlurFade>
        <BlurFade delay={0.12}>
          <p className={styles.heroLine}>
            <AnimatedShinyText className={styles.heroShiny}>
              A free textbook and practice environment for the USCPA exam,
              following the 2027 blueprints.{" "}
              <span className={styles.nowrap}>
                <Highlighter action="underline" color={palette.right} padding={-2} isView>
                  <span className={styles.heroHighlight}>No account needed</span>
                </Highlighter>
                .
              </span>
            </AnimatedShinyText>
          </p>
        </BlurFade>
        <BlurFade delay={0.18}>
          <HeroInteractive />
        </BlurFade>
      </AnimationPauseGate>
    </section>
  );
}

function Sections() {
  const palette = usePalette();
  return (
    <section className={styles.beamSection}>
      <SectionHeading id="sections" title="All six sections, in one place">
        The three core sections every candidate takes and all three
        disciplines, each with <Underline>chapters to read</Underline> and{" "}
        <Underline after=".">questions to practice</Underline>{" "}
        <Underline after=",">Free</Underline> following the 2027 blueprints.
      </SectionHeading>
      <AnimationPauseGate className={styles.beamStage}>
        <FlickeringGrid
          className={styles.flicker}
          squareSize={3}
          gridGap={6}
          color={palette.link}
          maxOpacity={0.18}
          flickerChance={0.22}
        />
        <div className={styles.beamStageInner}>
          <SectionsBeam />
        </div>
      </AnimationPauseGate>
    </section>
  );
}

export default function Home(): React.JSX.Element {
  return (
    <Layout
      title="Free CPA Exam Textbook and Practice"
      description="A free, open-source textbook and practice environment for all six sections of the CPA Exam: chapters to read and exam-style practice questions, kept current with the 2027 CPA Exam Blueprints."
    >
      <main className={clsx("landing", styles.page)}>
        <Hero />
        <Sections />
        <section className={styles.section}>
          <AnimationPauseGate>
            <BlurFade inView>
              <StatsBento />
            </BlurFade>
          </AnimationPauseGate>
        </section>
        <section className={styles.section}>
          <AnimationPauseGate>
            <SimulationPreview />
          </AnimationPauseGate>
        </section>
        <section className={styles.section}>
          <BlurFade inView>
            <Pricing />
          </BlurFade>
        </section>
        <section className={styles.section}>
          <Faq />
        </section>
      </main>
    </Layout>
  );
}
