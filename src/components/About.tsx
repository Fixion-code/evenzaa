import { ABOUT_FEATURES } from "@/lib/constants";

export function About() {
  return (
    <section id="about" className="section-padding bg-card">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
        {/* Left text */}
        <div>
          <div className="text-gold text-xs tracking-[0.3em] uppercase mb-4">
            About Evenza
          </div>
          <h2 id="about-heading" className="font-display text-3xl md:text-5xl text-foreground leading-tight">
            The faces behind the execution
          </h2>
          <div className="gold-divider w-16 my-8" />
          <p className="text-muted-foreground leading-relaxed mb-5">
            Founded by industry veterans{" "}
            <strong className="text-foreground">Shree Ji Company Pvt. Ltd.</strong> —
            Spearheaded by{" "}
            <strong className="text-foreground">Shlok Aggarwal</strong> and{" "}
            <strong className="text-foreground">Stuti Shukla</strong>. Born from
            the realization that most event management companies struggled with
            unreliable temporary staff, Evenza was built to professionalize
            on-ground manpower.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            We don't outsource. We train, we manage, and we deliver.
          </p>
        </div>

        {/* Right feature cards */}
        <div className="grid grid-cols-2 gap-4">
          {ABOUT_FEATURES.map((c) => (
            <div
              key={c.title}
              className="card p-5 md:p-6 group"
            >
              <c.icon className="w-6 h-6 text-gold mb-4 group-hover:scale-110 transition-transform" aria-hidden="true" />
              <h3 id={`feature-${c.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="font-display text-xl text-foreground">{c.title}</h3>
              <div className="text-sm text-muted-foreground mt-2">{c.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}