import React from "react";
import Link from "@docusaurus/Link";
import {
  BookOpen,
  Check,
  ClipboardList,
  HardDrive,
  Layers,
  ListChecks,
  MessageCircleQuestion,
  PencilLine,
  X,
  type LucideIcon,
} from "lucide-react";
import clsx from "clsx";
import PatternBand from "@site/src/components/PatternBand";
import { LIMITS } from "@site/src/components/AskAI/protocol";
import { Highlighter } from "@site/src/components/magicui/highlighter";
import { SectionHeading, floorTo, useHomeContent, usePalette } from "./shared";
import styles from "./styles.module.css";

// The two ways to use CPA Bear, as Dataslope's pricing table sets out its
// free plans: a column each, with the same rows side by side, on a striped
// shell over a band of tiles. Both are free; a guest reads Ask AI's saved
// answers to suggested questions, and an account asks it anything. The bears
// say the same: a guest reads the book, and a member has the book too, plus
// the witch's hat and crystal ball of Ask AI's own art.

type Feature = {
  text: string;
  icon?: LucideIcon;
  note?: string;
  /** false draws a red x: the plan does not have it. */
  included?: boolean;
  /** A part of the text to underline. */
  highlight?: string;
};

type Plan = {
  name: string;
  art: { src: string; width: number; height: number };
  description: string;
  note: string;
  features: Feature[];
  cta: string;
  href: string;
  recommended?: boolean;
};

const ASSURANCES = ["No paywall", "No credit card", "No trial period"];

function usePlans(): Plan[] {
  const { counts } = useHomeContent();
  const questions = `${floorTo(counts.multipleChoice, 1000).toLocaleString("en-US")}+`;
  const simulations = Object.values(counts.simulations).reduce((sum, count) => sum + count, 0);
  const shared: Feature[] = [
    { icon: BookOpen, text: "The textbook for all six sections" },
    { icon: ListChecks, text: `${questions} practice questions`, note: "An explanation for every choice" },
    { icon: PencilLine, text: "Open-ended problems and review exercises" },
    { icon: ClipboardList, text: `${simulations} task-based simulations`, note: "For every exam section" },
    { icon: Layers, text: "Flashcards for every chapter" },
    { icon: HardDrive, text: "Reader settings", note: "Saved in this browser" },
  ];
  return [
    {
      name: "Guest",
      art: { src: "/img/home/bear-guest.webp", width: 171, height: 224 },
      description: "Read any chapter and practice its questions.",
      note: "No account needed",
      features: [
        ...shared,
        {
          icon: MessageCircleQuestion,
          text: "Ask AI's answers to suggested questions",
          note: `Up to ${LIMITS.guestAnswers} a day`,
        },
      ],
      cta: "Start reading",
      href: "/far",
    },
    {
      name: "Free Member",
      art: { src: "/img/home/bear-member.webp", width: 184, height: 288 },
      description: "Sign up for free to ask AI as you study.",
      note: "With Google, GitHub, or an email address",
      features: [
        ...shared,
        {
          icon: MessageCircleQuestion,
          text: "Ask AI about any section, question, or flashcard",
          note: "10 questions a day, and no limit on suggested answers for multiple choice",
          highlight: "Ask AI",
        },
      ],
      cta: "Sign up for free",
      href: "/sign-up",
      recommended: true,
    },
  ];
}

function FeatureText({ feature }: { feature: Feature }) {
  const palette = usePalette();
  const at = feature.highlight ? feature.text.indexOf(feature.highlight) : -1;
  if (!feature.highlight || at === -1) return <>{feature.text}</>;
  return (
    <>
      {feature.text.slice(0, at)}
      <Highlighter action="underline" color={palette.right} padding={-2} isView>
        <span className={styles.featureStrong}>{feature.highlight}</span>
      </Highlighter>
      {feature.text.slice(at + feature.highlight.length)}
    </>
  );
}

function FeatureRow({ feature, hiddenOnPhone }: { feature: Feature; hiddenOnPhone: boolean }) {
  const included = feature.included !== false;
  const Icon = included ? (feature.icon ?? Check) : X;
  return (
    <div className={styles.feature} data-phone-hidden={hiddenOnPhone || undefined}>
      <span className={styles.featureMark} data-included={included} aria-hidden="true">
        <Icon size={12} strokeWidth={2.5} />
      </span>
      <span className={styles.featureText}>
        {included ? null : <span className={styles.srOnly}>Not included: </span>}
        <FeatureText feature={feature} />
        {feature.note ? <span className={styles.featureNote}>{feature.note}</span> : null}
      </span>
    </div>
  );
}

function PlanColumn({ plan, previous }: { plan: Plan; previous?: Plan }) {
  return (
    <div className={styles.plan}>
      <div className={styles.planHead}>
        <div className={styles.planTitleRow}>
          <h3 className={styles.planName}>{plan.name}</h3>
          {plan.recommended ? <span className={styles.planBadge}>Recommended</span> : null}
        </div>
        <p className={styles.planDescription}>{plan.description}</p>
        <img
          src={plan.art.src}
          width={plan.art.width}
          height={plan.art.height}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className={styles.planArt}
          data-hat={plan.recommended || undefined}
        />
      </div>

      <div>
        <span className={styles.planPrice}>$0</span>
        <p className={styles.planNote}>{plan.note}</p>
      </div>

      <Link
        to={plan.href}
        className={clsx(styles.planCta, plan.recommended && styles.planCtaMain)}
      >
        {plan.cta}
      </Link>

      {/* On phones the columns stack, and the second leads with this line
          in place of the rows it shares with the first. */}
      {previous ? (
        <div className={styles.feature} data-phone-only>
          <span className={styles.featureMark} data-included aria-hidden="true">
            <Check size={12} strokeWidth={2.5} />
          </span>
          <span className={clsx(styles.featureText, styles.featureStrong)}>
            Everything in {previous.name}, plus:
          </span>
        </div>
      ) : null}

      {plan.features.map((feature, i) => {
        const same = previous?.features[i];
        return (
          <FeatureRow
            key={feature.text}
            feature={feature}
            hiddenOnPhone={
              !!same &&
              same.text === feature.text &&
              same.note === feature.note &&
              same.included === feature.included
            }
          />
        );
      })}
    </div>
  );
}

export default function Pricing() {
  const plans = usePlans();
  return (
    <div className={styles.pricing}>
      <SectionHeading id="pricing" title="Pricing">
        Every chapter, question, simulation, and flashcard is 100% free. Study
        without an account, or create one to ask AI about what is on your
        screen.
      </SectionHeading>

      <ul className={styles.assurances}>
        {ASSURANCES.map((assurance) => (
          <li key={assurance} className={styles.assurance}>
            <span className={styles.featureMark} data-included aria-hidden="true">
              <Check size={12} strokeWidth={2.5} />
            </span>
            {assurance}
          </li>
        ))}
      </ul>

      <div className={styles.pricingStage}>
        {/* A band of tiles behind the table, from under its top edge to past
            its bottom, the full width of the window. */}
        <div className={styles.pricingBackdrop} aria-hidden="true">
          <PatternBand pattern="bauhaus" palette="neutral" cell={54} rows={20} />
        </div>
        <div className={styles.stripedShell}>
          <div
            className={styles.pricingTable}
            style={
              {
                "--plan-rows": 3 + Math.max(...plans.map((plan) => plan.features.length)),
              } as React.CSSProperties
            }
          >
            {plans.map((plan, i) => (
              <PlanColumn key={plan.name} plan={plan} previous={plans[i - 1]} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
