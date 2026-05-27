import React, { useState } from "react"
import { RainbowButton } from "../magic-ui/rainbow-button"
import { AnimatedShinyText } from "../magic-ui/animated-shiny-text"
import { Input } from "../ui/input"
import { Mail, Sparkles } from "lucide-react"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail("")
    }
  }

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-4 flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
        </div>

        <AnimatedShinyText className="text-3xl font-bold sm:text-4xl mb-4">
          Stay in the Loop
        </AnimatedShinyText>

        <p className="text-muted-foreground text-lg mb-8">
          Get the latest crypto insights delivered to your inbox. No spam, just alpha.
        </p>

        {subscribed ? (
          <div className="rounded-lg bg-green-500/10 border border-green-500/20 p-6">
            <p className="text-green-400 font-semibold text-lg">
              🎉 You&apos;re subscribed! Check your inbox for confirmation.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-3 max-w-md mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="email"
                placeholder="satoshi@bitcoin.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 h-12"
                required
              />
            </div>
            <RainbowButton type="submit" size="lg" className="shrink-0">
              Subscribe
            </RainbowButton>
          </form>
        )}

        <p className="text-xs text-muted-foreground mt-4">
          Join 125,000+ crypto enthusiasts. Unsubscribe anytime.
        </p>
      </div>
    </section>
  )
}
