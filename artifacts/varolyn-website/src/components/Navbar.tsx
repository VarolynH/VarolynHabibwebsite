import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
  { label: "Blogs", href: "/blogs" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-nav shadow-sm" : "bg-white/95"
      }`}
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-24">
          <Link href="/" data-testid="link-logo">
            <div className="flex items-center gap-2">
              <img
                src="/varolyn-logo.png"
                alt="Varolyn Healthcare Logo"
                className="h-16 sm:h-20 w-auto object-contain"
                loading="lazy"
              />
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} data-testid={`link-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}>
                <span
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    location === link.href
                      ? "text-primary bg-accent"
                      : "text-slate-600 hover:text-primary hover:bg-accent"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
            <a
              href="tel:09382004276"
              className="ml-2 flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors"
              data-testid="button-call-nav"
            >
              <Phone size={14} />
              Call Now
            </a>
          </div>

          <button
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-accent"
            onClick={() => setOpen(!open)}
            data-testid="button-mobile-menu"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-slate-100 shadow-lg">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} data-testid={`link-mobile-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}>
                <span
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    location === link.href
                      ? "bg-accent text-primary"
                      : "text-slate-700 hover:bg-accent hover:text-primary"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
            <div className="pt-2 flex gap-2">
              <a
                href="https://wa.me/919382004276"
                className="flex-1 text-center py-3 rounded-xl bg-green-500 text-white text-sm font-semibold"
                data-testid="button-whatsapp-mobile"
              >
                WhatsApp
              </a>
              <a
                href="tel:09382004276"
                className="flex-1 text-center py-3 rounded-xl bg-primary text-white text-sm font-semibold"
                data-testid="button-call-mobile"
              >
                Call Us
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
