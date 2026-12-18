// Magic UI Ripple (https://magicui.design/r/ripple.json),
// with its Tailwind classes moved to styles.module.css, and `circleGap`
// (upstream's fixed 70px between rings) as a prop, as Dataslope has it.

import React, { type ComponentPropsWithoutRef, type CSSProperties } from "react"

import clsx from "clsx"

import styles from "./styles.module.css"

interface RippleProps extends ComponentPropsWithoutRef<"div"> {
  mainCircleSize?: number
  mainCircleOpacity?: number
  numCircles?: number
  circleGap?: number
}

export const Ripple = React.memo(function Ripple({
  mainCircleSize = 210,
  mainCircleOpacity = 0.24,
  numCircles = 8,
  circleGap = 70,
  className,
  ...props
}: RippleProps) {
  return (
    <div
      className={clsx(styles.ripple, className)}
      {...props}
    >
      {Array.from({ length: numCircles }, (_, i) => {
        const size = mainCircleSize + i * circleGap
        const opacity = mainCircleOpacity - i * 0.03
        const animationDelay = `${i * 0.06}s`
        const borderStyle = "solid"

        return (
          <div
            key={i}
            className={styles.rippleCircle}
            style={
              {
                "--i": i,
                width: `${size}px`,
                height: `${size}px`,
                opacity,
                animationDelay,
                borderStyle,
                borderWidth: "1px",
                borderColor: `var(--foreground, var(--ifm-font-color-base))`,
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%) scale(1)",
              } as CSSProperties
            }
          />
        )
      })}
    </div>
  )
})

Ripple.displayName = "Ripple"
