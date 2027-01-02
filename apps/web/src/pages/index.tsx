import React from "react";
import clsx from "clsx";
import Head from "@docusaurus/Head";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import { homeData } from "@site/src/components/seo";
import { BlurFade } from "@site/src/components/magicui/blur-fade";
import { FlickeringGrid } from "@site/src/components/magicui/flickering-grid";
import { Highlighter } from "@site/src/components/magicui/highlighter";
import { AnimatedShinyText } from "@site/src/components/magicui/animated-shiny-text";
import HeroMarquee from "@site/src/components/Home/HeroMarquee";
import HeroInteractive from "@site/src/components/Home/HeroInteractive";
import SectionsBeam from "@site/src/components/Home/SectionsBeam";
import { Practice, Textbooks } from "@site/src/components/Home/Shelves";
import StatsBento from "@site/src/components/Home/StatsBento";
import SimulationPreview from "@site/src/components/Home/SimulationPreview";
import VisualExplanations from "@site/src/components/Home/VisualExplanations";
import SqlPreview from "@site/src/components/Home/SqlPreview";
import Pricing from "@site/src/components/Home/Pricing";
import Faq from "@site/src/components/Home/Faq";
import {
  AnimationPauseGate,
  SectionHeading,
  floorTo,
  useHomeContent,
  usePalette,
} from "@site/src/components/Home/shared";
import styles from "@site/src/components/Home/styles.module.css";

// The home page, after Dataslope's: two scrolling rows and a question to try
// from the book, the six exam sections joined to the logo, quick links to each
// one's textbook and practice, CPA Bear at a glance, a task-based simulation to
// try, two explanations with their drawings, a SQL query to run, pricing, and
// questions readers ask. The parts are in src/components/Home, and the Magic UI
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
        CPA Bear: free CPA exam prep for all six sections, with textbooks, practice questions,
        task-based simulations, and flashcards
      </h1>
      <AnimationPauseGate>
        <BlurFade delay={0.05}>
          <HeroMarquee />
        </BlurFade>
        <BlurFade delay={0.12}>
          <p className={styles.heroLine}>
            <AnimatedShinyText className={styles.heroShiny}>
              100% free textbooks, practice questions, simulations, and
              flashcards for the USCPA exam, following the 2027 blueprints.{" "}
              <span className={styles.nowrap}>
                <Highlighter action="underline" color={palette.right} padding={-2} isView>
                  <span className={styles.heroHighlight}>No paywall, no account needed</span>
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
  const { counts } = useHomeContent();
  const { siteConfig } = useDocusaurusContext();
  const questions = floorTo(counts.multipleChoice, 1000).toLocaleString("en-US");
  const simulations = Object.values(counts.simulations).reduce((sum, count) => sum + count, 0);
  const description = `100% free CPA exam prep for FAR, AUD, REG, BAR, ISC, and TCP: textbooks, ${questions}+ questions, ${simulations} simulations (TBS), and flashcards. No paywall.`;
  return (
    <Layout
      title="Free CPA Exam Prep: Textbooks, Questions, TBS, Flashcards"
      description={description}
    >
      <Head>
        <script type="application/ld+json">
          {JSON.stringify(homeData(siteConfig.url, description))}
        </script>
      </Head>
      <main className={clsx("landing", styles.page)}>
        <Hero />
        <Sections />
        <section className={styles.shelfSection}>
          <Textbooks />
        </section>
        <section className={styles.shelfSection}>
          <Practice />
        </section>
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
          <VisualExplanations />
        </section>
        <section className={styles.section}>
          <SqlPreview />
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
