import { motion } from "framer-motion";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { SEO } from "@/components/SEO";
import { ContactForm } from "@/components/ContactForm";

const services = [
  {
    id: "home-nursing",
    title: "Home Nursing Services in Bangalore",
    slug: "home-nursing",
    desc: `Our registered and general nursing practitioners (RNs/GNMs) provide skilled clinical care at your home — so your loved one can recover in comfort without repeated hospital visits.`,
    points: [
      "Wound dressing and post-operative care",
      "Injection administration and IV management",
      "Catheter and tracheostomy care",
      "Vital sign monitoring and health assessment",
      "Medication management and compliance support",
      "Coordination with treating doctors",
    ],
    keywords: "Home nursing services in Bangalore, skilled nursing at home Bangalore",
  },
  {
    id: "caregiver",
    title: "Caregiver / Caretaker Services in Bangalore",
    slug: "caregiver",
    desc: `Our trained caregivers and caretakers support patients with daily living activities, companionship, and personal care — available for 12-hour or 24-hour arrangements depending on your family's needs.`,
    points: [
      "Bathing, grooming, and personal hygiene assistance",
      "Meal preparation and feeding support",
      "Mobility assistance and fall prevention",
      "Companionship and emotional support",
      "Medication reminders and routine management",
      "Light housekeeping related to patient care",
    ],
    keywords: "Caretaker service in Bangalore, caregiver services Bangalore, 24 hour caretaker Bangalore",
  },
  {
    id: "icu-at-home",
    title: "ICU at Home in Bangalore",
    slug: "icu-at-home",
    desc: `For patients requiring intensive monitoring and care support, Varolyn coordinates at-home critical care services — staffed by trained professionals and designed to complement your treating physician's plan. Please note: this is a supportive care service and is not a replacement for a hospital ICU.`,
    points: [
      "Trained nursing staff for intensive patient monitoring",
      "Coordination of medical equipment setup at home",
      "Vital signs tracking and regular reporting",
      "Support for ventilator-dependent or post-ICU patients",
      "Liaison with hospital and treating physicians",
      "24/7 caregiver presence and family guidance",
    ],
    keywords: "ICU at home Bangalore, critical care at home Bangalore, home ICU support",
  },
  {
    id: "physiotherapy",
    title: "Physiotherapy at Home in Bangalore",
    slug: "physiotherapy",
    desc: `Our certified physiotherapists visit you at home to support recovery, improve mobility, and manage pain — tailored to your specific condition and goals.`,
    points: [
      "Post-operative rehabilitation (knee, hip, spine)",
      "Stroke recovery and neurological rehabilitation",
      "Orthopaedic and musculoskeletal pain management",
      "Geriatric physiotherapy for elderly patients",
      "Chest physiotherapy and respiratory support",
      "Customised home exercise programs",
    ],
    keywords: "Physiotherapy at home Bangalore, home physiotherapist Bangalore, physio at home",
  },
  {
    id: "elder-care",
    title: "Elder Care & Post-Operative Care at Home Bangalore",
    slug: "elder-care",
    desc: `Ageing at home with dignity requires thoughtful, skilled support. Our elder care and post-operative care programs are designed to give seniors and recovering patients the attention they deserve — safely and comfortably.`,
    points: [
      "Full-time or part-time elder companionship",
      "Dementia and Alzheimer's patient support",
      "Post-surgery recovery management",
      "Palliative and end-of-life care support",
      "Chronic illness management at home",
      "Coordinated support with specialist doctors",
    ],
    keywords: "Elder care Bangalore, elderly care at home Bangalore, post-operative care Bangalore",
  },
  {
    id: "hospital-attendants",
    title: "Hospital Attendants in Bangalore",
    slug: "hospital-attendants",
    desc: `When a family member is hospitalised, our trained attendants provide round-the-clock support — ensuring someone is always present, attentive, and communicating with the medical team on your behalf.`,
    points: [
      "24/7 hospital bedside attendance",
      "Patient comfort, hygiene, and feeding support",
      "Communication with nurses and ward staff",
      "Monitoring and reporting changes in condition",
      "Shift-based or continuous duty options",
    ],
    keywords: "Hospital attendant Bangalore, patient attendant services Bangalore",
  },
  {
    id: "travel-assistants",
    title: "Travel Assistants for Seniors Bangalore",
    slug: "travel-assistants",
    desc: `Travelling with a senior patient or someone with limited mobility requires careful planning and a trained companion. Our travel assistants ensure safe, comfortable journeys — locally or long distance.`,
    points: [
      "Airport, railway, and road travel accompaniment",
      "Mobility and wheelchair assistance during transit",
      "Medication management during travel",
      "Emergency preparedness and first-aid trained",
      "Available for domestic travel across India",
    ],
    keywords: "Travel assistant for elderly Bangalore, senior travel support Bangalore",
  },
  {
    id: "medical-equipment",
    title: "Medical Equipment Support at Home Bangalore",
    slug: "medical-equipment",
    desc: `Varolyn coordinates access to and management of medical equipment required at home — working with trusted suppliers to ensure you have the right tools for safe, effective care.`,
    points: [
      "Oxygen concentrators and cylinders",
      "Hospital beds and air mattresses",
      "Wheelchairs and mobility aids",
      "Suction machines and nebulisers",
      "Pulse oximeters and BP monitors",
      "Equipment coordination and vendor support",
    ],
    keywords: "Medical equipment at home Bangalore, oxygen concentrator on rent Bangalore, hospital bed rental Bangalore",
  },
];

