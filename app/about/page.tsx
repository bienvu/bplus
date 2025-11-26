import { Button } from "@/components/ui/button"
import { Users, Target, Award, Lightbulb } from "lucide-react"
import Link from "next/link"

const values = [
  {
    icon: Target,
    title: "Results-Driven",
    description: "We focus on measurable outcomes that drive real business growth for our clients.",
  },
  {
    icon: Lightbulb,
    title: "Innovation First",
    description: "We stay ahead of trends and leverage cutting-edge technologies to deliver solutions.",
  },
  {
    icon: Users,
    title: "Client Partnership",
    description: "We work as an extension of your team, deeply understanding your goals and challenges.",
  },
  {
    icon: Award,
    title: "Excellence Always",
    description: "We maintain the highest standards in everything we create and deliver.",
  },
]

const team = [
  {
    name: "Sarah Chen",
    role: "CEO & Founder",
    image: "/professional-ceo-portrait.png",
  },
  {
    name: "Marcus Williams",
    role: "Head of Development",
    image: "/professional-developer-portrait.png",
  },
  {
    name: "Emily Rodriguez",
    role: "Marketing Director",
    image: "/marketing-director-portrait.png",
  },
  {
    name: "David Kim",
    role: "Lead Designer",
    image: "/professional-designer-portrait.png",
  },
]

export default function AboutPage() {
  return (
    <main className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">About Us</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6 text-balance">
            We Build Digital Experiences That <span className="text-primary">Matter</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Founded in 2018, B+ has grown from a small startup to a leading digital agency, helping businesses transform
            their online presence and achieve remarkable growth.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                B+ was born from a simple belief: every business deserves access to world-class digital marketing and
                web development. Our founders saw too many companies struggling with outdated websites and ineffective
                marketing strategies.
              </p>
              <p>
                Today, we've helped over 200 clients across various industries achieve their digital goals. From
                startups to enterprise companies, we bring the same level of dedication and expertise to every project.
              </p>
              <p>
                Our team of 25+ specialists combines creativity with technical excellence to deliver solutions that not
                only look great but perform exceptionally.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="/modern-office-collaboration.png"
              alt="B+ team collaborating in office"
              className="rounded-2xl shadow-xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl">
              <div className="text-4xl font-bold">200+</div>
              <div className="text-sm opacity-90">Successful Projects</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">Our Values</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">What Drives Us Forward</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">Our Team</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">Meet the Experts</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="group">
                <div className="relative overflow-hidden rounded-xl mb-4">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full aspect-square object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <h3 className="font-semibold text-lg">{member.name}</h3>
                <p className="text-muted-foreground text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Work Together?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Let's discuss how we can help transform your digital presence and drive real results for your business.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
