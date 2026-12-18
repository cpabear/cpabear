// Magic UI Bento Grid (https://magicui.design/r/bento-grid.json), adapted the
// way Dataslope's home page adapts it: upstream's shadcn <Button> and
// @radix-ui/react-icons are not installed here, so the link is a plain
// Docusaurus <Link> with a lucide arrow, shown at all times rather than on
// hover. A card may leave out the link, and `iconClassName` sizes its art.
// Its Tailwind classes are in styles.module.css.
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react"
import Link from "@docusaurus/Link"
import clsx from "clsx"
import { ArrowRight } from "lucide-react"

import styles from "./styles.module.css"

interface BentoGridProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode
  className?: string
}

interface BentoCardProps extends ComponentPropsWithoutRef<"div"> {
  name: string
  className: string
  background: ReactNode
  Icon: ElementType
  description: ReactNode
  /** The card's link; leave out both `href` and `cta` for a card without one. */
  href?: string
  cta?: string
  /** Size and spacing for the art, which win over the defaults. */
  iconClassName?: string
}

const BentoGrid = ({ children, className, ...props }: BentoGridProps) => {
  return (
    <div className={clsx(styles.bentoGrid, className)} {...props}>
      {children}
    </div>
  )
}

const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
  iconClassName,
  ...props
}: BentoCardProps) => (
  <div key={name} className={clsx(styles.bentoCard, className)} {...props}>
    <div>{background}</div>
    {/* A scrim in the page color, so the moving background stays behind the
        words. */}
    <div className={styles.bentoScrim} />
    <div className={styles.bentoContent}>
      <div className={styles.bentoText}>
        <Icon className={clsx(styles.bentoIcon, iconClassName)} />
        <h3 className={styles.bentoName}>{name}</h3>
        <p className={styles.bentoDescription}>{description}</p>
      </div>

      {href && cta ? (
        <Link href={href} className={styles.bentoCta}>
          {cta}
          <ArrowRight className={styles.bentoArrow} aria-hidden="true" />
        </Link>
      ) : null}
    </div>

    <div className={styles.bentoHover} />
  </div>
)

export { BentoCard, BentoGrid }
