import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Phone, MessageCircle, CheckCircle, Shield, Clock, Star,
  Heart, Users, ChevronDown, ChevronUp, ArrowRight
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { SEO } from "@/components/SEO";
import { DNABackground } from "@/components/DNABackground";

const services = [
  { title: "Nursing Care at Home in Bangalore", desc: "Skilled RN/GNM nurses for wound care, injections, IV therapy & post-operative recovery.", icon: "🩺" },
  { title: "ICU at Home Services in Bangalore", desc: "Trained staff for critical care monitoring & support at home — complements hospital treatment.", icon: "🏥" },
  { title: "Elder Care Services in Bangalore", desc: "Compassionate full-time or part-time care for seniors — dementia, palliative & daily support.", icon: "🧓" },
  { title: "Physiotherapy at Home in Bangalore", desc: "Certified physiotherapists for post-surgery rehab, stroke recovery & mobility improvement.", icon: "🦽" },
  { title: "Medical Equipment & Devices in Bangalore", desc: "Rent or purchase oxygen concentrators, hospital beds, wheelchairs & more at home.", icon: "🔬" },
  { title: "Lab Tests at Home in Bangalore", desc: "Blood tests, urine analysis & diagnostic sample collection from your home in Bangalore.", icon: "🧪" },
  { title: "Medicine Delivery in Bangalore", desc: "Timely delivery of prescribed medicines and healthcare supplies to your doorstep.", icon: "💊" },
  { title: "Speech Therapist at Home in Bangalore", desc: "Certified speech therapists for stroke patients, swallowing disorders & communication rehab.", icon: "🗣️" },
  { title: "Doctor Consultation at Home in Bangalore", desc: "Qualified doctors visit your home for assessment, diagnosis & care plan guidance.", icon: "👨‍⚕️" },
  { title: "Baby & Mother Care at Home in Bangalore", desc: "Postpartum nursing & newborn support — trained baby nurses for mother and infant care.", icon: "👶" },
  { title: "Stroke Care & Rehabilitation at Home in Bangalore", desc: "Integrated stroke recovery — nursing, physiotherapy & speech therapy under one care plan.", icon: "🧠" },
];

const whyChooseUs = [
  { icon: Shield, title: "Verified Professionals", desc: "Every caregiver and nurse is background-checked, trained, and reference-verified before deployment." },
  { icon: Clock, title: "Fast Deployment", desc: "We understand urgency. Most requests are fulfilled within 24–48 hours of assessment." },
  { icon: Heart, title: "Personalised Care Plan", desc: "Each patient gets a customised care plan aligned with their medical needs and home environment." },
  { icon: MessageCircle, title: "Transparent Communication", desc: "Regular updates to family members, dedicated support, and clear reporting throughout care." },
  { icon: Users, title: "Supervision & Support", desc: "Our coordinators actively supervise caregivers and are available for guidance and escalations." },
  { icon: CheckCircle, title: "Replacement Assistance", desc: "Need a change? We assist with caregiver replacement (subject to availability) without hassle." },
];

const testimonials = [
  { name: "Priya Ramesh", location: "Koramangala, Bangalore", text: "After my father's surgery, we were overwhelmed. Varolyn arranged a skilled nurse within 24 hours. The nurse was warm, professional, and my father recovered much faster than we expected. Highly recommended.", rating: 5 },
  { name: "Sanjay Iyer", location: "Indiranagar, Bangalore", text: "My mother has dementia and we needed someone patient and reliable. Varolyn's caregiver has been with us for 4 months now — she's become like family. The peace of mind is priceless.", rating: 5 },
  { name: "Meenakshi Subramaniam", location: "HSR Layout, Bangalore", text: "We needed a physiotherapist for my husband after his knee replacement. The sessions were professional, on time, and his recovery has been remarkable. Thank you, Varolyn team!", rating: 5 },
  { name: "Rohit Bhat", location: "JP Nagar, Bangalore", text: "The ICU-at-home support they arranged for my ailing parent was managed with such care and professionalism. Having trained staff at home made a difficult time much more bearable.", rating: 5 },
];

