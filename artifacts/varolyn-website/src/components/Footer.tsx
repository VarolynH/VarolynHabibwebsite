import { Link } from "wouter";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="mb-4">
              <img
                src="/varolyn-logo.png"
                alt="Varolyn Healthcare"
                className="h-14 w-auto object-contain brightness-0 invert"
                loading="lazy"
              />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Enriching Happiness — Compassionate, skilled home healthcare in Bangalore. Verified professionals, personalised care plans.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-base" style={{fontFamily:'Inter,sans-serif'}}>Quick Links</h3>
            <ul className="space-y-2">
              {[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "About Us", href: "/about" },
                { label: "Gallery", href: "/gallery" },
                { label: "Contact Us", href: "/contact" },
                { label: "Blogs", href: "/blogs" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g,'-')}`}>
                    <span className="text-slate-400 hover:text-primary transition-colors text-sm">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-base" style={{fontFamily:'Inter,sans-serif'}}>Our Services</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>Home Nursing Services</li>
              <li>Caregiver Services</li>
              <li>ICU at Home</li>
              <li>Physiotherapy at Home</li>
              <li>Elder Care</li>
              <li>Hospital Attendants</li>
              <li>Travel Assistants</li>
              <li>Medical Equipment</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-base" style={{fontFamily:'Inter,sans-serif'}}>Contact</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="tel:09382004276" className="flex items-start gap-2 text-slate-400 hover:text-primary transition-colors" data-testid="footer-phone">
                  <Phone size={15} className="mt-0.5 shrink-0" />
                  093820 04276
                </a>
              </li>
              <li>
                <a href="https://wa.me/919382004276" className="flex items-start gap-2 text-slate-400 hover:text-green-400 transition-colors" data-testid="footer-whatsapp" target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={15} className="mt-0.5 shrink-0" />
                  WhatsApp Us
                </a>
              </li>
              <li>
                <a href="mailto:beintouch@varolyn.com" className="flex items-start gap-2 text-slate-400 hover:text-primary transition-colors" data-testid="footer-email">
                  <Mail size={15} className="mt-0.5 shrink-0" />
                  beintouch@varolyn.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-slate-400">
                <MapPin size={15} className="mt-0.5 shrink-0" />
                <span>Wework, Prestige Atlanta, Koramangala, Bengaluru 560034</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800">
          <p className="text-slate-500 text-xs leading-relaxed mb-3">
            <strong className="text-slate-400">Service Areas:</strong> Bengaluru / Bangalore, Koramangala, HSR Layout, Indiranagar, Whitefield, JP Nagar, BTM Layout, Jayanagar, and surrounding areas.
          </p>
          <p className="text-slate-500 text-xs leading-relaxed">
            <strong className="text-slate-400">Disclaimer:</strong> Varolyn Healthcare facilitates home healthcare services. Availability depends on assessment, scheduling, and staff availability. For emergencies, contact your nearest hospital or ambulance service. *Free replacement subject to availability.
          </p>
          <p className="text-slate-600 text-xs mt-4">
            &copy; {new Date().getFullYear()} Varolyn Healthcare. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
