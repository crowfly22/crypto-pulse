import React from "react"
import { cn } from "../../lib/utils"

interface AuroraBackgroundProps {
  children: React.ReactNode
  className?: string
  showRadialGradient?: boolean
}

export function AuroraBackground({ children, className, showRadialGradient = true }: AuroraBackgroundProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 animate-aurora bg-[length:200%_200%]"
          style={{
            backgroundImage: `linear-gradient(135deg, 
              #0d0d2b 0%, 
              #1a0533 25%, 
              #0a1628 50%, 
              #1a0a2e 75%, 
              #0d0d2b 100%)`,
          }}
        />
        <div
          className="absolute inset-0 opacity-60 animate-aurora bg-[length:300%_300%]"
          style={{
            backgroundImage: `radial-gradient(ellipse at 20% 50%, rgba(120, 50, 255, 0.4) 0%, transparent 50%),
                             radial-gradient(ellipse at 80% 20%, rgba(50, 100, 255, 0.3) 0%, transparent 50%),
                             radial-gradient(ellipse at 50% 80%, rgba(200, 50, 255, 0.3) 0%, transparent 50%)`,
            animationDelay: "-4s",
          }}
        />
        {showRadialGradient && (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,black_70%)]" />
        )}
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  )
}
