// Magic UI Animated Shiny Text (https://magicui.design/r/animated-shiny-text.json),
// with its Tailwind classes moved to styles.module.css.

import {
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type FC,
} from "react"

import clsx from "clsx"

import styles from "./styles.module.css"

export interface AnimatedShinyTextProps extends ComponentPropsWithoutRef<"span"> {
  shimmerWidth?: number
}

export const AnimatedShinyText: FC<AnimatedShinyTextProps> = ({
  children,
  className,
  shimmerWidth = 100,
  ...props
}) => {
  return (
    <span
      style={
        {
          "--shiny-width": `${shimmerWidth}px`,
        } as CSSProperties
      }
      className={clsx(styles.shinyText, className)}
      {...props}
    >
      {children}
    </span>
  )
}
