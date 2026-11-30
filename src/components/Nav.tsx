import { useEffect, useState } from "react";
import { Menu, X, MessageCircle, Sun, Moon } from "lucide-react";
import { Link } from "react-router-dom";
import { NAV, WHATSAPP } from "@/lib/constants";
import { useTheme } from "./theme-provider";
import { Analytics } from "@/lib/analytics";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav
        aria-label="Main navigation"
        className={`transition-all duration-300 ${
          scrolled
            ? "site-nav"
            : "bg-background/80 backdrop-blur-sm border-b border-border/40"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-gold/40 bg-card shadow-sm shrink-0">
              <img
                src="/evenza-profile-small.webp"
                width={40}
                height={40}
                alt="Evenza Hospitality Services Logo"
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-2xl text-gold font-semibold tracking-wide group-hover:opacity-80 transition-opacity">
                Evenza
              </span>
              <span className="text-xs text-muted-foreground hidden sm:inline">
                Hospitality Services
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-6">
            {NAV.map((n) => (
              <Link
                key={n.href}
                to={n.href}
                className="relative text-sm font-medium text-foreground hover:text-gold transition-colors duration-200 py-2 whitespace-nowrap"
              >
                {n.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="w-12 h-12 rounded-full flex items-center justify-center text-foreground hover:text-gold hover:bg-muted/60 transition-colors"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Moon className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
            <a
              href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi Evenza! I'd like to discuss event manpower requirements.")}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => Analytics.clickWhatsApp("nav_desktop")}
              className="btn-secondary text-sm px-4 py-2.5 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-gold" aria-hidden="true" /> Book a Call
            </a>
          </div>

          {/* Mobile / Tablet actions */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="w-12 h-12 rounded-full flex items-center justify-center text-foreground hover:text-gold transition-colors"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Moon className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              className="text-foreground hover:text-gold transition-colors w-12 h-12 flex items-center justify-center rounded-lg"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            >
              {open ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {open && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden bg-background border-t border-border shadow-xl max-h-[calc(100dvh-68px)] overflow-y-auto"
          >
            <div className="px-6 py-5 flex flex-col gap-1">
              {NAV.map((n) => (
                <Link
                  key={n.href}
                  to={n.href}
                  onClick={() => setOpen(false)}
                  className="text-foreground hover:text-gold py-3 px-3 rounded-lg hover:bg-muted/60 transition-colors text-base font-medium min-h-[48px] flex items-center"
                >
                  {n.label}
                </Link>
              ))}
              <a
                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi Evenza! I'd like to discuss event manpower requirements.")}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  Analytics.clickWhatsApp("nav_mobile");
                  setOpen(false);
                }}
                className="btn-primary w-full justify-center mt-3"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" /> Book a Call
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
