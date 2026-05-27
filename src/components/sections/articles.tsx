import React, { useState } from "react"
import { MagicCard } from "../magic-ui/magic-card"
import { CardContent, CardHeader } from "../ui/card"
import { Badge } from "../ui/badge"
import { Avatar, AvatarFallback } from "../ui/avatar"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs"
import { Clock, ArrowRight } from "lucide-react"
import { articles, categories } from "../../data/articles"

export function Articles() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filtered = activeCategory === "All"
    ? articles
    : articles.filter((a) => a.category === activeCategory)

  return (
    <section className="py-20 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-2">
            Latest Articles
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore the latest in crypto, DeFi, and Web3
          </p>
        </div>

        <Tabs defaultValue="All" onValueChange={setActiveCategory} className="mb-8">
          <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent p-0">
            {categories.map((cat) => (
              <TabsTrigger
                key={cat}
                value={cat}
                className="rounded-full px-4 py-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((cat) => (
            <TabsContent key={cat} value={cat} className="mt-6">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {(cat === "All" ? articles : articles.filter((a) => a.category === cat)).map(
                  (article) => (
                    <MagicCard
                      key={article.id}
                      className="group cursor-pointer"
                      gradientColor="rgba(139, 92, 246, 0.12)"
                    >
                      <div className="relative overflow-hidden rounded-t-xl">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <Badge className="absolute top-3 left-3 bg-black/50 hover:bg-black/60 backdrop-blur-sm">
                          {article.category}
                        </Badge>
                      </div>
                      <CardHeader className="pb-1">
                        <h3 className="text-base font-semibold leading-snug group-hover:text-blue-400 transition-colors line-clamp-2">
                          {article.title}
                        </h3>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                          {article.excerpt}
                        </p>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="text-[10px] bg-gradient-to-br from-purple-500 to-pink-600 text-white">
                              {article.author.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs text-muted-foreground">
                            {article.author.name} · {article.date}
                          </span>
                        </div>
                      </CardContent>
                    </MagicCard>
                  )
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
