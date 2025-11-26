"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const caseStudies = [
  {
    title: "E-Commerce Platform Redesign",
    category: "Web Development",
    client: "RetailMax",
    description: "Complete redesign of legacy e-commerce platform resulting in significant conversion improvements.",
    image: "/modern-ecommerce-dashboard.png",
    stats: [
      { label: "Conversion Rate", value: "+145%" },
      { label: "Page Load Speed", value: "2.1s" },
      { label: "Revenue Growth", value: "+89%" },
    ],
  },
  {
    title: "Multi-Channel Marketing Campaign",
    category: "Digital Marketing",
    client: "FinanceHub",
    description: "Integrated marketing strategy across search, social, and email channels for a fintech startup.",
    image: "/marketing-analytics-dashboard.jpg",
    stats: [
      { label: "Lead Generation", value: "+320%" },
      { label: "Cost Per Lead", value: "-45%" },
      { label: "Brand Awareness", value: "+200%" },
    ],
  },
  {
    title: "Enterprise Mobile Application",
    category: "Mobile Development",
    client: "HealthPlus",
    description: "Native iOS and Android application for healthcare provider with real-time patient monitoring.",
    image: "/healthcare-mobile-app.png",
    stats: [
      { label: "App Downloads", value: "50K+" },
      { label: "User Rating", value: "4.9★" },
      { label: "Daily Active Users", value: "12K" },
    ],
  },
]

export default function CaseStudies() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>()

  return (
    <section id="work" ref={ref} className="py-24 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div
          className={`flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div>
            <p className="text-primary font-semibold mb-3 uppercase tracking-wider text-sm">Our Work</p>
            <h2 className="text-4xl md:text-5xl font-bold text-balance">Results That Speak for Themselves</h2>
          </div>
          <Link href="/case-studies">
            <Button variant="outline" className="h-12 px-6 bg-transparent">
              View All Projects <ArrowRight className="ml-2" size={18} />
            </Button>
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <Card
              key={index}
              className={`overflow-hidden border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-500 group bg-card ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
              style={{ transitionDelay: isVisible ? `${200 + index * 150}ms` : "0ms" }}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={study.image || "/placeholder.svg"}
                  alt={study.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {study.category}
                  </span>
                  <span className="text-xs text-muted-foreground">• {study.client}</span>
                </div>
                <h3 className="text-xl font-bold mb-3">{study.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{study.description}</p>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                  {study.stats.map((stat, idx) => (
                    <div key={idx} className="text-center">
                      <p className="text-lg font-bold text-primary">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
