import React from "react"
import { cn } from "../../lib/utils"

interface RainbowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "default" | "sm" | "lg" | "icon"
}

export function RainbowButton({ children, className, size = "default", ...props }: RainbowButtonProps) {
  const sizeClasses = {
    default: "h-10 px-4 py-2",
    sm: "h-9 px-3",
    lg: "h-11 px-8",
    icon: "h-10 w-10",
  }

  return (
    <button
      className={cn(
        "relative inline-flex items-center justify-center rounded-md font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
        "bg-[length:200%_200%] animate-rainbow",
        "text-white shadow-md hover:shadow-lg",
        "bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500",
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
