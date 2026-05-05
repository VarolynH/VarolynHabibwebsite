import { motion } from "framer-motion";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { SEO } from "@/components/SEO";
import { ContactForm } from "@/components/ContactForm";
import { ServicesQuickNav } from "@/components/ServicesQuickNav";

const services = [
  {
    id: "nursing-care",
    title: "Nursing Care at Home in Bangalore",
    slug: "nursing-care",
    desc: `Our registered and general nursing practitioners (RNs/GNMs) deliver skilled clinical care at your home — so your loved one recovers safely and comfortably without repeated hospital visits.`,
    points: [
      "Wound dressing and post-operative care",
      "Injection administration and IV management",
      "Catheter and tracheostomy care",
      "Vital sign monitoring and health assessment",
      "Medication management and compliance support",
      "Coordination with treating doctors",
    ],
    keywords: "Nursing care at home in Bangalore, home nursing Bangalore, skilled nurse at home Bangalore",
  },
  {
    id: "icu-at-home",
    title: "ICU at Home Services in Bangalore",
    slug: "icu-at-home",
    desc: `For patients requiring intensive monitoring and care support after hospitalisation, Varolyn coordinates at-home critical care — staffed by trained professionals to complement your treating physician's plan. This is a supportive service, not a replacement for a hospital ICU.`,
    points: [
      "Trained nursing staff for intensive patient monitoring",
      "Coordination of medical equipment setup at home",
      "Vital signs tracking and regular clinical reporting",
      "Support for ventilator-dependent or post-ICU patients",
      "Liaison with hospital and treating physicians",
      "24/7 caregiver presence and family guidance",
    ],
    keywords: "ICU at home services in Bangalore, critical care at home Bangalore, home ICU support Bangalore",
  },
  {
    id: "elder-care",
    title: "Elder Care Services in Bangalore",
    slug: "elder-care",
    desc: `Ageing at home with dignity requires thoughtful, skilled support. Our elder care services are designed for seniors who need daily assistance, companionship, or specialised clinical support — available 12 or 24 hours.`,
    points: [
      "Full-time or part-time elder companionship",
      "Dementia and Alzheimer's patient support",
      "Post-surgery and post-hospitalisation recovery",
      "Palliative and end-of-life care coordination",
      "Chronic illness monitoring and management",
      "Coordinated care with specialist physicians",
    ],
    keywords: "Elder care services in Bangalore, elderly care at home Bangalore, senior care Bangalore",
  },
  {
    id: "physiotherapy",
    title: "Physiotherapy at Home in Bangalore",
    slug: "physiotherapy",
    desc: `Our certified physiotherapists visit you at home to support recovery, restore mobility, and manage pain — with a personalised treatment plan tailored to your condition and goals.`,
    points: [
      "Post-operative rehabilitation (knee, hip, spine)",
      "Stroke recovery and neurological rehabilitation",
      "Orthopaedic and musculoskeletal pain management",
      "Geriatric physiotherapy for elderly patients",
      "Chest physiotherapy and respiratory support",
      "Customised home exercise programs",
    ],
    keywords: "Physiotherapy at home in Bangalore, home physiotherapist Bangalore, physio at home Bangalore",
  },
  {
    id: "medical-equipment",
    title: "Medical Equipment & Devices in Bangalore (Rent / Purchase)",
    slug: "medical-equipment",
    desc: `Varolyn coordinates access to essential medical equipment for home care — working with trusted suppliers to ensure you have the right devices delivered, set up, and supported at home.`,
    points: [
      "Oxygen concentrators and cylinders (rent/purchase)",
      "Hospital beds and pressure-relief air mattresses",
      "Wheelchairs, walkers, and mobility aids",
      "Suction machines and nebulisers",
      "Pulse oximeters and BP monitors",
      "Equipment coordination and vendor support",
    ],
    keywords: "Medical equipment at home Bangalore, oxygen concentrator on rent Bangalore, hospital bed rental Bangalore",
  },
  {
    id: "lab-tests",
    title: "Lab Tests at Home in Bangalore",
    slug: "lab-tests",
    desc: `Skip the clinic queue — our trained phlebotomists collect blood, urine, and other diagnostic samples from your home across Bangalore, with results delivered promptly through trusted partner labs.`,
    points: [
      "Blood tests (CBC, thyroid, sugar, lipid profile & more)",
      "Urine and stool sample collection at home",
      "HbA1c, liver function, kidney function tests",
      "Senior-friendly, gentle sample collection",
      "Reports shared digitally with your doctor",
      "Coverage across Bangalore locations",
    ],
    keywords: "Lab tests at home in Bangalore, blood test at home Bangalore, home sample collection Bangalore",
  },
  {
    id: "medicine-delivery",
    title: "Medicine Delivery in Bangalore",
    slug: "medicine-delivery",
    desc: `Timely delivery of prescribed medicines, supplements, and healthcare consumables to your doorstep in Bangalore — so you never miss a dose or make an unnecessary trip to the pharmacy.`,
    points: [
      "Prescription medicine delivery to your home",
      "Healthcare consumables (dressings, gloves, catheters)",
      "Coordination with local and chain pharmacies",
      "Regular medication refill reminders",
      "Same-day or scheduled delivery options",
      "Delivery across Bangalore and surrounding areas",
    ],
    keywords: "Medicine delivery in Bangalore, home medicine delivery Bangalore, pharmacy delivery Bangalore",
  },
  {
    id: "speech-therapy",
    title: "Speech Therapist at Home in Bangalore",
    slug: "speech-therapy",
    desc: `Our certified speech-language pathologists visit you at home to support communication recovery, swallowing difficulties, and speech rehabilitation — especially for stroke, neurological, or post-surgical patients.`,
    points: [
      "Speech and language therapy for stroke patients",
      "Dysphagia (swallowing disorder) assessment and rehab",
      "Aphasia and communication disorder therapy",
      "Voice therapy and articulation improvement",
      "Cognitive-communication therapy",
      "Family guidance on communication support at home",
    ],
    keywords: "Speech therapist at home in Bangalore, speech therapy at home Bangalore, home speech language pathologist Bangalore",
  },
  {
    id: "doctor-consultation",
    title: "Doctor Consultation at Home in Bangalore",
    slug: "doctor-consultation",
    desc: `Our qualified doctors visit patients at home in Bangalore for clinical assessments, diagnosis, prescription management, and care plan guidance — reducing unnecessary hospital trips for the elderly and mobility-limited patients.`,
    points: [
      "General physician home visits in Bangalore",
      "Clinical assessment and diagnosis",
      "Prescription review and medication management",
      "Post-hospitalisation follow-up consultations",
      "Coordination with specialist doctors",
      "Health monitoring for chronic conditions",
    ],
    keywords: "Doctor consultation at home in Bangalore, home doctor visit Bangalore, physician home visit Bangalore",
  },
  {
    id: "baby-mother-care",
    title: "Baby & Mother Care at Home in Bangalore (Postpartum & Newborn Support)",
    slug: "baby-mother-care",
    desc: `Bringing a newborn home is joyful — and demanding. Our trained baby nurses and postpartum caregivers support new mothers and infants at home in Bangalore with skilled, compassionate care during the critical early weeks.`,
    points: [
      "Newborn care and bathing by trained baby nurses",
      "Postpartum recovery support for new mothers",
      "Breastfeeding guidance and lactation support",
      "Infant feeding, swaddling, and sleep routine support",
      "Post-caesarean wound and recovery care",
      "12-hour or 24-hour baby nurse arrangements",
    ],
    keywords: "Baby care at home Bangalore, mother care after delivery Bangalore, postpartum care Bangalore, newborn care at home Bangalore",
  },
  {
    id: "stroke-care",
    title: "Stroke Care & Rehabilitation at Home in Bangalore",
    slug: "stroke-care",
    desc: `Stroke recovery demands consistency, patience, and coordinated multi-disciplinary care. Varolyn brings together nursing, physiotherapy, and speech therapy under one integrated home-care plan for stroke patients in Bangalore.`,
    points: [
      "Skilled nursing for post-stroke clinical management",
      "Physiotherapy for motor function and mobility recovery",
      "Speech therapy for aphasia and swallowing difficulties",
      "Cognitive and occupational therapy coordination",
      "Family training for at-home stroke care support",
      "Regular progress tracking and doctor liaison",
    ],
    keywords: "Stroke care at home Bangalore, stroke rehabilitation at home Bangalore, post-stroke care Bangalore",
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
        <div className="max-w-6xl mx-auto flex gap-10 items-start">
          <ServicesQuickNav />
          <div className="flex-1 space-y-16 min-w-0">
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
