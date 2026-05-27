import React, { useEffect, useRef, useState } from "react"
import { cn } from "../../lib/utils"

interface BlurTextProps {
  text: string
  className?: string
  delay?: number
}

export function BlurText({ text, className, delay = 50 }: BlurTextProps) {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={cn("flex flex-wrap", className)}>
      {text.split(" ").map((word, wordIdx) => (
        <span key={wordIdx} className="mr-[0.3em] inline-block">
          {word.split("").map((char, charIdx) => (
            <span
              key={charIdx}
              className={cn(
                "inline-block transition-all duration-700",
                visible ? "blur-0 opacity-100 translate-y-0" : "blur-md opacity-0 translate-y-4"
              )}
              style={{
                transitionDelay: `${(wordIdx * word.length + charIdx) * delay}ms`,
              }}
            >
              {char}
            </span>
          ))}
        </span>
      ))}
    </div>
  )
}
