"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2, Phone, Mail, MessageCircle } from "lucide-react"
import Link from "next/link"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const benefits = [
  "Free initial consultation",
  "Custom strategy tailored to your goals",
  "Transparent pricing with no hidden fees",
  "Dedicated project manager",
  "30-day money-back guarantee",
  "Ongoing support & maintenance",
]

export default function CTA() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>()

  return (
    <section ref={ref} className="py-28 px-6 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_rgba(255,255,255,0.15)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,_rgba(255,255,255,0.08)_0%,_transparent_50%)]" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <p className="text-primary-foreground/70 font-semibold mb-4 uppercase tracking-wider text-sm">
              Let's Work Together
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-primary-foreground text-balance leading-tight">
              Ready to Accelerate Your Digital Growth?
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-10 leading-relaxed">
              Let's discuss how we can help you achieve your business goals with our proven digital strategies.
            </p>

            <ul className="grid sm:grid-cols-2 gap-3 mb-12">
              {benefits.map((benefit, index) => (
                <li
                  key={index}
                  className={`flex items-center gap-3 text-primary-foreground/90 transition-all duration-500 ${
                    isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                  }`}
                  style={{ transitionDelay: isVisible ? `${300 + index * 75}ms` : "0ms" }}
                >
                  <CheckCircle2 className="w-5 h-5 text-primary-foreground shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div
              className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-background text-primary hover:bg-background/90 h-14 px-10 text-base font-semibold shadow-lg"
                >
                  Start Your Project <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Link href="/case-studies">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 h-14 px-10 text-base font-semibold bg-transparent"
                >
                  View Our Work
                </Button>
              </Link>
            </div>
          </div>

          <div
            className={`space-y-6 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8 border border-primary-foreground/20">
              <p className="text-primary-foreground/60 text-sm font-semibold mb-8 uppercase tracking-wider">
                Why Choose Bplus
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-5xl font-bold text-primary-foreground">500+</p>
                  <p className="text-primary-foreground/70 mt-1">Successful Projects</p>
                </div>
                <div>
                  <p className="text-5xl font-bold text-primary-foreground">98%</p>
                  <p className="text-primary-foreground/70 mt-1">Client Satisfaction</p>
                </div>
                <div>
                  <p className="text-5xl font-bold text-primary-foreground">$50M+</p>
                  <p className="text-primary-foreground/70 mt-1">Revenue Generated</p>
                </div>
                <div>
                  <p className="text-5xl font-bold text-primary-foreground">24/7</p>
                  <p className="text-primary-foreground/70 mt-1">Support Available</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Phone, label: "Call Us" },
                { icon: Mail, label: "Email Us" },
                { icon: MessageCircle, label: "Live Chat" },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-4 border border-primary-foreground/20 text-center group hover:bg-primary-foreground/20 transition-all duration-500 cursor-pointer ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: isVisible ? `${500 + index * 100}ms` : "0ms" }}
                >
                  <item.icon className="w-6 h-6 text-primary-foreground mx-auto mb-2" />
                  <p className="text-xs text-primary-foreground/70">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
