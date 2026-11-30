import { SectionHeader } from "./SectionHeader";
import { EXTRAS } from "@/lib/constants";

export function Extras() {
  return (
    <section className="section-padding">
      <SectionHeader
        kicker="Additional Services"
        title={
          <>
            Beyond manpower —{" "}
            <span className="italic text-gold">end-to-end execution</span>
          </>
        }
      />

      <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {EXTRAS.map((e) => (
          <div
            key={e.title}
            className="card p-7 text-center group"
          >
            <e.icon className="w-8 h-8 text-gold mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" aria-hidden="true" />
            <h3 id={`extra-${e.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="font-display text-lg text-foreground mb-2">
              {e.title}
            </h3>
            <p className="text-muted-foreground text-sm">{e.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
