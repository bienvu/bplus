"use client"

import { Card } from "@/components/ui/card"
import { Award, Users, Zap, Shield, HeartHandshake, TrendingUp } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const reasons = [
  {
    icon: Award,
    title: "Award-Winning Team",
    description: "Recognized industry experts with multiple awards for excellence in digital solutions.",
  },
  {
    icon: Users,
    title: "Dedicated Support",
    description: "A personal project manager and 24/7 support team at your service.",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Agile methodology ensures quick turnaround without compromising quality.",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Enterprise-grade security and 99.9% uptime guarantee for all projects.",
  },
  {
    icon: HeartHandshake,
    title: "Client-Centric",
    description: "Your success is our priority. We build lasting partnerships, not just projects.",
  },
  {
    icon: TrendingUp,
    title: "Proven Results",
    description: "Data-driven strategies that consistently deliver measurable ROI.",
  },
]

export default function WhyChooseUs() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>()

  return (
    <section ref={ref} className="py-28 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-primary font-semibold mb-4 uppercase tracking-wider text-sm">Why Bplus</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Why Businesses Choose Us</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We combine expertise, innovation, and dedication to deliver exceptional results for every client.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <Card
                key={index}
                className={`p-8 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-500 group bg-card ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: isVisible ? `${150 + index * 100}ms` : "0ms" }}
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                  <Icon className="text-primary group-hover:text-primary-foreground transition-colors" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{reason.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{reason.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
