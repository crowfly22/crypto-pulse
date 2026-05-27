import React from "react"
import { MagicCard } from "../magic-ui/magic-card"
import { CardContent, CardHeader } from "../ui/card"
import { Badge } from "../ui/badge"
import { Avatar, AvatarFallback } from "../ui/avatar"
import { Clock, ArrowRight, TrendingUp } from "lucide-react"
import { articles } from "../../data/articles"

export function Featured() {
  const featuredArticles = articles.filter((a) => a.featured)

  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-2">
            Featured Stories
          </h2>
          <p className="text-muted-foreground text-lg">
            The most important crypto news, handpicked by our editors
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {featuredArticles.map((article) => (
            <MagicCard
              key={article.id}
              className="group cursor-pointer"
              gradientColor="rgba(99, 102, 241, 0.15)"
            >
              <div className="relative overflow-hidden rounded-t-xl">
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 flex gap-2">
                  <Badge className="bg-blue-500/90 hover:bg-blue-600/90">{article.category}</Badge>
                  {article.trending && (
                    <Badge variant="secondary" className="gap-1 bg-green-500/20 text-green-400 border-green-500/30">
                      <TrendingUp className="h-3 w-3" />
                      Trending
                    </Badge>
                  )}
                </div>
              </div>
              <CardHeader className="pb-2">
                <h3 className="text-xl font-semibold leading-tight group-hover:text-blue-400 transition-colors line-clamp-2">
                  {article.title}
                </h3>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-7 w-7">
                      <AvatarFallback className="text-xs bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                        {article.author.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="text-sm">
                      <span className="font-medium">{article.author.name}</span>
                      <span className="text-muted-foreground ml-2">{article.readTime}</span>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-blue-400" />
                </div>
              </CardContent>
            </MagicCard>
          ))}
        </div>
      </div>
    </section>
  )
}
