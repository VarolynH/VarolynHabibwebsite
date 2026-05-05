import { Phone, MessageCircle } from "lucide-react";

export function FloatingCTA() {
  return (
    <div
      className="fixed bottom-6 left-0 right-0 z-50 flex justify-between items-end px-5 pointer-events-none"
      data-testid="floating-cta"
    >
      {/* Call Us — bottom left */}
      <a
        href="tel:09382004276"
        className="pointer-events-auto flex items-center gap-2 px-4 py-3 rounded-2xl font-semibold text-sm transition-all duration-200 active:scale-95 hover:scale-105"
        style={{
          background: "rgba(255,255,255,0.18)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.45)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.6)",
          color: "#0f766e",
        }}
        data-testid="button-floating-call"
        aria-label="Call Varolyn Healthcare"
      >
        <span
          className="flex items-center justify-center w-8 h-8 rounded-xl"
          style={{
            background: "rgba(13,148,136,0.15)",
            border: "1px solid rgba(13,148,136,0.25)",
          }}
        >
          <Phone size={16} className="text-teal-600" />
        </span>
        <span className="hidden sm:inline text-slate-700 font-semibold">Call Us</span>
        <span className="sm:hidden text-slate-700 font-semibold text-xs">Call Us</span>
      </a>

      {/* WhatsApp — bottom right */}
      <a
        href="https://wa.me/919382004276"
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto flex items-center gap-2 px-4 py-3 rounded-2xl font-semibold text-sm transition-all duration-200 active:scale-95 hover:scale-105"
        style={{
          background: "rgba(255,255,255,0.18)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.45)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.6)",
          color: "#15803d",
        }}
        data-testid="button-floating-whatsapp"
        aria-label="WhatsApp Varolyn Healthcare"
      >
        <span className="hidden sm:inline text-slate-700 font-semibold">WhatsApp</span>
        <span className="sm:hidden text-slate-700 font-semibold text-xs">WhatsApp</span>
        <span
          className="flex items-center justify-center w-8 h-8 rounded-xl"
          style={{
            background: "rgba(37,211,102,0.15)",
            border: "1px solid rgba(37,211,102,0.30)",
          }}
        >
          <MessageCircle size={16} className="text-green-600" />
        </span>
      </a>
    </div>
  );
}
