import Hero from "@/components/hero"
import TrustedBrands from "@/components/trusted-brands"
import Services from "@/components/services"
import WhyChooseUs from "@/components/why-choose-us"
import CaseStudies from "@/components/case-studies"
import Testimonials from "@/components/testimonials"
import CTA from "@/components/cta"

export default function Home() {
  return (
    <main className="bg-background text-foreground">
      <Hero />
      <TrustedBrands />
      <Services />
      <WhyChooseUs />
      <CaseStudies />
      <Testimonials />
      <CTA />
    </main>
  )
}
