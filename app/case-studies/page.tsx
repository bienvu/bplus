import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, TrendingUp, Users, Globe } from "lucide-react"
import Link from "next/link"

const caseStudies = [
  {
    id: 1,
    title: "E-Commerce Platform Redesign",
    client: "TechStyle Fashion",
    category: "Web Development",
    image: "/modern-ecommerce-fashion-website-mockup.jpg",
    description:
      "Complete redesign of an e-commerce platform that increased conversions by 150% and improved user experience across all devices.",
    results: [
      { label: "Conversion Rate", value: "+150%" },
      { label: "Page Load Time", value: "-60%" },
      { label: "Mobile Sales", value: "+200%" },
    ],
    tags: ["Next.js", "E-Commerce", "UX Design"],
  },
  {
    id: 2,
    title: "Brand Marketing Campaign",
    client: "GreenLeaf Organics",
    category: "Digital Marketing",
    image: "/organic-food-brand-marketing-campaign.jpg",
    description:
      "Multi-channel digital marketing campaign that established brand presence and drove significant market growth.",
    results: [
      { label: "Brand Awareness", value: "+300%" },
      { label: "Social Following", value: "+50K" },
      { label: "Revenue Growth", value: "+85%" },
    ],
    tags: ["SEO", "Social Media", "Content"],
  },
  {
    id: 3,
    title: "Mobile App Development",
    client: "FitPro Wellness",
    category: "Mobile Solutions",
    image: "/fitness-app-interface.png",
    description: "Cross-platform fitness app with AI-powered workout recommendations and real-time progress tracking.",
    results: [
      { label: "App Downloads", value: "100K+" },
      { label: "User Retention", value: "78%" },
      { label: "App Store Rating", value: "4.8★" },
    ],
    tags: ["React Native", "AI/ML", "Mobile"],
  },
  {
    id: 4,
    title: "SaaS Dashboard Redesign",
    client: "DataFlow Analytics",
    category: "Web Development",
    image: "/modern-saas-analytics-dashboard-interface.jpg",
    description: "Complete overhaul of a B2B analytics platform with improved data visualization and user workflows.",
    results: [
      { label: "User Productivity", value: "+40%" },
      { label: "Support Tickets", value: "-65%" },
      { label: "User Satisfaction", value: "92%" },
    ],
    tags: ["React", "Data Viz", "UX"],
  },
  {
    id: 5,
    title: "SEO & Content Strategy",
    client: "LegalTech Solutions",
    category: "Digital Marketing",
    image: "/legal-tech-company-website-seo-strategy.jpg",
    description:
      "Comprehensive SEO strategy and content marketing that positioned the client as an industry thought leader.",
    results: [
      { label: "Organic Traffic", value: "+400%" },
      { label: "Keyword Rankings", value: "Top 3" },
      { label: "Lead Generation", value: "+180%" },
    ],
    tags: ["SEO", "Content Strategy", "B2B"],
  },
  {
    id: 6,
    title: "Real Estate Platform",
    client: "HomeFind Pro",
    category: "Web Development",
    image: "/real-estate-property-search-platform.jpg",
    description: "Full-stack real estate platform with advanced search, virtual tours, and agent management system.",
    results: [
      { label: "Listings Viewed", value: "2M+" },
      { label: "Agent Signups", value: "+500" },
      { label: "Time on Site", value: "+120%" },
    ],
    tags: ["Next.js", "Maps API", "Real Estate"],
  },
]

const stats = [
  { icon: TrendingUp, value: "200+", label: "Projects Completed" },
  { icon: Users, value: "150+", label: "Happy Clients" },
  { icon: Globe, value: "25+", label: "Countries Served" },
]

export default function CaseStudiesPage() {
  return (
    <main className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Case Studies</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6 text-balance">
            Our Work <span className="text-primary">Speaks</span> for Itself
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Explore how we've helped businesses across industries transform their digital presence and achieve
            measurable results.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {caseStudies.map((study) => (
              <article
                key={study.id}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition duration-300"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={study.image || "/placeholder.svg"}
                    alt={study.title}
                    className="w-full aspect-video object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm">
                      {study.category}
                    </Badge>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-primary font-medium mb-2">{study.client}</p>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition">{study.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{study.description}</p>

                  {/* Results */}
                  <div className="grid grid-cols-3 gap-4 py-4 border-y border-border mb-4">
                    {study.results.map((result, i) => (
                      <div key={i} className="text-center">
                        <div className="text-lg font-bold text-primary">{result.value}</div>
                        <div className="text-xs text-muted-foreground">{result.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {study.tags.map((tag, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <Button variant="ghost" className="group/btn p-0 h-auto text-primary">
                    View Case Study
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition" />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Be Our Next Success Story?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Let's discuss how we can help your business achieve similar results with a tailored digital strategy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/contact">Start Your Project</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/about">Learn About Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