const faqs = [
  { q: "How do I get a home nurse in Bangalore quickly?", a: "Call or WhatsApp us at 093820 04276. We assess your requirements, match the right professional, and typically deploy within 24–48 hours. For urgent needs, we prioritise deployment as fast as possible." },
  { q: "Are your nurses and caregivers background verified?", a: "Yes. Every professional undergoes thorough background verification, identity checks, and reference validation before joining our team. We do not deploy unverified staff." },
  { q: "What is the difference between a nurse and a caregiver?", a: "A nurse (RN or GNM) is clinically trained to administer medication, manage wounds, IVs, and complex medical needs. A caregiver assists with daily activities like bathing, feeding, companionship, and mobility support. We help you determine which you need." },
  { q: "Do you provide 24-hour caretaker service in Bangalore?", a: "Yes. We offer both 12-hour and 24-hour caretaker arrangements depending on the patient's needs and family preferences. Discuss your requirements with our coordinator for the best match." },
  { q: "What areas of Bangalore do you serve?", a: "We serve most parts of Bengaluru including Koramangala, Indiranagar, HSR Layout, Whitefield, JP Nagar, Jayanagar, BTM Layout, Banashankari, Yelahanka, and more. Contact us to confirm your area." },
  { q: "What is ICU at home in Bangalore?", a: "ICU at home involves trained staff coordination, monitoring support, and care assistance for critically ill patients who need hospital-grade attention in a home setting. It is not a replacement for a hospital ICU — it is a supportive service to complement medical care." },
  { q: "Can I get physiotherapy at home in Bangalore?", a: "Yes. Our certified physiotherapists visit you at home for recovery after surgery, stroke, orthopaedic conditions, or general mobility improvement. Sessions are planned around your specific condition and goals." },
  { q: "Is there a minimum engagement period?", a: "We don't enforce a rigid minimum, but we encourage at least a week of trial to assess compatibility and care quality. Our coordinators will discuss what works best for your situation." },
  { q: "What happens if I'm not satisfied with the caregiver?", a: "We offer replacement assistance (subject to availability) without hassle. Your satisfaction and your loved one's wellbeing are our priorities. Just reach out to your coordinator." },
  { q: "How do I pay for the services?", a: "Our coordinators will walk you through all financial aspects during the consultation. We keep things transparent with no hidden charges. Pricing is not listed on our website — please call us for a personalised quote based on your care needs." },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * -10;
    setTilt({ x, y });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.5 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{ transform: `perspective(600px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      className="glass-card rounded-2xl p-6 flex flex-col gap-4 cursor-default group transition-shadow duration-300 hover:shadow-xl"
      data-testid={`card-service-${index}`}
    >
      <div className="text-3xl">{service.icon}</div>
      <div>
        <h3 className="font-semibold text-slate-800 text-base mb-1.5" style={{fontFamily:'Playfair Display,serif'}}>{service.title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed">{service.desc}</p>
      </div>
      <div className="flex gap-2 mt-auto pt-2">
        <a
          href="https://wa.me/919382004276"
          className="flex-1 text-center text-xs py-2 rounded-lg bg-green-50 text-green-700 font-semibold hover:bg-green-100 transition-colors border border-green-200"
          data-testid={`button-whatsapp-service-${index}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
        <a
          href="tel:09382004276"
          className="flex-1 text-center text-xs py-2 rounded-lg bg-primary/10 text-primary font-semibold hover:bg-primary/20 transition-colors border border-primary/20"
          data-testid={`button-call-service-${index}`}
        >
          Call
        </a>
      </div>
    </motion.div>
  );
}

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.04 }}
      className="border border-slate-200 rounded-2xl overflow-hidden"
      data-testid={`faq-item-${index}`}
    >
      <button
        className="w-full flex items-center justify-between px-5 py-4 text-left text-slate-800 font-medium text-sm hover:bg-accent/50 transition-colors"
        onClick={() => setOpen(!open)}
        data-testid={`faq-toggle-${index}`}
      >
        <span>{q}</span>
        {open ? <ChevronUp size={16} className="text-primary shrink-0 ml-2" /> : <ChevronDown size={16} className="text-slate-400 shrink-0 ml-2" />}
      </button>
      {open && (
        <div className="px-5 pb-5 text-slate-600 text-sm leading-relaxed bg-accent/20">
          {a}
        </div>
      )}
    </motion.div>
  );
}

