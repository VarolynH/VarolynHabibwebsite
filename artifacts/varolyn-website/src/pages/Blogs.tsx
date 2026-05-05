import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Phone, MessageCircle, Clock } from "lucide-react";
import { SEO } from "@/components/SEO";

const blogs = [
  {
    slug: "how-to-choose-a-home-nurse-bangalore",
    title: "How to Choose a Home Nurse in Bangalore",
    excerpt: "With dozens of options available, finding the right home nurse in Bangalore can feel overwhelming. Here's a practical guide to help you make the best decision for your loved one — from verifying credentials to assessing personality fit.",
    readTime: "6 min read",
    tags: ["Home Nursing", "Bangalore", "Guide"],
    date: "April 2025",
  },
  {
    slug: "caretaker-vs-nurse-what-your-family-needs",
    title: "Caretaker vs Nurse: What Your Family Needs",
    excerpt: "Many families in Bangalore struggle to understand the difference between a nurse and a caretaker. We break down the clinical and practical distinctions so you can choose the right type of support for your situation.",
    readTime: "5 min read",
    tags: ["Caregiver", "Home Nursing", "Guide"],
    date: "March 2025",
  },
  {
    slug: "icu-at-home-when-it-helps-how-to-plan",
    title: "ICU at Home: When It Helps and How to Plan",
    excerpt: "ICU at home is a growing option for post-critical-care patients in Bangalore. We explain what it involves, when it's appropriate, and how families can prepare — including important questions to discuss with your doctor.",
    readTime: "8 min read",
    tags: ["ICU at Home", "Critical Care", "Bangalore"],
    date: "March 2025",
  },
  {
    slug: "physiotherapy-at-home-after-surgery",
    title: "Physiotherapy at Home After Surgery",
    excerpt: "Post-operative physiotherapy is often just as important as the surgery itself. Learn how home physiotherapy in Bangalore works, what conditions it helps, and what to expect during your recovery sessions.",
    readTime: "6 min read",
    tags: ["Physiotherapy", "Surgery Recovery", "Bangalore"],
    date: "February 2025",
  },
  {
    slug: "elder-care-at-home-complete-guide-bangalore",
    title: "Elder Care at Home: A Complete Guide for Bangalore Families",
    excerpt: "Caring for an ageing parent at home in Bangalore requires planning, patience, and professional support. This guide covers everything from daily routine management to choosing the right caregiver — and knowing when to ask for help.",
    readTime: "10 min read",
    tags: ["Elder Care", "Bangalore", "Guide"],
    date: "February 2025",
  },
  {
    slug: "what-to-expect-from-a-home-nursing-service",
    title: "What to Expect from a Home Nursing Service",
    excerpt: "First time using a home nursing service in Bangalore? Here's an honest, detailed walkthrough of what a typical engagement looks like — from the initial assessment to daily care routines and ongoing coordination.",
    readTime: "7 min read",
    tags: ["Home Nursing", "First Time", "Bangalore"],
    date: "January 2025",
  },
  {
    slug: "post-operative-care-at-home-dos-donts",
    title: "Post-Operative Care at Home: Do's and Don'ts",
    excerpt: "Recovering at home after surgery can go smoothly with the right support and precautions. We share essential do's and don'ts for families managing post-operative patients at home in Bangalore — with input from experienced nursing professionals.",
    readTime: "6 min read",
    tags: ["Post-Operative", "Recovery", "Home Care"],
    date: "January 2025",
  },
  {
    slug: "managing-chronic-illness-at-home-caregivers-handbook",
    title: "Managing Chronic Illness at Home: A Caregiver's Handbook",
    excerpt: "Chronic conditions like diabetes, Parkinson's, COPD, and arthritis require consistent, skilled management at home. This handbook for Bangalore caregivers covers daily routines, warning signs, and when to call for professional support.",
    readTime: "9 min read",
    tags: ["Chronic Illness", "Caregiver", "Handbook"],
    date: "December 2024",
  },
];

export default function Blogs() {
  const blogListingSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Varolyn Healthcare Blog — Home Healthcare in Bangalore",
    "itemListElement": blogs.map((blog, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": blog.title,
      "url": `https://varolyn.com/blogs/${blog.slug}`,
    })),
  };

  return (
    <>
      <SEO
        title="Blog — Home Healthcare & Nursing Tips for Bangalore Families"
        description="Expert articles on home nursing, caregiver services, ICU at home, physiotherapy, and elder care in Bangalore. Read the Varolyn Healthcare blog."
        jsonLd={blogListingSchema}
      />

      {/* Hero */}
      <section className="hero-gradient py-14 px-4" data-testid="section-blogs-hero">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Blog</span>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-3 mb-4">Home Healthcare Insights for Bangalore Families</h1>
            <p className="text-slate-600 max-w-xl mx-auto leading-relaxed">
              Practical guides, honest advice, and expert perspectives on home nursing, elder care, and patient support in Bangalore.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="bg-white py-14 px-4" data-testid="section-blog-grid">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog, i) => (
              <motion.article
                key={blog.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="glass-card rounded-2xl p-6 flex flex-col gap-4 group hover:shadow-xl transition-shadow"
                data-testid={`blog-card-${i}`}
              >
                <div className="flex flex-wrap gap-2">
                  {blog.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-accent text-primary px-2.5 py-1 rounded-full font-medium">{tag}</span>
                  ))}
                </div>
                <div>
                  <h2 className="text-slate-800 font-semibold text-base leading-snug mb-2 group-hover:text-primary transition-colors" style={{fontFamily:'Playfair Display,serif'}}>
                    {blog.title}
                  </h2>
                  <p className="text-slate-500 text-sm leading-relaxed line-clamp-3">{blog.excerpt}</p>
                </div>
                <div className="flex items-center justify-between mt-auto pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-3 text-slate-400 text-xs">
                    <span>{blog.date}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1"><Clock size={11} />{blog.readTime}</span>
                  </div>
                  <Link href="/contact" data-testid={`blog-read-more-${i}`}>
                    <span className="flex items-center gap-1 text-primary text-xs font-semibold hover:gap-2 transition-all cursor-pointer">
                      Read More <ArrowRight size={12} />
                    </span>
                  </Link>
                </div>
                <div className="flex gap-2 pt-1">
                  <Link href="/services" data-testid={`blog-services-link-${i}`}>
                    <span className="text-xs text-primary underline underline-offset-2 cursor-pointer hover:no-underline">Our Services</span>
                  </Link>
                  <span className="text-slate-300 text-xs">|</span>
                  <Link href="/contact" data-testid={`blog-contact-link-${i}`}>
                    <span className="text-xs text-primary underline underline-offset-2 cursor-pointer hover:no-underline">Contact Us</span>
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-gradient py-14 px-4" data-testid="section-blogs-cta">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Have a question about home healthcare in Bangalore?</h2>
          <p className="text-white/80 mb-7">Our care coordinators are available to help — just call or WhatsApp us.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:09382004276" className="flex items-center gap-2 bg-white text-primary font-semibold px-7 py-3.5 rounded-2xl" data-testid="button-call-blogs-cta">
              <Phone size={18} /> Call 093820 04276
            </a>
            <a href="https://wa.me/919382004276" className="flex items-center gap-2 bg-green-500 text-white font-semibold px-7 py-3.5 rounded-2xl" data-testid="button-whatsapp-blogs-cta" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
