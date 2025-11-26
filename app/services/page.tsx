import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BarChart3, Code2, Megaphone, Smartphone, ArrowRight, Search, Palette, Wrench, Sparkles } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: Megaphone,
    slug: "digital-marketing",
    title: "Digital Marketing",
    description:
      "Strategic campaigns across SEO, PPC, social media, and content marketing that drive qualified traffic and conversions.",
    features: ["SEO & SEM", "Social Media", "Content Strategy", "Email Marketing"],
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Code2,
    slug: "web-development",
    title: "Web Development",
    description:
      "Custom websites and web applications built with modern technology stacks for optimal performance and user experience.",
    features: ["Custom Development", "E-Commerce", "CMS Solutions", "API Integration"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Smartphone,
    slug: "mobile-solutions",
    title: "Mobile Solutions",
    description: "Native and cross-platform mobile apps designed for seamless user experiences across all devices.",
    features: ["iOS & Android", "React Native", "UI/UX Design", "App Optimization"],
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: BarChart3,
    slug: "analytics",
    title: "Analytics & Insights",
    description: "Data-driven decision making with comprehensive analytics, reporting, and actionable insights.",
    features: ["Performance Tracking", "A/B Testing", "Conversion Optimization", "Custom Reports"],
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Search,
    slug: "seo-optimization",
    title: "SEO Optimization",
    description: "Comprehensive search engine optimization to improve visibility and organic traffic to your website.",
    features: ["Technical SEO", "Link Building", "Local SEO", "Keyword Strategy"],
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Palette,
    slug: "brand-identity",
    title: "Brand Identity",
    description: "Complete brand identity development from logo design to comprehensive brand guidelines.",
    features: ["Logo Design", "Brand Guidelines", "Visual Identity", "Brand Strategy"],
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Wrench,
    slug: "maintenance",
    title: "Maintenance & Support",
    description:
      "Ongoing website maintenance, security updates, and technical support to keep your digital assets running smoothly.",
    features: ["24/7 Monitoring", "Security Updates", "Performance Optimization", "Bug Fixes"],
    color: "from-slate-500 to-zinc-500",
  },
  {
    icon: Sparkles,
    slug: "custom-solutions",
    title: "Custom Solutions",
    description:
      "Tailored digital solutions designed specifically for your unique business challenges and requirements.",
    features: ["Bespoke Development", "System Integration", "Automation", "Consulting"],
    color: "from-indigo-500 to-violet-500",
  },
]

export default function ServicesPage() {
  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-primary font-semibold mb-4 uppercase tracking-wider text-sm">Our Services</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Comprehensive Digital Solutions</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            End-to-end services designed to elevate your brand and drive measurable business growth across all digital
            channels.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <Link key={service.slug} href={`/services/${service.slug}`}>
                  <Card className="p-6 h-full border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300 group bg-card relative overflow-hidden">
                    <div
                      className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-100 transition-opacity`}
                    />

                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                      <Icon className="text-primary group-hover:text-primary-foreground transition-colors" size={26} />
                    </div>
                    <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-5">{service.description}</p>
                    <ul className="space-y-1.5 mb-5">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="text-xs text-muted-foreground flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center text-primary font-medium text-sm mt-auto">
                      Learn More <ArrowRight size={14} className="ml-1 group-hover:ml-2 transition-all" />
                    </div>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
            Let's discuss how our services can help you achieve your digital goals.
          </p>
          <Button asChild size="lg" variant="secondary" className="h-12 px-8">
            <Link href="/contact">
              Get in Touch <ArrowRight className="ml-2" size={18} />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
