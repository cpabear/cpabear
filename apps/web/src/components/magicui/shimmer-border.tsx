// The moving light of Magic UI's Shimmer Button
// (https://magicui.design/r/shimmer-button.json) on its own, as a border for
// any box, with its Tailwind classes moved to styles.module.css. The button
// covers the light with a backdrop and leaves a thin edge of it showing; here
// a mask leaves the same edge, so the box keeps its own background.

import React, { type CSSProperties } from "react"

import clsx from "clsx"

import styles from "./styles.module.css"

export interface ShimmerBorderProps {
  shimmerColor?: string
  shimmerSize?: string
  borderRadius?: string
  shimmerDuration?: string
  className?: string
}

/** Fills its nearest positioned ancestor, over the content, and lets clicks
 *  through. */
export function ShimmerBorder({
  shimmerColor = "#ffffff",
  shimmerSize = "2px",
  shimmerDuration = "3s",
  borderRadius = "1rem",
  className,
}: ShimmerBorderProps) {
  return (
    <div
      aria-hidden="true"
      style={
        {
          "--spread": "90deg",
          "--shimmer-color": shimmerColor,
          "--radius": borderRadius,
          "--speed": shimmerDuration,
          "--cut": shimmerSize,
        } as CSSProperties
      }
      className={clsx(styles.shimmerBorder, className)}
    >
      {/* spark container */}
      <div className={styles.shimmerSparkBox}>
        {/* spark */}
        <div className={styles.shimmerSpark}>
          {/* spark before */}
          <div className={styles.shimmerSparkBefore} />
        </div>
      </div>
    </div>
  )
}
