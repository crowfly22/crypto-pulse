import React from "react"
import { NumberTicker } from "../magic-ui/number-ticker"
import { stats } from "../../data/articles"

export function Stats() {
  return (
    <section className="py-16 bg-muted/30 border-y">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold tracking-tight">
                <NumberTicker value={stat.value} className="text-foreground" />
                {stat.value >= 1000 && <span className="text-blue-500">+</span>}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