export default function Home() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Varolyn Healthcare",
    "description": "Home healthcare services in Bangalore including home nursing, caregiver services, ICU at home, physiotherapy at home, and elder care.",
    "url": "https://varolyn.com",
    "telephone": "+91-93820-04276",
    "email": "beintouch@varolyn.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Wework, Prestige Atlanta, Koramangala 1A Block",
      "addressLocality": "Koramangala, Bengaluru",
      "addressRegion": "Karnataka",
      "postalCode": "560034",
      "addressCountry": "IN"
    },
    "areaServed": "Bengaluru",
    "serviceType": ["Home Nursing", "Caregiver Services", "ICU at Home", "Physiotherapy at Home", "Elder Care"]
  };

  return (
    <>
      <SEO
        title="Affordable Home Nursing and Caretaker Service in Bangalore"
        description="Varolyn Healthcare provides skilled, background-verified home nurses, caregivers, ICU at home, physiotherapy at home, and elder care in Bangalore. Call 093820 04276."
        jsonLd={localBusinessSchema}
      />

      {/* Hero */}
      <section className="hero-gradient pt-10 pb-16 px-4 overflow-hidden relative" data-testid="section-hero">
        <DNABackground opacity={0.06} color1="#0d9488" color2="#6366f1" />
        <div className="absolute top-0 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-56 h-56 bg-indigo-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-5"
            >
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              Trusted Home Healthcare — Bangalore
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 leading-tight mb-5"
            >
              Affordable Home Nursing and Caretaker Service in Bangalore
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-slate-600 text-base sm:text-lg leading-relaxed mb-7"
            >
              Compassionate elder care, palliative support, and patient care at home. Skilled, background-verified nurses and caregivers in Bengaluru — available when you need them most.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex flex-wrap gap-3"
            >
              <a
                href="https://wa.me/919382004276"
                className="flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white font-semibold px-6 py-3.5 rounded-2xl transition-colors shadow-lg shadow-green-200"
                data-testid="button-whatsapp-hero"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} />
                WhatsApp Us
              </a>
              <a
                href="tel:09382004276"
                className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-3.5 rounded-2xl transition-colors shadow-lg shadow-teal-200"
                data-testid="button-call-hero"
              >
                <Phone size={18} />
                093820 04276
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="hidden lg:block"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=900&q=85&auto=format"
                alt="Professional home healthcare nurse with patient in Bangalore"
                className="w-full h-[440px] object-cover object-center"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
              {/* Floating badge bottom-left */}
              <div className="absolute bottom-5 left-5 right-5">
                <div
                  className="glass-card rounded-2xl px-5 py-4 flex items-center justify-between"
                  style={{ background: "rgba(255,255,255,0.88)", backdropFilter: "blur(16px)" }}
                >
                  <div>
                    <p className="text-primary font-bold text-sm">Home Healthcare in Bangalore</p>
                    <p className="text-slate-500 text-xs mt-0.5">Verified professionals — available 24/7</p>
                  </div>
                  <div className="flex -space-x-2">
                    {["🩺","🏥","🦽"].map((ic, i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-accent border-2 border-white flex items-center justify-center text-sm">
                        {ic}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Top-right trust chip */}
              <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-green-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                Available Now
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-white py-8 border-y border-slate-100" data-testid="section-trust-badges">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4 lg:gap-8">
            {[
              { icon: Clock, label: "Quick Deployment" },
              { icon: MessageCircle, label: "Live Chat" },
              { icon: Shield, label: "Verified Caregivers" },
              { icon: CheckCircle, label: "Free Replacement*" },
              { icon: Heart, label: "Personalised Care" },
            ].map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-2 text-slate-600 text-sm font-medium"
                data-testid={`trust-badge-${i}`}
              >
                <Icon size={16} className="text-primary" />
                {label}
              </motion.div>
            ))}
          </div>
          <p className="text-center text-xs text-slate-400 mt-3">*Replacement subject to availability</p>
        </div>
      </section>

      {/* Services */}
      <section className="section-gradient py-16 px-4" data-testid="section-services">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">What We Offer</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-2 mb-3">Our Home Healthcare Services</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Comprehensive care services delivered by verified professionals — right to your home in Bangalore.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/services" data-testid="link-all-services">
              <span className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all text-sm">
                View all services <ArrowRight size={15} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Lead Form */}
      <section className="py-16 px-4 bg-white" data-testid="section-lead-form">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">Request a Callback</span>
              <h2 className="text-3xl font-bold text-slate-800 mt-2 mb-4">We've made it easy</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Fill in your details and we'll call you back to understand your needs and recommend the right care. No pressure, no obligation — just compassionate guidance.
              </p>
              <div className="space-y-3">
                {["Available 24 hours, 7 days a week", "Personalised consultation at no cost", "Quick callback within 2 hours"].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle size={16} className="text-primary shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-3xl p-7"
            >
              <ContactForm compact />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-gradient py-16 px-4 relative overflow-hidden" data-testid="section-why-us">
        <DNABackground opacity={0.04} color1="#0d9488" color2="#6366f1" />
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Why Varolyn</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-2 mb-3">Why Families in Bangalore Choose Us</h2>
            <p className="text-slate-500 max-w-xl mx-auto">We don't just provide a service — we earn your family's trust, one patient at a time.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card rounded-2xl p-6 flex gap-4"
                data-testid={`card-why-${i}`}
              >
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 text-sm mb-1" style={{fontFamily:'Playfair Display,serif'}}>{title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-16 px-4" data-testid="section-testimonials">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Testimonials</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-2 mb-3">What Bangalore Families Say</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6"
                data-testid={`card-testimonial-${i}`}
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-4 italic">"{t.text}"</p>
                <div>
                  <p className="font-semibold text-slate-800 text-sm">{t.name}</p>
                  <p className="text-slate-400 text-xs">{t.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-gradient py-16 px-4" data-testid="section-faq">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">FAQs</span>
            <h2 className="text-3xl font-bold text-slate-800 mt-2 mb-3">Frequently Asked Questions</h2>
            <p className="text-slate-500">Common questions about home healthcare in Bangalore.</p>
          </motion.div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cta-gradient py-14 px-4" data-testid="section-final-cta">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Need home healthcare today in Bangalore?</h2>
            <p className="text-white/80 mb-8 text-base">We're here around the clock. Reach us instantly by call or WhatsApp.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:09382004276"
                className="flex items-center gap-2 bg-white text-primary font-semibold px-7 py-3.5 rounded-2xl hover:bg-white/90 transition-colors shadow-xl"
                data-testid="button-call-cta"
              >
                <Phone size={18} />
                Call 093820 04276
              </a>
              <a
                href="https://wa.me/919382004276"
                className="flex items-center gap-2 bg-green-500 text-white font-semibold px-7 py-3.5 rounded-2xl hover:bg-green-400 transition-colors shadow-xl"
                data-testid="button-whatsapp-cta"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} />
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
