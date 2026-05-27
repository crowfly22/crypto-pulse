import React from "react"
import { AuroraBackground } from "../react-bits/aurora-background"
import { BlurText } from "../react-bits/blur-text"
import { Marquee } from "../magic-ui/marquee"
import { Badge } from "../ui/badge"
import { TrendingUp } from "lucide-react"
import { marqueeItems } from "../../data/articles"

export function Hero() {
  return (
    <AuroraBackground className="min-h-[85vh]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        {/* Badge */}
        <div className="mb-8 flex justify-center">
          <Badge variant="secondary" className="gap-1.5 px-4 py-1.5 text-sm backdrop-blur-sm bg-white/10 border-white/20">
            <TrendingUp className="h-3.5 w-3.5 text-green-400" />
            <span className="text-green-400 font-semibold">Live</span>
            <span className="text-white/80">Market updates every minute</span>
          </Badge>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <BlurText
            text="Your Gateway to Crypto Intelligence"
            className="justify-center text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white"
            delay={40}
          />
        </div>

        {/* Subtitle */}
        <p
          className="mx-auto max-w-2xl text-center text-lg text-white/60 mb-12 animate-blur-in"
          style={{ animationDelay: "1.5s" }}
        >
          Stay ahead of the market with real-time analysis, expert insights, and comprehensive coverage of the blockchain revolution.
        </p>

        {/* Marquee Ticker */}
        <div className="relative mx-auto max-w-4xl">
          <Marquee duration="20s" className="bg-white/5 backdrop-blur-sm rounded-full border border-white/10 py-2">
            {marqueeItems.map((item, i) => (
              <span key={i} className="text-sm text-white/80 whitespace-nowrap mx-4 font-mono">
                {item}
                <span className="ml-4 text-white/20">•</span>
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </AuroraBackground>
  )
}
