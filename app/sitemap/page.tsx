import Link from "next/link"
import { ChevronRight } from "lucide-react"

const sitemapData = [
  {
    title: "Main Pages",
    links: [
      { name: "Home", href: "/" },
      { name: "About Us", href: "/about" },
      { name: "Services", href: "/services" },
      { name: "Case Studies", href: "/case-studies" },
      { name: "Blog", href: "/blog" },
      { name: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { name: "Digital Marketing", href: "/services/digital-marketing" },
      { name: "Web Development", href: "/services/web-development" },
      { name: "Mobile Solutions", href: "/services/mobile-solutions" },
      { name: "Analytics & Insights", href: "/services/analytics" },
      { name: "SEO Optimization", href: "/services/seo-optimization" },
      { name: "Brand Identity", href: "/services/brand-identity" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "/privacy-policy" },
      { name: "Terms of Service", href: "/terms" },
    ],
  },
]

export default function SitemapPage() {
  return (
    <main className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Navigation</span>
          <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-6">Sitemap</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find all pages and resources available on the B+ website.
          </p>
        </div>
      </section>

      {/* Sitemap Content */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {sitemapData.map((section, index) => (
              <div key={index}>
                <h2 className="text-xl font-bold mb-6 text-primary">{section.title}</h2>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        href={link.href}
                        className="flex items-center gap-2 text-muted-foreground hover:text-primary transition group"
                      >
                        <ChevronRight
                          size={16}
                          className="text-primary/50 group-hover:translate-x-1 transition-transform"
                        />
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
