import Link from "next/link"
import { Linkedin, Twitter, Github, Mail } from "lucide-react"

export { Footer }
export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted/5">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <Link
              href="/"
              className="text-2xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent mb-4 inline-block"
            >
              B+
            </Link>
            <p className="text-muted-foreground text-sm">
              Transforming ideas into digital excellence through strategic marketing and innovative development.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/services/digital-marketing" className="hover:text-primary transition">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link href="/services/web-development" className="hover:text-primary transition">
                  Web Development
                </Link>
              </li>
              <li>
                <Link href="/services/mobile-solutions" className="hover:text-primary transition">
                  Mobile Solutions
                </Link>
              </li>
              <li>
                <Link href="/services/analytics" className="hover:text-primary transition">
                  Analytics
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/about" className="hover:text-primary transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="hover:text-primary transition">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary transition">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition">
                <Github size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>&copy; 2025 B+ Digital. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-primary transition">
              Privacy Policy
            </Link>
            <Link href="/sitemap" className="hover:text-primary transition">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