function ServiceCTA() {
  return (
    <div className="flex flex-wrap gap-3 mt-6">
      <a
        href="tel:09382004276"
        className="flex items-center gap-2 bg-primary text-white font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-primary/90 transition-colors"
        data-testid="button-call-service-cta"
      >
        <Phone size={15} />
        Call Now
      </a>
      <a
        href="https://wa.me/919382004276"
        className="flex items-center gap-2 bg-green-500 text-white font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-green-400 transition-colors"
        data-testid="button-whatsapp-service-cta"
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={15} />
        WhatsApp Us
      </a>
      <Link href="/contact" data-testid="link-request-callback">
        <span className="flex items-center gap-2 border border-primary text-primary font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-accent transition-colors cursor-pointer">
          Request Callback <ArrowRight size={14} />
        </span>
      </Link>
    </div>
  );
}

export default function Services() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": services.map(s => ({
      "@type": "Question",
      "name": s.title,
      "acceptedAnswer": { "@type": "Answer", "text": s.desc }
    }))
  };

  return (
    <>
      <SEO
        title="Home Healthcare Services in Bangalore"
        description="Varolyn Healthcare offers home nursing, caregiver services, ICU at home, physiotherapy at home, elder care, and hospital attendants in Bangalore. Call 093820 04276."
        jsonLd={faqSchema}
      />

      {/* Hero */}
      <section className="hero-gradient py-14 px-4" data-testid="section-services-hero">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Our Services</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 mt-3 mb-4">Home Healthcare Services in Bangalore</h1>
            <p className="text-slate-600 max-w-2xl mx-auto text-base leading-relaxed">
              Skilled, background-verified professionals delivering compassionate care across all home healthcare disciplines — in Bangalore's homes since our founding.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="bg-white py-10 px-4" data-testid="section-services-list">
        <div className="max-w-5xl mx-auto space-y-16">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="scroll-mt-20"
              data-testid={`section-service-${service.id}`}
            >
              <div className="border-l-4 border-primary pl-6">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-3">{service.title}</h2>
                <p className="text-slate-600 leading-relaxed mb-5">{service.desc}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-slate-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
                <ServiceCTA />
              </div>
              {i < services.length - 1 && <hr className="mt-12 border-slate-100" />}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Callback form */}
      <section className="section-gradient py-16 px-4" data-testid="section-services-form">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Request a Callback</h2>
            <p className="text-slate-500">Tell us about your needs and we'll help you find the right care.</p>
          </div>
          <div className="glass-card rounded-3xl p-8">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cta-gradient py-14 px-4" data-testid="section-services-cta">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to get started?</h2>
          <p className="text-white/80 mb-7">Talk to our care coordinators — we'll guide you to the right solution.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:09382004276" className="flex items-center gap-2 bg-white text-primary font-semibold px-7 py-3.5 rounded-2xl" data-testid="button-call-services-cta">
              <Phone size={18} /> Call 093820 04276
            </a>
            <a href="https://wa.me/919382004276" className="flex items-center gap-2 bg-green-500 text-white font-semibold px-7 py-3.5 rounded-2xl" data-testid="button-whatsapp-services-cta" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
