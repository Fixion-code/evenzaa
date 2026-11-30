import { SectionHeader } from "./SectionHeader";
import { EVENTS } from "@/lib/constants";

export function Events() {
  return (
    <section id="events" className="section-padding">
      <SectionHeader
        kicker="Events We Power"
        title={
          <>
            From <span className="italic text-gold">sangeets</span> to{" "}
            <span className="italic text-gold">summits</span>
          </>
        }
      />

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-4 md:gap-8 relative z-10">
        {EVENTS.map((e) => (
          <div
            key={e.title}
            className="card p-6 md:p-8 group"
          >
            <e.icon className="w-7 h-7 text-gold mb-4 group-hover:scale-110 transition-transform duration-300" aria-hidden="true" />
            <h3 id={`event-${e.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="font-display text-xl text-foreground mb-2">
              {e.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{e.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
