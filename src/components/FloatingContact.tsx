import { useState, useEffect } from "react";
import { MessageCircle, Phone, X, MessageSquare } from "lucide-react";
import { WHATSAPP, PHONE_TEL, PHONE } from "@/lib/constants";
import { Analytics } from "@/lib/analytics";

export function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <aside
      aria-label="Quick contact options"
      className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3"
    >
      {isOpen && (
        <div
          id="floating-contact-menu"
          className="flex flex-col gap-2.5 animate-in fade-in slide-in-from-bottom-2 duration-150"
        >
          {/* Direct WhatsApp Link (no setTimeout popup blocker!) */}
          <a
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
              "Hi Evenza! I would like to enquire about event manpower requirements."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              Analytics.clickWhatsApp("floating_fab");
              setIsOpen(false);
            }}
            className="flex items-center gap-3 bg-card text-foreground px-4 min-h-[48px] rounded-full shadow-lg border border-border hover:border-emerald-700 transition-colors"
          >
            <span className="w-8 h-8 rounded-full bg-emerald-700 text-white flex items-center justify-center shrink-0">
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-medium text-sm pr-1">WhatsApp Us</span>
          </a>

          {/* Direct Phone Call Link */}
          <a
            href={`tel:${PHONE_TEL}`}
            onClick={() => {
              Analytics.clickCall("floating_fab", PHONE);
              setIsOpen(false);
            }}
            className="flex items-center gap-3 bg-card text-foreground px-4 min-h-[48px] rounded-full shadow-lg border border-border hover:border-blue-700 transition-colors"
          >
            <span className="w-8 h-8 rounded-full bg-blue-700 text-white flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-medium text-sm pr-1">Call {PHONE}</span>
          </a>
        </div>
      )}

      {/* High-contrast accessible Main FAB (light: white on bronze-gold, dark: dark ink on champagne-gold) */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? "Close contact options" : "Open quick contact options"}
        aria-expanded={isOpen}
        aria-controls="floating-contact-menu"
        className="w-14 h-14 rounded-full bg-gold text-gold-foreground shadow-xl flex items-center justify-center hover:opacity-95 transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        {isOpen ? (
          <X className="w-6 h-6" aria-hidden="true" />
        ) : (
          <MessageSquare className="w-6 h-6" aria-hidden="true" />
        )}
      </button>
    </aside>
  );
}
