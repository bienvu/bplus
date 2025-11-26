"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Award, Shield, Clock } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

function AnimatedCounter({ target, suffix = "", isVisible }: { target: number; suffix?: string; isVisible: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isVisible) return

    const duration = 2000
    const steps = 60
    const increment = target / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [target, isVisible])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [statsVisible, setStatsVisible] = useState(false)

  useEffect(() => {
    setIsLoaded(true)

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    const statsSection = document.getElementById("hero-stats")
    if (statsSection) observer.observe(statsSection)

    return () => observer.disconnect()
  }, [])

  return (
    <section className="pt-32 pb-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/8 via-transparent to-transparent" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary/3 to-accent/3 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto relative">
        <div
          className={`flex flex-wrap justify-center gap-6 mb-10 transition-all duration-700 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-medium text-primary">Trusted by 500+ businesses worldwide</span>
          </div>
          <div className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted border border-border">
            <Award className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Award-Winning Agency</span>
          </div>
          <div className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted border border-border">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Google Partner</span>
          </div>
        </div>

        <div className="text-center max-w-5xl mx-auto">
          <h1
            className={`text-5xl md:text-6xl lg:text-8xl font-bold leading-[1.1] mb-8 text-balance tracking-tight transition-all duration-700 delay-100 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            We Build Digital
            <span className="block bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
              Experiences That Convert
            </span>
          </h1>
          <p
            className={`text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-3xl mx-auto text-pretty transition-all duration-700 delay-200 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Transform your online presence with data-driven marketing strategies and cutting-edge web development. We
            deliver measurable results that grow your business.
          </p>

          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center mb-8 transition-all duration-700 delay-300 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-10 text-base font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all"
              >
                Get a Free Consultation <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-10 text-base font-semibold group bg-transparent border-2"
            >
              <Play className="mr-2 group-hover:text-primary transition-colors" size={20} />
              Watch Our Story
            </Button>
          </div>

          <div
            className={`flex items-center justify-center gap-2 text-sm text-muted-foreground transition-all duration-700 delay-[400ms] ${
              isLoaded ? "opacity-100" : "opacity-0"
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Response within 24 hours</span>
            <span className="mx-2">•</span>
            <span>No commitment required</span>
          </div>
        </div>

        <div
          id="hero-stats"
          className={`grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 pt-12 border-t border-border transition-all duration-700 ${
            statsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center group">
            <p className="text-4xl md:text-6xl font-bold text-foreground group-hover:text-primary transition-colors">
              <AnimatedCounter target={500} suffix="+" isVisible={statsVisible} />
            </p>
            <p className="text-muted-foreground mt-2 text-sm font-medium">Projects Delivered</p>
          </div>
          <div className="text-center group">
            <p className="text-4xl md:text-6xl font-bold text-foreground group-hover:text-primary transition-colors">
              <AnimatedCounter target={98} suffix="%" isVisible={statsVisible} />
            </p>
            <p className="text-muted-foreground mt-2 text-sm font-medium">Client Retention</p>
          </div>
          <div className="text-center group">
            <p className="text-4xl md:text-6xl font-bold text-foreground group-hover:text-primary transition-colors">
              <AnimatedCounter target={150} suffix="%" isVisible={statsVisible} />
            </p>
            <p className="text-muted-foreground mt-2 text-sm font-medium">Avg. ROI Increase</p>
          </div>
          <div className="text-center group">
            <p className="text-4xl md:text-6xl font-bold text-foreground group-hover:text-primary transition-colors">
              <AnimatedCounter target={12} suffix="+" isVisible={statsVisible} />
            </p>
            <p className="text-muted-foreground mt-2 text-sm font-medium">Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  )
}
