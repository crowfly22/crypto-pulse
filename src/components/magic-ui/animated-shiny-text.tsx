import React from "react"
import { cn } from "../../lib/utils"

interface AnimatedShinyTextProps {
  children: React.ReactNode
  className?: string
}

export function AnimatedShinyText({ children, className }: AnimatedShinyTextProps) {
  return (
    <p
      className={cn(
        "animate-shimmer inline-block bg-[length:250%_100%] bg-clip-text text-transparent",
        "bg-gradient-to-r from-neutral-900 via-neutral-500 to-neutral-900 dark:from-neutral-100 dark:via-neutral-400 dark:to-neutral-100",
        className
      )}
    >
      {children}
    </p>
  )
}
