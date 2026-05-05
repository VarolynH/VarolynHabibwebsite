import { useEffect, useState } from "react";

const SERVICE_IDS = [
  { id: "nursing-care",    label: "Nursing Care" },
  { id: "icu-at-home",     label: "ICU at Home" },
  { id: "elder-care",      label: "Elder Care" },
  { id: "physiotherapy",   label: "Physiotherapy" },
  { id: "medical-equipment", label: "Medical Equipment" },
  { id: "lab-tests",       label: "Lab Tests" },
  { id: "medicine-delivery", label: "Medicine Delivery" },
  { id: "speech-therapy",  label: "Speech Therapy" },
  { id: "doctor-consultation", label: "Doctor Consultation" },
  { id: "baby-mother-care", label: "Baby & Mother Care" },
  { id: "stroke-care",     label: "Stroke Care" },
];

export function ServicesQuickNav() {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SERVICE_IDS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach(o => o.disconnect());
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <aside className="hidden xl:block sticky top-28 self-start w-52 shrink-0">
      <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 px-2">
        Jump to Service
      </p>
      <nav className="space-y-0.5">
        {SERVICE_IDS.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => scrollTo(id)}
            className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-all duration-200 ${
              active === id
                ? "bg-primary text-white font-semibold shadow-md shadow-teal-200"
                : "text-slate-500 hover:text-primary hover:bg-primary/8 font-medium"
            }`}
          >
            {label}
          </button>
        ))}
      </nav>
    </aside>
  );
}
