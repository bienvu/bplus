"use client"

import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Clock, User } from "lucide-react"
import { useState } from "react"

const featuredPost = {
  id: 1,
  title: "The Future of Digital Marketing: AI-Powered Strategies for 2025",
  excerpt:
    "Discover how artificial intelligence is revolutionizing digital marketing and learn actionable strategies to stay ahead of the competition.",
  category: "Digital Marketing",
  author: "Sarah Chen",
  date: "Nov 20, 2025",
  readTime: "8 min read",
  image: "/futuristic-ai-marketing-dashboard-with-analytics.jpg",
}

const blogPosts = [
  {
    id: 2,
    title: "10 Web Development Trends That Will Dominate 2025",
    excerpt:
      "From edge computing to AI-generated code, explore the technologies shaping the future of web development.",
    category: "Web Development",
    author: "Michael Park",
    date: "Nov 18, 2025",
    readTime: "6 min read",
    image: "/modern-web-dev-code.png",
  },
  {
    id: 3,
    title: "How to Build a High-Converting Landing Page",
    excerpt:
      "Learn the essential elements and psychological principles behind landing pages that convert visitors into customers.",
    category: "Conversion",
    author: "Emily Rodriguez",
    date: "Nov 15, 2025",
    readTime: "5 min read",
    image: "/landing-page-wireframe-design.jpg",
  },
  {
    id: 4,
    title: "SEO in 2025: What's Changed and What Works",
    excerpt: "A comprehensive guide to modern SEO strategies that help you rank higher and drive organic traffic.",
    category: "SEO",
    author: "David Kim",
    date: "Nov 12, 2025",
    readTime: "7 min read",
    image: "/seo-analytics-growth-chart.jpg",
  },
  {
    id: 5,
    title: "Building Scalable React Applications",
    excerpt:
      "Best practices for architecting React apps that can grow with your business without sacrificing performance.",
    category: "Web Development",
    author: "Michael Park",
    date: "Nov 10, 2025",
    readTime: "10 min read",
    image: "/react-component-architecture-diagram.jpg",
  },
  {
    id: 6,
    title: "The Psychology of Color in Digital Marketing",
    excerpt:
      "How color choices impact user behavior and conversion rates, with practical examples from successful brands.",
    category: "Design",
    author: "Emily Rodriguez",
    date: "Nov 8, 2025",
    readTime: "4 min read",
    image: "/color-palette-design-branding.jpg",
  },
  {
    id: 7,
    title: "Email Marketing Automation: A Complete Guide",
    excerpt: "From welcome sequences to re-engagement campaigns, master the art of automated email marketing.",
    category: "Digital Marketing",
    author: "Sarah Chen",
    date: "Nov 5, 2025",
    readTime: "9 min read",
    image: "/email-marketing-automation.png",
  },
]

const categories = ["All", "Digital Marketing", "Web Development", "SEO", "Design", "Conversion"]

export default function ClientBlogPage() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredPosts =
    activeCategory === "All" ? blogPosts : blogPosts.filter((post) => post.category === activeCategory)

  const showFeaturedPost = activeCategory === "All" || featuredPost.category === activeCategory

  return (
    <div className="min-h-screen bg-background">
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
              Our Blog
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Insights & <span className="text-primary">Ideas</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Expert perspectives on digital marketing, web development, and growing your business online.
            </p>
          </div>
        </section>

        {/* Categories Filter */}
        <section className="px-6 pb-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    activeCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Post */}
        {showFeaturedPost && (
          <section className="px-6 pb-16">
            <div className="max-w-6xl mx-auto">
              <Link href={`/blog/${featuredPost.id}`} className="group block">
                <Card className="overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="aspect-video md:aspect-auto relative overflow-hidden">
                      <img
                        src={featuredPost.image || "/placeholder.svg"}
                        alt={featuredPost.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">Featured</Badge>
                    </div>
                    <CardContent className="p-6 md:p-10 flex flex-col justify-center">
                      <Badge variant="outline" className="w-fit mb-4 border-accent/50 text-accent">
                        {featuredPost.category}
                      </Badge>
                      <h2 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-primary transition-colors text-balance">
                        {featuredPost.title}
                      </h2>
                      <p className="text-muted-foreground mb-6 text-pretty">{featuredPost.excerpt}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                        <span className="flex items-center gap-1">
                          <User size={14} />
                          {featuredPost.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={14} />
                          {featuredPost.readTime}
                        </span>
                        <span>{featuredPost.date}</span>
                      </div>
                      <span className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                        Read Article <ArrowRight size={16} />
                      </span>
                    </CardContent>
                  </div>
                </Card>
              </Link>
            </div>
          </section>
        )}

        {/* Blog Grid */}
        <section className="px-6 pb-24">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-8">
              {activeCategory === "All" ? "Latest Articles" : `${activeCategory} Articles`}
            </h2>
            {filteredPosts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">No articles found in this category.</p>
                <button onClick={() => setActiveCategory("All")} className="mt-4 text-primary hover:underline">
                  View all articles
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                  <Link key={post.id} href={`/blog/${post.id}`} className="group">
                    <Card className="h-full overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
                      <div className="aspect-video relative overflow-hidden">
                        <img
                          src={post.image || "/placeholder.svg"}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <CardContent className="p-6">
                        <Badge variant="outline" className="mb-3 border-accent/50 text-accent text-xs">
                          {post.category}
                        </Badge>
                        <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <User size={12} />
                            {post.author}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock size={12} />
                            {post.readTime}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="px-6 pb-24">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-primary text-primary-foreground overflow-hidden relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_hsl(var(--accent)/0.3),_transparent_50%)]" />
              <CardContent className="p-8 md:p-12 relative z-10 text-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Stay Ahead of the Curve</h2>
                <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
                  Subscribe to our newsletter for the latest insights on digital marketing and web development delivered
                  straight to your inbox.
                </p>
                <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/30"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-background text-foreground font-medium rounded-lg hover:bg-background/90 transition"
                  >
                    Subscribe
                  </button>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  )
}
