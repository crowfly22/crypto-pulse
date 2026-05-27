import React from "react"
import { Marquee } from "../magic-ui/marquee"
import { Separator } from "../ui/separator"
import { Zap } from "lucide-react"
import { marqueeItems } from "../../data/articles"

export function Footer() {
  const links = {
    Product: ["News", "Analysis", "DeFi Tracker", "Portfolio"],
    Company: ["About", "Careers", "Press", "Contact"],
    Resources: ["API", "Newsletter", "Podcast", "Research"],
    Legal: ["Privacy", "Terms", "Cookies", "Disclaimer"],
  }

  return (
    <footer className="border-t bg-background">
      {/* Ticker */}
      <Marquee duration="25s" className="bg-muted/50 py-3 border-b">
        {marqueeItems.map((item, i) => (
          <span key={i} className="text-sm text-muted-foreground whitespace-nowrap mx-6 font-mono">
            {item}
          </span>
        ))}
      </Marquee>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                <Zap className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold">
                Crypto<span className="text-blue-500">Pulse</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted source for cryptocurrency news, analysis, and insights since 2024.
            </p>
          </div>

          {/* Links */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="font-semibold mb-3 text-sm">{title}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 CryptoPulse. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {["Twitter", "Discord", "Telegram", "GitHub"].map((social) => (
              <a key={social} href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
