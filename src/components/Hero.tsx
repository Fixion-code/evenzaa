import { Sparkles, MessageCircle, ArrowRight } from "lucide-react";
import { WHATSAPP, STATS, SLA_TEXT } from "@/lib/constants";
import { Analytics } from "@/lib/analytics";

function StatItem({ number, label }: { number: string; label: string }) {
  return (
    <div className="text-center">
      <div className="font-display text-3xl md:text-4xl stats-number tabular-nums">
        {number}
      </div>
      <div className="text-xs uppercase tracking-widest stats-label mt-1">
        {label}
      </div>
    </div>
  );
}

export function Hero() {
  const heroWhatsappHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    "Hi Evenza! I'd like a hospitality & event manpower quote."
  )}`;

  return (
    <section
      id="top"
      aria-labelledby="home-h1"
      className="relative min-h-screen-dvh flex flex-col justify-between overflow-hidden pt-24"
    >
      {/* Lightweight decorative backdrop without blocking LCP or layout */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-[#F7F5F1] dark:to-background" />
        <div
          className="absolute inset-0 opacity-60 dark:opacity-30"
          style={{
            background:
              "radial-gradient(ellipse 65% 45% at 55% 28%, rgba(200, 154, 66, 0.18), transparent 70%), radial-gradient(ellipse 45% 40% at 15% 65%, rgba(88, 98, 55, 0.14), transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(#c89a42 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="flex-1 flex items-center w-full py-12 lg:py-0">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-12 items-center w-full">
          {/* Left content */}
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border gold-border text-gold text-xs tracking-widest uppercase mb-8 font-medium">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> Jaipur · Pan-India
            </div>

            <h1 id="home-h1" className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] hero-title">
              <span className="block">
                Event Manpower &amp; Crew in Jaipur{" "}
              </span>
              <span className="block highlight">
                {" "}Hospitality Team{" "}
              </span>
              <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-4 text-cream">
                {" "}&amp; Event Partner Across India
              </span>
            </h1>

            <p className="answer-lead mt-8 text-lg text-cream max-w-2xl leading-relaxed">
              Evenza Hospitality Services is a vetted manpower agency &amp; vendor in Jaipur supplying hospitality hostesses, wedding shadow teams, exhibition crew, and trained volunteers for 2027 bookings across 30+ Indian cities.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-4">
              <a
                href="#contact"
                className="btn-primary shadow-soft w-full sm:w-auto justify-center"
              >
                Request a Quote <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={heroWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => Analytics.clickWhatsApp("hero")}
                className="btn-secondary w-full sm:w-auto justify-center"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp Us
              </a>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-muted-foreground tracking-wide">
              Quote {SLA_TEXT} · 100% GST billing · Dedicated supervisor on 8+ crew · 2027 slots open
            </p>
          </div>

          {/* Right brand monolith card (rendered immediately at opacity 1) */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-[#394126] border border-[rgba(86,98,56,0.2)] shadow-deep group hover:shadow-2xl transition-shadow duration-500">
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(135deg, #5d6738, #454e29, #293018)",
                }}
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <div className="font-display text-7xl text-[#f3d18a] italic leading-none">
                  E
                </div>
                <div className="gold-divider my-4" />
                <p className="text-white/95 text-sm leading-relaxed">
                  A brand of Shree Ji Company Pvt. Ltd.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="w-full relative z-10 stats backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-6 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {STATS.map((s) => (
            <StatItem key={s.label} number={s.number} label={s.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
