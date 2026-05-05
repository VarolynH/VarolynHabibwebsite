import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { SEO } from "@/components/SEO";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
    alt: "Home nursing in Bangalore",
    caption: "Home nursing in Bangalore — skilled nurses providing bedside care",
  },
  {
    src: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=800&q=80",
    alt: "Caretaker service in Koramangala",
    caption: "Caretaker service in Koramangala — compassionate daily assistance",
  },
  {
    src: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&q=80",
    alt: "Elderly care at home Bangalore",
    caption: "Elder care at home Bangalore — dignified support for seniors",
  },
  {
    src: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=800&q=80",
    alt: "Physiotherapy at home Bangalore",
    caption: "Physiotherapy at home in Bangalore — guided mobility recovery",
  },
  {
    src: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=800&q=80",
    alt: "Patient care at home Bangalore",
    caption: "Patient care at home Bangalore — personalised, attentive support",
  },
  {
    src: "https://images.unsplash.com/photo-1666214280391-8ff5bd3c0bf0?w=800&q=80",
    alt: "Home healthcare Bengaluru",
    caption: "Home healthcare in Bengaluru — medical professionals at your door",
  },
  {
    src: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&q=80",
    alt: "ICU at home care Bangalore",
    caption: "ICU support at home — trained staff for critical care coordination",
  },
  {
    src: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&q=80",
    alt: "Nursing caregiver Bangalore",
    caption: "Nursing caregiver services in Bangalore — round-the-clock clinical support",
  },
];

export default function Gallery() {
  return (
    <>
      <SEO
        title="Gallery — Home Healthcare in Bangalore"
        description="See Varolyn Healthcare professionals providing home nursing, caregiver services, elder care, and physiotherapy at home across Bangalore."
      />

      {/* Hero */}
      <section className="hero-gradient py-14 px-4" data-testid="section-gallery-hero">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Gallery</span>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-3 mb-4">Care, Captured</h1>
            <p className="text-slate-600 max-w-xl mx-auto leading-relaxed">
              A glimpse into the warmth, professionalism, and dignity with which Varolyn Healthcare professionals care for patients at home across Bangalore.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-white py-12 px-4" data-testid="section-gallery-grid">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {galleryImages.map((img, i) => (
              <motion.figure
                key={img.alt}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="glass-card rounded-2xl overflow-hidden group cursor-default"
                data-testid={`gallery-item-${i}`}
              >
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <figcaption className="p-3 text-xs text-slate-500 leading-relaxed">
                  {img.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-gradient py-14 px-4" data-testid="section-gallery-cta">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to bring care home?</h2>
          <p className="text-white/80 mb-7">Our team is ready to match you with the right professional.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:09382004276" className="flex items-center gap-2 bg-white text-primary font-semibold px-7 py-3.5 rounded-2xl" data-testid="button-call-gallery-cta">
              <Phone size={18} /> Call 093820 04276
            </a>
            <a href="https://wa.me/919382004276" className="flex items-center gap-2 bg-green-500 text-white font-semibold px-7 py-3.5 rounded-2xl" data-testid="button-whatsapp-gallery-cta" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
