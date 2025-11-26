"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"

const services = [
  { href: "/services/digital-marketing", label: "Digital Marketing" },
  { href: "/services/web-development", label: "Web Development" },
  { href: "/services/mobile-solutions", label: "Mobile Solutions" },
  { href: "/services/analytics", label: "Analytics & Insights" },
  { href: "/services/seo-optimization", label: "SEO Optimization" },
  { href: "/services/brand-identity", label: "Brand Identity" },
  { href: "/services/maintenance", label: "Maintenance & Support" },
  { href: "/services/custom-solutions", label: "Custom Solutions" },
]

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
]

export { Header }
export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const pathname = usePathname()

  const isServicesActive = pathname.startsWith("/services")

  return (
    <header className="fixed w-full top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent"
        >
          B+
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className={cn(
              "text-sm transition",
              pathname === "/" ? "text-primary font-medium" : "text-muted-foreground hover:text-primary",
            )}
          >
            Home
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className={cn(
                  "text-sm transition flex items-center gap-1 outline-none",
                  isServicesActive ? "text-primary font-medium" : "text-muted-foreground hover:text-primary",
                )}
              >
                Services
                <ChevronDown className="h-3 w-3" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <DropdownMenuItem asChild>
                <Link href="/services" className="w-full font-medium">
                  All Services
                </Link>
              </DropdownMenuItem>
              <div className="h-px bg-border my-1" />
              {services.map((service) => (
                <DropdownMenuItem key={service.href} asChild>
                  <Link href={service.href} className={cn("w-full", pathname === service.href && "bg-accent")}>
                    {service.label}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {navLinks.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm transition",
                pathname === link.href ? "text-primary font-medium" : "text-muted-foreground hover:text-primary",
              )}
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
          <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/contact">Get Started</Link>
          </Button>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Content */}
      {isOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <nav className="flex flex-col gap-2 p-6">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className={cn(
                "text-sm py-2 transition",
                pathname === "/" ? "text-primary font-medium" : "text-muted-foreground hover:text-primary",
              )}
            >
              Home
            </Link>

            <div>
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className={cn(
                  "text-sm py-2 transition flex items-center justify-between w-full",
                  isServicesActive ? "text-primary font-medium" : "text-muted-foreground hover:text-primary",
                )}
              >
                Services
                <ChevronDown className={cn("h-4 w-4 transition-transform", servicesOpen && "rotate-180")} />
              </button>
              {servicesOpen && (
                <div className="pl-4 flex flex-col gap-1 mt-1">
                  <Link
                    href="/services"
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "text-sm py-2 transition font-medium",
                      pathname === "/services" ? "text-primary" : "text-muted-foreground hover:text-primary",
                    )}
                  >
                    All Services
                  </Link>
                  {services.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "text-sm py-2 transition",
                        pathname === service.href
                          ? "text-primary font-medium"
                          : "text-muted-foreground hover:text-primary",
                      )}
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-sm py-2 transition",
                  pathname === link.href ? "text-primary font-medium" : "text-muted-foreground hover:text-primary",
                )}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild className="w-full mt-2 bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/contact">Get Started</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
