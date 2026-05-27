import React from "react"
import { ScrollProgress } from "./components/magic-ui/scroll-progress"
import { Header } from "./components/sections/header"
import { Hero } from "./components/sections/hero"
import { Featured } from "./components/sections/featured"
import { Stats } from "./components/sections/stats"
import { Articles } from "./components/sections/articles"
import { Newsletter } from "./components/sections/newsletter"
import { Footer } from "./components/sections/footer"

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Stats />
        <Featured />
        <Articles />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
