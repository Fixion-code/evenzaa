import { Star, Quote } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Priya Sharma",
    initials: "PS",
    role: "Wedding Client",
    content: "Evenza's team was absolutely incredible for our destination wedding in Jaipur. The hospitality staff were so courteous and handled everything flawlessly. We didn't have to worry about a thing!",
  },
  {
    id: 2,
    name: "Rahul Verma",
    initials: "RV",
    role: "Corporate Event Manager",
    content: "We hired 50+ volunteers and registration staff for our tech summit. Evenza delivered highly professional and trained individuals on very short notice. Highly recommended for corporate events.",
  },
  {
    id: 3,
    name: "Anjali Desai",
    initials: "AD",
    role: "Exhibition Organizer",
    content: "The level of professionalism from Evenza is unmatched. Their ushers and VIP handlers made our 3-day exhibition a huge success. Will definitely partner with them again.",
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-gradient-to-b from-section-bg to-background relative overflow-hidden">
      {/* Decorative quotes background */}
      <div aria-hidden="true" className="absolute top-20 right-10 opacity-[0.03] text-gold pointer-events-none">
        <Quote size={400} aria-hidden="true" />
      </div>

      <SectionHeader
        kicker="Client Feedback"
        title={
          <>
            What people say about <span className="italic text-gold">Evenza</span>
          </>
        }
        sub="Feedback from organizers, planners, and corporate coordinators across Rajasthan and pan-India."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="card p-8 flex flex-col h-full hover:-translate-y-1 transition-transform duration-200 shadow-soft"
            >
              <div className="flex text-gold mb-6 gap-1" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="text-foreground/90 leading-relaxed flex-grow italic mb-8 relative">
                <span aria-hidden="true" className="absolute -top-4 -left-2 text-4xl text-gold/25 font-serif leading-none">&ldquo;</span>
                {testimonial.content}
                <span aria-hidden="true" className="absolute -bottom-4 text-4xl text-gold/25 font-serif leading-none">&rdquo;</span>
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div
                  aria-hidden="true"
                  className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center font-display text-sm font-semibold text-gold shrink-0"
                >
                  {testimonial.initials}
                </div>
                <div>
                  <h3 id={`testimonial-${testimonial.id}`} className="font-semibold text-foreground">{testimonial.name}</h3>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-muted-foreground text-xs mt-8">
          * Representative testimonials. Client details shared with permission.
        </p>
      </div>
    </section>
  );
}
