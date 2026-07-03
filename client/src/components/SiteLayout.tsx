import { useState } from "react";
import { useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ShaderAnimation } from "@/components/ui/shader-animation";
import { FloatingChat } from "@/components/FloatingChat";

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blog", label: "Blog" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="glass-nav sticky top-0 z-50">
        <div className="container flex h-16 items-center justify-between">
          <a href="/" className="font-display text-2xl tracking-tight text-foreground">
            AI-Solution
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="site-nav-link"
                data-active={location === link.href}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            className="md:hidden text-foreground p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="glass-nav-menu md:hidden border-t border-white/40 px-4 py-6 space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block site-nav-link text-base"
                data-active={location === link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Floating Chat Widget */}
      <FloatingChat />

      <footer className="border-t border-border mt-auto">
        <div className="container py-16">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-1">
              <p className="font-display text-xl mb-3">AI-Solution</p>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                Thoughtful AI and software engineering for organizations that value clarity over noise.
              </p>
            </div>
            <div>
              <p className="section-label mb-4">Services</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/services" className="hover:text-foreground transition-colors">Virtual Assistant</a></li>
                <li><a href="/services" className="hover:text-foreground transition-colors">Prototyping</a></li>
                <li><a href="/services" className="hover:text-foreground transition-colors">Engineering</a></li>
                <li><a href="/services" className="hover:text-foreground transition-colors">Consulting</a></li>
              </ul>
            </div>
            <div>
              <p className="section-label mb-4">Company</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/case-studies" className="hover:text-foreground transition-colors">Case Studies</a></li>
                <li><a href="/blog" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="/events" className="hover:text-foreground transition-colors">Events</a></li>
              </ul>
            </div>
            <div>
              <p className="section-label mb-4">Connect</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/contact" className="hover:text-foreground transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">GitHub</a></li>
                <li><a href="/admin" className="hover:text-foreground transition-colors text-xs opacity-50">Admin</a></li>
              </ul>
            </div>
          </div>
          <div className="editorial-divider pt-8 flex flex-col sm:flex-row justify-between gap-4 text-xs text-muted-foreground">
            <p>&copy; 2026 AI-Solution. All rights reserved.</p>
            <p className="tracking-wide">Designed with purpose.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function HeroSection({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden",
        className
      )}
    >
      <ShaderAnimation className="absolute inset-0" />
      <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
      <div className="container relative z-10">{children}</div>
    </section>
  );
}

export function PageHeader({
  label,
  title,
  description,
  align = "center",
  className,
}: {
  label?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <HeroSection>
      <header
        className={cn(
          "pt-16 pb-12 md:pt-24 md:pb-16 text-white",
          align === "center" && "text-center",
          className
        )}
      >
        {label && <p className="section-label mb-4 text-white/60">{label}</p>}
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-balance">
          {title}
        </h1>
        {description && (
          <p
            className={cn(
              "mt-6 text-base md:text-lg text-white/70 leading-relaxed max-w-2xl",
              align === "center" && "mx-auto"
            )}
          >
            {description}
          </p>
        )}
      </header>
    </HeroSection>
  );
}

export function SectionHeading({
  label,
  title,
  description,
  className,
}: {
  label?: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-12 md:mb-16", className)}>
      {label && <p className="section-label mb-3">{label}</p>}
      <h2 className="font-display text-3xl md:text-4xl leading-tight text-foreground">{title}</h2>
      {description && (
        <p className="mt-4 text-muted-foreground leading-relaxed max-w-xl">{description}</p>
      )}
    </div>
  );
}
