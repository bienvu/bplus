"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function TrustedBrands() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>()

  const brands = [
    { name: "TechFlow", initial: "TF" },
    { name: "Innovate", initial: "IN" },
    { name: "CloudScale", initial: "CS" },
    { name: "DataSync", initial: "DS" },
    { name: "GrowthLab", initial: "GL" },
    { name: "NextGen", initial: "NG" },
    { name: "Quantum", initial: "QT" },
    { name: "Synergy", initial: "SY" },
  ]

  return (
    <section ref={ref} className="py-20 px-6 border-y border-border bg-muted/20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Trusted by Industry Leaders
          </p>
          <p className="text-muted-foreground text-sm">
            Join 500+ companies that have transformed their digital presence with us
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
          {brands.map((brand, index) => (
            <div
              key={index}
              className={`flex flex-col items-center justify-center group cursor-pointer transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: isVisible ? `${index * 75}ms` : "0ms" }}
            >
              <div className="w-16 h-16 rounded-xl bg-background border border-border flex items-center justify-center mb-2 group-hover:border-primary/50 group-hover:shadow-lg transition-all duration-300">
                <span className="text-xl font-bold text-muted-foreground/60 group-hover:text-primary transition-colors">
                  {brand.initial}
                </span>
              </div>
              <span className="text-xs font-medium text-muted-foreground/60 group-hover:text-muted-foreground transition-colors">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
