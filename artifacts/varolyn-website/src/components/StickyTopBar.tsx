import { Phone, MessageCircle } from "lucide-react";

export function StickyTopBar() {
  return (
    <div className="bg-primary text-white text-sm z-[60] sticky top-0" data-testid="sticky-top-bar">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
        <span className="hidden sm:block text-white/80 text-xs">
          Trusted home healthcare in Bangalore — Available 24/7
        </span>
        <div className="flex items-center gap-2 ml-auto">
          <a
            href="https://wa.me/919382004276"
            className="flex items-center gap-1.5 bg-green-500 hover:bg-green-400 transition-colors px-3 py-1.5 rounded-lg text-white font-semibold text-xs"
            data-testid="button-whatsapp-top"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={13} />
            WhatsApp Us
          </a>
          <a
            href="tel:09382004276"
            className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 transition-colors px-3 py-1.5 rounded-lg text-white font-semibold text-xs"
            data-testid="button-call-top"
          >
            <Phone size={13} />
            093820 04276
          </a>
        </div>
      </div>
    </div>
  );
}
