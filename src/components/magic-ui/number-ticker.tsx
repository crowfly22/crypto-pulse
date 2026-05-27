import React, { useEffect, useRef, useState } from "react"
import { cn } from "../../lib/utils"

interface NumberTickerProps {
  value: number
  className?: string
  direction?: "up" | "down"
  delay?: number
}

export function NumberTicker({ value, className, direction = "up", delay = 0 }: NumberTickerProps) {
  const [displayValue, setDisplayValue] = useState(direction === "down" ? value : 0)
  const ref = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (hasAnimated.current) return
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          setTimeout(() => {
            const duration = 1500
            const startTime = Date.now()
            const startVal = direction === "down" ? value : 0
            const endVal = direction === "down" ? 0 : value

            const animate = () => {
              const elapsed = Date.now() - startTime
              const progress = Math.min(elapsed / duration, 1)
              const eased = 1 - Math.pow(1 - progress, 3)
              setDisplayValue(Math.round(startVal + (endVal - startVal) * eased))
              if (progress < 1) requestAnimationFrame(animate)
            }
            requestAnimationFrame(animate)
          }, delay)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value, direction, delay])

  return (
    <span ref={ref} className={cn("tabular-nums tracking-wider", className)}>
      {displayValue.toLocaleString()}
    </span>
  )
}
