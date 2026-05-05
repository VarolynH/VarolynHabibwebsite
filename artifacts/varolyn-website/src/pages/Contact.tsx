import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { SEO } from "@/components/SEO";
import { ContactForm } from "@/components/ContactForm";

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact Varolyn Healthcare — Home Nursing in Bangalore"
        description="Get in touch with Varolyn Healthcare for home nursing, caregiver, ICU at home, and physiotherapy services in Bangalore. Call 093820 04276 or WhatsApp us."
      />

      {/* Hero */}
      <section className="hero-gradient py-14 px-4" data-testid="section-contact-hero">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Contact Us</span>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-3 mb-4">We're here when you need us</h1>
            <p className="text-slate-600 max-w-xl mx-auto leading-relaxed">
              Reach our care coordinators by call, WhatsApp, or email. We respond promptly — because we understand that in healthcare, time matters.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="bg-white py-14 px-4" data-testid="section-contact-main">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl font-bold text-slate-800 mb-7">Get in Touch</h2>
            <div className="space-y-5">
              <a
                href="tel:09382004276"
                className="flex items-start gap-4 p-5 glass-card rounded-2xl hover:shadow-lg transition-shadow group"
                data-testid="contact-card-phone"
              >
                <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <Phone size={20} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Phone / Call</p>
                  <p className="text-slate-800 font-semibold text-base group-hover:text-primary transition-colors">093820 04276</p>
                  <p className="text-slate-500 text-xs mt-0.5">Available for calls and queries</p>
                </div>
              </a>

              <a
                href="https://wa.me/919382004276"
                className="flex items-start gap-4 p-5 glass-card rounded-2xl hover:shadow-lg transition-shadow group"
                data-testid="contact-card-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="w-11 h-11 bg-green-50 rounded-xl flex items-center justify-center shrink-0">
                  <MessageCircle size={20} className="text-green-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">WhatsApp</p>
                  <p className="text-slate-800 font-semibold text-base group-hover:text-green-600 transition-colors">+91 93820 04276</p>
                  <p className="text-slate-500 text-xs mt-0.5">Message us anytime</p>
                </div>
              </a>

              <a
                href="mailto:beintouch@varolyn.com"
                className="flex items-start gap-4 p-5 glass-card rounded-2xl hover:shadow-lg transition-shadow group"
                data-testid="contact-card-email"
              >
                <div className="w-11 h-11 bg-indigo-50 rounded-xl flex items-center justify-center shrink-0">
                  <Mail size={20} className="text-indigo-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Email</p>
                  <p className="text-slate-800 font-semibold text-base group-hover:text-indigo-600 transition-colors">beintouch@varolyn.com</p>
                  <p className="text-slate-500 text-xs mt-0.5">We respond within a few hours</p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-5 glass-card rounded-2xl" data-testid="contact-card-address">
                <div className="w-11 h-11 bg-amber-50 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin size={20} className="text-amber-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Office Address</p>
                  <p className="text-slate-800 font-medium text-sm leading-relaxed">
                    Wework, Prestige Atlanta,<br />
                    Koramangala 1A Block, Koramangala,<br />
                    Bengaluru, Karnataka 560034
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 glass-card rounded-2xl" data-testid="contact-card-hours">
                <div className="w-11 h-11 bg-teal-50 rounded-xl flex items-center justify-center shrink-0">
                  <Clock size={20} className="text-teal-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Availability</p>
                  <p className="text-slate-800 font-medium text-sm">Available 24 hours, 7 days a week</p>
                  <p className="text-slate-500 text-xs mt-0.5">For urgent needs, WhatsApp is fastest</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl font-bold text-slate-800 mb-7">Request a Callback</h2>
            <div className="glass-card rounded-3xl p-7">
              <ContactForm />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-slate-50 py-12 px-4" data-testid="section-map">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-800 mb-5 text-center">Find Us in Koramangala, Bengaluru</h2>
          <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200">
            <iframe
              title="Varolyn Healthcare Location — Koramangala Bengaluru"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.598523453617!2d77.61636731482219!3d12.934996990883556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15c7d2c7a8eb%3A0x5a5a5a5a5a5a5a5a!2sKoramangala%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1699000000000!5m2!1sen!2sin"
              width="100%"
              height="380"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              data-testid="map-embed"
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cta-gradient py-14 px-4" data-testid="section-contact-cta">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Need care urgently?</h2>
          <p className="text-white/80 mb-7">Don't wait — call or WhatsApp us right now.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:09382004276" className="flex items-center gap-2 bg-white text-primary font-semibold px-7 py-3.5 rounded-2xl" data-testid="button-call-contact-cta">
              <Phone size={18} /> Call 093820 04276
            </a>
            <a href="https://wa.me/919382004276" className="flex items-center gap-2 bg-green-500 text-white font-semibold px-7 py-3.5 rounded-2xl" data-testid="button-whatsapp-contact-cta" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
