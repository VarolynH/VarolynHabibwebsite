import { motion } from "framer-motion";
import { Heart, Shield, Users, Phone, MessageCircle, CheckCircle } from "lucide-react";
import { SEO } from "@/components/SEO";

const steps = [
  { num: "01", title: "Reach Out", desc: "Call or WhatsApp us. Our care coordinator listens to your situation, asks the right questions, and understands exactly what type of care your loved one needs." },
  { num: "02", title: "Assessment & Matching", desc: "We assess the patient's condition, environment, and care requirements. We then match you with a verified professional whose skills, experience, and personality fit your needs." },
  { num: "03", title: "Care Begins", desc: "Your caregiver or nurse begins their duties with a thorough handover. We follow up regularly, stay in touch with the family, and adjust the care plan as needed." },
];

const coverageAreas = [
  "Koramangala", "Indiranagar", "HSR Layout", "BTM Layout", "Whitefield",
  "JP Nagar", "Jayanagar", "Banashankari", "Yelahanka", "Electronic City",
  "Marathahalli", "Hebbal", "Sadashivanagar", "Rajajinagar", "Malleshwaram",
];

const values = [
  { icon: Heart, title: "Empathy First", desc: "We train our professionals to lead with compassion. Clinical competence matters — but so does the warmth of human connection." },
  { icon: Shield, title: "Verified & Trusted", desc: "Every caregiver, nurse, and attendant undergoes thorough background checks, identity verification, and reference validation." },
  { icon: Users, title: "Patient-Centric", desc: "Care plans are built around the patient's specific condition, daily routine, preferences, and family dynamics — not a generic template." },
  { icon: CheckCircle, title: "Accountable Support", desc: "Our coordinators are actively involved — monitoring quality, responding to concerns, and ensuring continuity of care throughout." },
];

export default function About() {
  return (
    <>
      <SEO
        title="About Varolyn Healthcare — Home Healthcare in Bangalore"
        description="Learn about Varolyn Healthcare's mission, verification process, and how we deliver compassionate, professional home care in Bangalore. Call 093820 04276."
      />

      {/* Hero */}
      <section className="hero-gradient py-16 px-4" data-testid="section-about-hero">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">About Us</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 mt-3 mb-5">Human-Centred Healthcare with Empathy</h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              At Varolyn Healthcare, we believe that great care begins with a genuine understanding of the person — not just their diagnosis. We bring skilled professionals to Bangalore's homes so families can focus on being present, not managing logistics.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-white py-16 px-4" data-testid="section-mission">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-slate-800 mb-4">Our Mission</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                To make compassionate, high-quality home healthcare accessible to every family in Bangalore — not as a luxury, but as a right. We combine empathetic human care with thoughtful coordination, ensuring every patient receives the attention they deserve in the comfort of their own home.
              </p>
              <p className="text-slate-600 leading-relaxed">
                We exist because hospitals, however excellent, cannot replace the comfort of home. And home, however loving, sometimes needs professional support. We are that bridge.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="glass-card rounded-3xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  {values.map(({ icon: Icon, title, desc }) => (
                    <div key={title} className="p-4 bg-accent/50 rounded-2xl">
                      <Icon size={20} className="text-primary mb-2" />
                      <h3 className="font-semibold text-slate-800 text-sm mb-1" style={{fontFamily:'Playfair Display,serif'}}>{title}</h3>
                      <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="section-gradient py-16 px-4" data-testid="section-how-it-works">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Process</span>
            <h2 className="text-3xl font-bold text-slate-800 mt-2 mb-3">How It Works</h2>
            <p className="text-slate-500">Getting professional home care in Bangalore is simpler than you think.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="glass-card rounded-2xl p-6 relative"
                data-testid={`step-${step.num}`}
              >
                <div className="text-5xl font-bold text-primary/10 mb-3 leading-none" style={{fontFamily:'Playfair Display,serif'}}>{step.num}</div>
                <h3 className="font-semibold text-slate-800 text-base mb-2" style={{fontFamily:'Playfair Display,serif'}}>{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Verification */}
      <section className="bg-white py-16 px-4" data-testid="section-verification">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Trust & Safety</span>
            <h2 className="text-3xl font-bold text-slate-800 mt-2 mb-3">Our Verification Process</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              We believe your home should only welcome people who have earned trust. Our multi-step verification ensures that.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-5">
            {[
              { title: "Identity Verification", desc: "Government-issued ID (Aadhaar, PAN) verified for every professional." },
              { title: "Reference Checks", desc: "We contact previous employers or supervisors to validate experience and character." },
              { title: "Medical Credential Validation", desc: "Nursing and physiotherapy qualifications are verified with their issuing institutions." },
              { title: "Background Check", desc: "Criminal background screening for all professionals before onboarding." },
              { title: "Training Assessment", desc: "Practical skill assessment to ensure clinical and caregiving competency." },
              { title: "Ongoing Supervision", desc: "Our coordinators continue to monitor performance and address concerns proactively." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex gap-4 p-5 glass-card rounded-2xl"
                data-testid={`verification-item-${i}`}
              >
                <Shield size={18} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-800 text-sm mb-1">{item.title}</p>
                  <p className="text-slate-500 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Areas */}
      <section className="section-gradient py-14 px-4" data-testid="section-coverage">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Service Areas</span>
            <h2 className="text-3xl font-bold text-slate-800 mt-2 mb-4">Bangalore Coverage Areas</h2>
            <p className="text-slate-500 mb-8">We serve patients across Bengaluru. Don't see your area? Call us — we may still be able to help.</p>
            <div className="flex flex-wrap justify-center gap-2">
              {coverageAreas.map((area) => (
                <span key={area} className="px-3 py-1.5 bg-white border border-primary/20 text-primary text-sm rounded-full font-medium">
                  {area}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-slate-50 py-10 px-4" data-testid="section-disclaimer">
        <div className="max-w-3xl mx-auto">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-sm text-amber-800 leading-relaxed">
            <strong className="block mb-1">Important Disclaimer</strong>
            Varolyn Healthcare facilitates home healthcare services by connecting families with trained professionals. All clinical decisions remain the responsibility of the treating physician. Our services are intended to complement — not replace — hospital care. For medical emergencies, contact your nearest hospital or dial emergency services. Availability of specific staff is subject to assessment, scheduling, and location. Free replacement is subject to availability.
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-gradient py-14 px-4" data-testid="section-about-cta">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Let's talk about your loved one's care</h2>
          <p className="text-white/80 mb-7">Our coordinators are available to guide you — no pressure, no obligation.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:09382004276" className="flex items-center gap-2 bg-white text-primary font-semibold px-7 py-3.5 rounded-2xl" data-testid="button-call-about-cta">
              <Phone size={18} /> Call 093820 04276
            </a>
            <a href="https://wa.me/919382004276" className="flex items-center gap-2 bg-green-500 text-white font-semibold px-7 py-3.5 rounded-2xl" data-testid="button-whatsapp-about-cta" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
