import { useState, useId } from "react";
import { Helmet } from "react-helmet-async";
import { ChevronDown } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const HOME_FAQS = [
  {
    q: "What is event manpower and why do you need it?",
    a: "Event manpower refers to trained, professional staff deployed on-ground at events to handle operations, logistics, guest management, and hospitality. Whether it is a 50-person corporate dinner or a 10,000-person rally, you need reliable crew — runners, supervisors, F&B service, porters, and show-flow managers — to deliver a smooth experience. Evenza provides vetted, uniformed, and supervised event manpower across Jaipur, Rajasthan, and all of India.",
  },
  {
    q: "How do I hire event staff or volunteers in Jaipur?",
    a: "Hiring event staff in Jaipur is simple with Evenza. Share your event date, location, number of staff needed, and roles required. We respond within 2 hours with a detailed staffing plan and transparent pricing. Our crew is trained, background-checked, and deployed with a dedicated on-ground supervisor — zero middlemen and zero hidden costs.",
  },
  {
    q: "What types of events does Evenza provide manpower for?",
    a: "Evenza provides manpower for all occasions — destination weddings, corporate summits, exhibitions, trade expos, live concerts, political rallies, athletic meets, college festivals, product launches, AGMs, and private celebrations. We operate across Jaipur, Rajasthan, Delhi NCR, Mumbai, Bengaluru, and 30+ cities in India.",
  },
  {
    q: "How is Evenza different from other manpower agencies in Jaipur?",
    a: "Evenza is not a typical casual-labour contractor. We are a founder-led, Jaipur-based event staffing company (Shree Ji Company Pvt. Ltd.) that directly screens, trains, and deploys crew without middlemen. Every booking of 8+ staff includes a dedicated on-ground supervisor, and our team serves heritage properties and venues such as Rambagh Palace, City Palace, and JECC Sitapura.",
  },
  {
    q: "What is the cost of hiring event manpower in Jaipur?",
    a: "Standard Jaipur rates start around ₹800–₹1,200/day for volunteers, ₹1,500–₹2,500/day for hospitality hostesses, ₹1,200–₹2,000/day for concert backstage crew, and ₹2,500–₹4,500/day for senior tour managers. Most clients receive an itemized quote within 2 hours of enquiry with zero hidden fees.",
  },
  {
    q: "How can I volunteer or get part-time event work with Evenza?",
    a: "If you are a student, fresher, or freelancer looking for paid part-time event work in Jaipur and across India, join the Evenza Crew desk. Registration is 100% free with zero deposits, shift payouts release within 48–72 hours after wrap-up, and you earn verified work experience certificates.",
  },
  {
    q: "Can we book Evenza as an event manpower agency & vendor for 2027 events?",
    a: "Yes. Evenza accepts advance 2027 manpower bookings for weddings, corporate summits at JECC Sitapura, expos, and concerts in Jaipur and 30+ cities. You work directly with founder-led teams, GST-compliant billing under Shree Ji Company Pvt. Ltd., and guaranteed supervisor coverage.",
  },
  {
    q: "Does Evenza provide hospitality teams for destination weddings in Rajasthan?",
    a: "Yes. Destination wedding hospitality is one of Evenza's core specialities. We deploy trained hospitality teams — including shadow staff, VIP handlers, airport welcome executives, hotel check-in desks, luggage porters, and logistics coordinators — for royal weddings across Rajasthan.",
  },
  {
    q: "Can Evenza deploy event crew outside Jaipur and Rajasthan?",
    a: "Yes. Evenza deploys crew pan-India across 30+ cities. We manage travel, stay, and meals for our team on outstation engagements, delivering uniform standards whether the event is in Jaipur, Delhi, Mumbai, Goa, Bengaluru, or Hyderabad.",
  },
];

function FAQAccordionItem({
  faq,
  index,
}: {
  faq: (typeof HOME_FAQS)[0];
  index: number;
}) {
  const [open, setOpen] = useState(index === 0);
  const buttonId = useId();
  const panelId = useId();

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card">
      <h3 id={`faq-q-${index + 1}`} className="m-0">
        <button
          id={buttonId}
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="w-full min-h-[52px] flex items-center justify-between gap-4 p-5 text-left hover:bg-muted/50 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-expanded={open}
          aria-controls={panelId}
        >
          <span className="font-medium text-foreground leading-snug text-base">
            {faq.q}
          </span>
          <ChevronDown
            className={`w-5 h-5 text-gold flex-shrink-0 transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`px-5 pb-5 pt-2 border-t border-border/60 ${open ? "block" : "hidden"}`}
      >
        <p className="text-muted-foreground leading-relaxed text-sm">{faq.a}</p>
      </div>
    </div>
  );
}

export function HomeFAQ() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    description:
      "Frequently asked questions about hiring event manpower, hospitality staff, and event volunteers in Jaipur and across India with Evenza.",
    mainEntity: HOME_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <section
      id="faq"
      className="section-padding bg-gradient-to-b from-background to-section-bg"
    >
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>

      <SectionHeader
        kicker="Frequently Asked Questions"
        title={
          <>
            Everything you need to know about{" "}
            <span className="italic text-gold">event manpower</span>
          </>
        }
        sub="Get clear answers about pricing, deployment timelines, wedding staffing ratios, and volunteer programs in Jaipur and pan-India."
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="space-y-3">
          {HOME_FAQS.map((faq, idx) => (
            <FAQAccordionItem key={idx} faq={faq} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
