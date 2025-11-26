"use client"

import { Card } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const testimonials = [
  {
    content:
      "Bplus transformed our online presence completely. Our website traffic increased by 300% and our conversion rates have never been better. Their team truly understands digital marketing.",
    author: "Sarah Mitchell",
    role: "CEO",
    company: "TechStart Inc.",
    rating: 5,
    image: "/professional-woman-headshot.png",
  },
  {
    content:
      "The web development team delivered beyond our expectations. The new e-commerce platform is fast, intuitive, and has significantly improved our customer experience.",
    author: "Michael Chen",
    role: "Director of Operations",
    company: "RetailMax",
    rating: 5,
    image: "/professional-man-headshot.png",
  },
  {
    content:
      "Working with Bplus was a game-changer for our startup. Their strategic approach to digital marketing helped us acquire customers at a fraction of our previous cost.",
    author: "Emily Rodriguez",
    role: "Marketing Director",
    company: "GrowthLab",
    rating: 5,
    image: "/professional-woman-executive-headshot.png",
  },
]

export default function Testimonials() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>()

  return (
    <section ref={ref} className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-primary font-semibold mb-4 uppercase tracking-wider text-sm">Testimonials</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">What Our Clients Say</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our partners have to say about working with us.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className={`p-8 border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-500 relative bg-card group ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
              }`}
              style={{ transitionDelay: isVisible ? `${200 + index * 150}ms` : "0ms" }}
            >
              <Quote
                className="absolute top-6 right-6 text-primary/10 group-hover:text-primary/20 transition-colors"
                size={48}
              />

              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-foreground leading-relaxed mb-8 relative z-10 text-lg">"{testimonial.content}"</p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.author}
                  className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
                />
                <div>
                  <p className="font-bold text-lg">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
