import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  BarChart3,
  Code2,
  Megaphone,
  Smartphone,
  Search,
  Palette,
  ArrowRight,
  CheckCircle2,
  ArrowLeft,
  Zap,
  Target,
  Users,
  TrendingUp,
  Wrench,
  Sparkles,
} from "lucide-react"

const servicesData = {
  "digital-marketing": {
    icon: Megaphone,
    title: "Digital Marketing",
    subtitle: "Drive Growth with Strategic Marketing",
    description:
      "Our comprehensive digital marketing services help you reach your target audience, build brand awareness, and drive qualified leads through data-driven strategies.",
    heroImage: "/digital-marketing-dashboard.png",
    features: [
      {
        title: "Search Engine Marketing",
        description:
          "Strategic PPC campaigns on Google, Bing, and social platforms to maximize ROI and drive targeted traffic.",
      },
      {
        title: "Social Media Marketing",
        description: "Engaging content and campaigns across all major platforms to build community and brand loyalty.",
      },
      {
        title: "Content Marketing",
        description:
          "High-quality blog posts, videos, and infographics that establish thought leadership and drive organic growth.",
      },
      {
        title: "Email Marketing",
        description: "Personalized email campaigns with automation to nurture leads and increase customer retention.",
      },
    ],
    benefits: [
      "Increased brand visibility",
      "Higher quality leads",
      "Improved conversion rates",
      "Measurable ROI",
      "Targeted audience reach",
      "Competitive advantage",
    ],
    stats: [
      { value: "300%", label: "Average ROI" },
      { value: "2.5x", label: "Lead Increase" },
      { value: "85%", label: "Client Retention" },
    ],
    process: [
      { step: "1", title: "Discovery", description: "We analyze your business, competitors, and target audience." },
      { step: "2", title: "Strategy", description: "Develop a customized marketing plan aligned with your goals." },
      { step: "3", title: "Execution", description: "Launch campaigns across chosen channels with precision." },
      { step: "4", title: "Optimization", description: "Continuously refine strategies based on performance data." },
    ],
  },
  "web-development": {
    icon: Code2,
    title: "Web Development",
    subtitle: "Build Powerful Digital Experiences",
    description:
      "We create custom websites and web applications using cutting-edge technologies that deliver exceptional user experiences and drive business results.",
    heroImage: "/modern-web-development-code-editor.jpg",
    features: [
      {
        title: "Custom Web Applications",
        description: "Tailored solutions built with React, Next.js, and modern frameworks for scalable performance.",
      },
      {
        title: "E-Commerce Development",
        description:
          "Full-featured online stores with seamless checkout, inventory management, and payment integration.",
      },
      {
        title: "CMS Development",
        description: "Content management systems that empower your team to easily update and manage website content.",
      },
      {
        title: "API Development & Integration",
        description: "RESTful and GraphQL APIs that connect your systems and enable seamless data flow.",
      },
    ],
    benefits: [
      "Lightning-fast performance",
      "Mobile-first responsive design",
      "SEO-optimized structure",
      "Secure & scalable architecture",
      "Easy content management",
      "Third-party integrations",
    ],
    stats: [
      { value: "99.9%", label: "Uptime" },
      { value: "<2s", label: "Load Time" },
      { value: "50+", label: "Projects Delivered" },
    ],
    process: [
      { step: "1", title: "Planning", description: "Define requirements, user stories, and technical architecture." },
      { step: "2", title: "Design", description: "Create wireframes and high-fidelity UI/UX designs." },
      { step: "3", title: "Development", description: "Build with agile methodology and regular client feedback." },
      { step: "4", title: "Launch & Support", description: "Deploy, monitor, and provide ongoing maintenance." },
    ],
  },
  "mobile-solutions": {
    icon: Smartphone,
    title: "Mobile Solutions",
    subtitle: "Engage Users on Every Device",
    description:
      "Native and cross-platform mobile applications that deliver seamless experiences across iOS and Android, helping you connect with users wherever they are.",
    heroImage: "/mobile-app-development-ios-android.jpg",
    features: [
      {
        title: "iOS Development",
        description: "Native Swift applications optimized for Apple's ecosystem with intuitive interfaces.",
      },
      {
        title: "Android Development",
        description: "Kotlin-based apps that leverage Android's full potential across all device types.",
      },
      {
        title: "Cross-Platform Apps",
        description: "React Native and Flutter solutions for cost-effective multi-platform deployment.",
      },
      {
        title: "App Store Optimization",
        description: "Strategic ASO to improve visibility and downloads in app marketplaces.",
      },
    ],
    benefits: [
      "Native performance",
      "Cross-platform efficiency",
      "Offline functionality",
      "Push notifications",
      "Secure data handling",
      "Regular updates & support",
    ],
    stats: [
      { value: "4.8", label: "Avg App Rating" },
      { value: "1M+", label: "Downloads" },
      { value: "40+", label: "Apps Built" },
    ],
    process: [
      { step: "1", title: "Concept", description: "Define app goals, features, and target user personas." },
      { step: "2", title: "Prototype", description: "Create interactive prototypes for user testing." },
      { step: "3", title: "Build", description: "Develop with iterative sprints and quality assurance." },
      { step: "4", title: "Launch", description: "Deploy to app stores and monitor performance." },
    ],
  },
  analytics: {
    icon: BarChart3,
    title: "Analytics & Insights",
    subtitle: "Make Data-Driven Decisions",
    description:
      "Unlock the power of your data with comprehensive analytics solutions that provide actionable insights and drive informed business decisions.",
    heroImage: "/data-analytics-dashboard.png",
    features: [
      {
        title: "Performance Tracking",
        description: "Real-time dashboards monitoring KPIs across all your digital channels.",
      },
      { title: "A/B Testing", description: "Scientific experimentation to optimize conversions and user experience." },
      {
        title: "Conversion Optimization",
        description: "Data-driven strategies to improve funnel performance and reduce drop-offs.",
      },
      {
        title: "Custom Reporting",
        description: "Tailored reports and visualizations that matter most to your business.",
      },
    ],
    benefits: [
      "Real-time insights",
      "Predictive analytics",
      "Custom dashboards",
      "Automated reporting",
      "Attribution modeling",
      "ROI tracking",
    ],
    stats: [
      { value: "40%", label: "Conversion Lift" },
      { value: "500+", label: "Tests Run" },
      { value: "10TB+", label: "Data Processed" },
    ],
    process: [
      { step: "1", title: "Audit", description: "Evaluate current tracking and identify data gaps." },
      { step: "2", title: "Implement", description: "Set up proper tracking, tags, and data pipelines." },
      { step: "3", title: "Analyze", description: "Extract insights and identify optimization opportunities." },
      { step: "4", title: "Act", description: "Implement changes and measure impact continuously." },
    ],
  },
  "seo-optimization": {
    icon: Search,
    title: "SEO Optimization",
    subtitle: "Dominate Search Rankings",
    description:
      "Comprehensive SEO strategies that improve your organic visibility, drive qualified traffic, and establish your authority in search results.",
    heroImage: "/seo-optimization-search-engine-rankings.jpg",
    features: [
      {
        title: "Technical SEO",
        description: "Site audits, speed optimization, and technical fixes that improve crawlability and indexing.",
      },
      {
        title: "On-Page Optimization",
        description: "Content optimization, meta tags, and structured data implementation.",
      },
      {
        title: "Link Building",
        description: "White-hat strategies to earn high-quality backlinks and domain authority.",
      },
      {
        title: "Local SEO",
        description: "Optimize for local search with Google Business Profile and citation management.",
      },
    ],
    benefits: [
      "Higher search rankings",
      "Increased organic traffic",
      "Better user experience",
      "Long-term results",
      "Brand credibility",
      "Cost-effective growth",
    ],
    stats: [
      { value: "150%", label: "Traffic Growth" },
      { value: "Top 3", label: "Keyword Rankings" },
      { value: "200+", label: "Keywords Ranked" },
    ],
    process: [
      { step: "1", title: "Audit", description: "Comprehensive technical and content SEO analysis." },
      { step: "2", title: "Research", description: "Keyword research and competitive analysis." },
      { step: "3", title: "Optimize", description: "Implement on-page and technical improvements." },
      { step: "4", title: "Build", description: "Ongoing link building and content creation." },
    ],
  },
  "brand-identity": {
    icon: Palette,
    title: "Brand Identity",
    subtitle: "Create a Memorable Brand",
    description:
      "Complete brand identity development that captures your essence, resonates with your audience, and sets you apart from the competition.",
    heroImage: "/brand-identity-design-logo-mockup.jpg",
    features: [
      {
        title: "Logo Design",
        description: "Distinctive, versatile logos that embody your brand's personality and values.",
      },
      {
        title: "Brand Guidelines",
        description: "Comprehensive style guides ensuring consistency across all touchpoints.",
      },
      {
        title: "Visual Identity",
        description: "Color palettes, typography, imagery, and design elements that define your look.",
      },
      {
        title: "Brand Strategy",
        description: "Positioning, messaging, and voice that connect with your target audience.",
      },
    ],
    benefits: [
      "Memorable brand presence",
      "Consistent messaging",
      "Professional appearance",
      "Audience connection",
      "Competitive differentiation",
      "Brand loyalty",
    ],
    stats: [
      { value: "100+", label: "Brands Created" },
      { value: "95%", label: "Client Satisfaction" },
      { value: "Award", label: "Winning Designs" },
    ],
    process: [
      { step: "1", title: "Discovery", description: "Understand your vision, values, and target audience." },
      { step: "2", title: "Concept", description: "Develop creative concepts and design directions." },
      { step: "3", title: "Refine", description: "Iterate based on feedback until perfect." },
      { step: "4", title: "Deliver", description: "Provide complete brand assets and guidelines." },
    ],
  },
  maintenance: {
    icon: Wrench,
    title: "Maintenance & Support",
    subtitle: "Keep Your Digital Assets Running Smoothly",
    description:
      "Comprehensive website maintenance, security updates, and technical support services to ensure your digital platforms perform optimally 24/7.",
    heroImage: "/website-maintenance-dashboard-monitoring.jpg",
    features: [
      {
        title: "24/7 Monitoring",
        description: "Round-the-clock uptime monitoring with instant alerts and rapid response to any issues.",
      },
      {
        title: "Security Updates",
        description: "Regular security patches, vulnerability assessments, and protection against cyber threats.",
      },
      {
        title: "Performance Optimization",
        description: "Continuous optimization of speed, caching, and database performance for peak efficiency.",
      },
      {
        title: "Backup & Recovery",
        description: "Automated daily backups with disaster recovery plans to protect your data.",
      },
    ],
    benefits: [
      "Zero downtime guarantee",
      "Proactive issue prevention",
      "Regular security audits",
      "Performance reports",
      "Priority support access",
      "Cost-effective plans",
    ],
    stats: [
      { value: "99.9%", label: "Uptime Guarantee" },
      { value: "<1hr", label: "Response Time" },
      { value: "24/7", label: "Support Available" },
    ],
    process: [
      { step: "1", title: "Assessment", description: "Evaluate your current infrastructure and maintenance needs." },
      { step: "2", title: "Setup", description: "Implement monitoring tools and backup systems." },
      { step: "3", title: "Maintain", description: "Regular updates, patches, and performance optimization." },
      { step: "4", title: "Report", description: "Monthly reports on uptime, performance, and security." },
    ],
  },
  "custom-solutions": {
    icon: Sparkles,
    title: "Custom Solutions",
    subtitle: "Tailored Digital Solutions for Unique Challenges",
    description:
      "Bespoke digital solutions designed specifically for your unique business challenges. From complex integrations to custom automation, we build exactly what you need.",
    heroImage: "/custom-software-development-team-collaboration.jpg",
    features: [
      {
        title: "Bespoke Development",
        description:
          "Custom-built applications and systems designed from the ground up for your specific requirements.",
      },
      {
        title: "System Integration",
        description: "Seamlessly connect your existing tools, platforms, and databases for unified operations.",
      },
      {
        title: "Process Automation",
        description: "Automate repetitive tasks and workflows to increase efficiency and reduce human error.",
      },
      {
        title: "Technical Consulting",
        description: "Expert guidance on technology strategy, architecture decisions, and digital transformation.",
      },
    ],
    benefits: [
      "Tailored to your needs",
      "Scalable architecture",
      "Seamless integrations",
      "Increased efficiency",
      "Competitive advantage",
      "Future-proof solutions",
    ],
    stats: [
      { value: "100+", label: "Custom Projects" },
      { value: "50%", label: "Efficiency Gains" },
      { value: "100%", label: "Client Satisfaction" },
    ],
    process: [
      { step: "1", title: "Discover", description: "Deep dive into your business challenges and requirements." },
      { step: "2", title: "Architect", description: "Design the optimal solution architecture and technology stack." },
      { step: "3", title: "Build", description: "Develop your custom solution with agile methodology." },
      { step: "4", title: "Deploy", description: "Launch, train your team, and provide ongoing support." },
    ],
  },
}

