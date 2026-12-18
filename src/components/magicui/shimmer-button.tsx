// Magic UI Shimmer Button (https://magicui.design/r/shimmer-button.json),
// with its Tailwind classes moved to styles.module.css.

import React, { type ComponentPropsWithoutRef, type CSSProperties } from "react"

import clsx from "clsx"

import styles from "./styles.module.css"

export interface ShimmerButtonProps extends ComponentPropsWithoutRef<"button"> {
  shimmerColor?: string
  shimmerSize?: string
  borderRadius?: string
  shimmerDuration?: string
  background?: string
  className?: string
  children?: React.ReactNode
}

export const ShimmerButton = React.forwardRef<
  HTMLButtonElement,
  ShimmerButtonProps
>(
  (
    {
      shimmerColor = "#ffffff",
      shimmerSize = "0.05em",
      shimmerDuration = "3s",
      borderRadius = "100px",
      background = "rgba(0, 0, 0, 1)",
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        style={
          {
            "--spread": "90deg",
            "--shimmer-color": shimmerColor,
            "--radius": borderRadius,
            "--speed": shimmerDuration,
            "--cut": shimmerSize,
            "--bg": background,
          } as CSSProperties
        }
        className={clsx(styles.shimmerButton, className)}
        ref={ref}
        {...props}
      >
        {/* spark container */}
        <div className={styles.shimmerSparkBox}>
          {/* spark */}
          <div className={styles.shimmerSpark}>
            {/* spark before */}
            <div className={styles.shimmerSparkBefore} />
          </div>
        </div>
        {children}

        {/* Highlight */}
        <div className={styles.shimmerHighlight} />

        {/* backdrop */}
        <div className={styles.shimmerBackdrop} />
      </button>
    )
  }
)

ShimmerButton.displayName = "ShimmerButton"