type ServiceSlug = keyof typeof servicesData

export function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({ slug }))
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = servicesData[slug as ServiceSlug]

  if (!service) {
    notFound()
  }

  const Icon = service.icon

  return (
    <main className="pt-24">
      {/* Breadcrumb */}
      <div className="px-6 py-4 border-b border-border bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/services"
            className="text-sm text-muted-foreground hover:text-primary transition flex items-center gap-2"
          >
            <ArrowLeft size={16} /> Back to Services
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <Icon className="text-primary" size={32} />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">{service.title}</h1>
              <p className="text-xl text-primary font-medium mb-4">{service.subtitle}</p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">{service.description}</p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="h-12 px-8">
                  <Link href="/contact">
                    Get Started <ArrowRight className="ml-2" size={18} />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 px-8 bg-transparent">
                  <Link href="/case-studies">View Case Studies</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
                <img
                  src={service.heroImage || "/placeholder.svg"}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 bg-muted/30 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-3 gap-8">
            {service.stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary font-semibold mb-3 uppercase tracking-wider text-sm">What We Offer</p>
            <h2 className="text-3xl md:text-4xl font-bold">Key Features</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {service.features.map((feature, idx) => (
              <Card key={idx} className="p-8 border border-border hover:border-primary/30 transition-all">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <Zap className="text-primary" size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary font-semibold mb-3 uppercase tracking-wider text-sm">Why Choose Us</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Benefits You'll Experience</h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Partner with us to unlock these advantages and transform your digital presence.
              </p>
              <ul className="grid grid-cols-2 gap-4">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary shrink-0" size={20} />
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <Card className="p-6 text-center border border-border">
                <Target className="text-primary mx-auto mb-3" size={32} />
                <h4 className="font-bold mb-1">Targeted Approach</h4>
                <p className="text-sm text-muted-foreground">Strategies tailored to your goals</p>
              </Card>
              <Card className="p-6 text-center border border-border">
                <Users className="text-primary mx-auto mb-3" size={32} />
                <h4 className="font-bold mb-1">Expert Team</h4>
                <p className="text-sm text-muted-foreground">Industry specialists at your service</p>
              </Card>
              <Card className="p-6 text-center border border-border">
                <TrendingUp className="text-primary mx-auto mb-3" size={32} />
                <h4 className="font-bold mb-1">Proven Results</h4>
                <p className="text-sm text-muted-foreground">Track record of success</p>
              </Card>
              <Card className="p-6 text-center border border-border">
                <Zap className="text-primary mx-auto mb-3" size={32} />
                <h4 className="font-bold mb-1">Fast Execution</h4>
                <p className="text-sm text-muted-foreground">Quick turnaround times</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary font-semibold mb-3 uppercase tracking-wider text-sm">How We Work</p>
            <h2 className="text-3xl md:text-4xl font-bold">Our Process</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {service.process.map((step, idx) => (
              <div key={idx} className="relative">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg mb-4">
                  {step.step}
                </div>
                {idx < service.process.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-12 w-full h-0.5 bg-border" />
                )}
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Get Started with {service.title}?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help you achieve your goals. Get in touch for a free consultation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" variant="secondary" className="h-12 px-8">
              <Link href="/contact">
                Contact Us <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
            >
              <Link href="/services">Explore Other Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
