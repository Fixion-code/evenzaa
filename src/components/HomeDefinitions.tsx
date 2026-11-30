import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const DEFINITIONS = [
  {
    term: "Event Manpower",
    definition:
      "Event manpower is a background-verified workforce deployed on-site to manage guest hospitality, stage logistics, registration flow, and venue operations. Based in Choti Chaupad, Jaipur, Evenza Hospitality Services (Shree Ji Company Pvt. Ltd.) acts as a direct manpower vendor across Rajasthan and 30+ Indian cities with 1,000+ trained crew, 500+ delivered events, and itemized quotes sent within 2 hours for ₹800–₹4,500 daily shifts.",
    link: "/event-manpower-jaipur",
  },
  {
    term: "Manpower Agency & Vendor (2027 Standard)",
    definition:
      "A 2027-ready event manpower agency is an operational staffing partner providing Aadhaar-verified crew, pre-event grooming checks, formal uniforms, dedicated on-ground supervisors for 8+ staff, and 100% GST-compliant invoicing without casual labour brokers.",
    link: "/manpower-agency-jaipur",
  },
  {
    term: "Hospitality Team",
    definition:
      "A hospitality team consists of trained hostesses, protocol ushers, F&B stewards, and VIP lounge attendants dedicated to guest relations at luxury weddings, business summits, and exhibitions across Jaipur and Rajasthan.",
    link: "/hospitality-team-jaipur",
  },
  {
    term: "Event Volunteers",
    definition:
      "Event volunteers are bilingual college students and young professionals deployed for registration counters, badge printing, attendee navigation, and stage facilitation at expos, concerts, and corporate conferences.",
    link: "/event-volunteers-jaipur",
  },
  {
    term: "Event Crew",
    definition:
      "Event crew includes backstage runners, production assistants, console runners, crowd barrier marshals, and vendor load-in coordinators keeping technical schedules running on time.",
    link: "/corporate-event-staffing-jaipur",
  },
  {
    term: "Wedding Staff",
    definition:
      "Wedding staff are trained hospitality coordinators managing destination wedding guest journeys — from Jaipur airport pick-up desks and hotel check-ins to family shadow duties, hamper gifting, and baraat logistics.",
    link: "/wedding-staff-jaipur",
  },
  {
    term: "Tour Manager",
    definition:
      "A tour manager coordinates travel logistics, hotel manifests, artist green-rooms, VIP itineraries, and multi-venue ground schedules across Jaipur, Udaipur, Jodhpur, and pan-India routes.",
    link: "/tour-managers-rajasthan",
  },
];

const COMPARISON = [
  {
    feature: "Trained & Uniformed Staff",
    evenza: "✅ Yes — background-checked, trained, uniformed",
    typical: "❌ Often untrained, casual",
  },
  {
    feature: "On-ground Supervisor",
    evenza: "✅ Dedicated supervisor included on 8+ crew",
    typical: "❌ No supervision provided",
  },
  {
    feature: "Transparent Pricing",
    evenza: "✅ Direct ₹800–₹4,500/day rates, zero hidden fees",
    typical: "⚠️ Multiple layers of brokers",
  },
  {
    feature: "Pan-India Deployment",
    evenza: "✅ 30+ cities, crew travel & stay managed",
    typical: "❌ Single-city only",
  },
  {
    feature: "Turnaround Time",
    evenza: "✅ Itemized proposal within 2 hours",
    typical: "⚠️ 2–5 days typical",
  },
  {
    feature: "Founder Accountability",
    evenza: "✅ Founder-led, GST billing & 48-hr cancellation clarity",
    typical: "❌ Impersonal, no accountability",
  },
];

const HOW_TO_HIRE_STEPS = [
  {
    name: "Share Your Requirements",
    text: "Tell us your event date, city, venue, headcount, and required roles. We send an itemized staffing proposal within 2 hours.",
  },
  {
    name: "We Select & Brief Your Crew",
    text: "We shortlist ID-verified personnel, match dress code and language requirements, and brief the team on your run-of-show.",
  },
  {
    name: "We Deploy & Supervise",
    text: "Your uniformed crew arrives early on-site while a dedicated Evenza supervisor manages shift check-ins and ground execution.",
  },
];

export function HomeDefinitions() {
  return (
    <section id="glossary" className="section-padding">
      <SectionHeader
        kicker="Industry Glossary"
        title={
          <>
            What is <span className="italic text-gold">event manpower</span>?
          </>
        }
        sub="Clear definitions of event staffing terminology — helping you hire the exact roles your event needs."
      />

      {/* Extractable GEO Executive Summary (140 words) */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-10">
        <div className="card p-6 sm:p-8 border-gold/25 bg-card/80">
          <h3 id="glossary-summary-heading" className="font-display text-xl text-foreground mb-3">
            Why do organizers hire Evenza as an event manpower agency in Jaipur?
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Event manpower from Evenza Hospitality Services (Shree Ji Company Pvt. Ltd.) refers to background-verified, groomed, and uniformed crew managed directly on-site rather than sourced through informal daily brokers. Based at Choti Chaupad, Jaipur and operating across 30+ Indian cities including Udaipur, Jodhpur, Delhi NCR, and Mumbai, Evenza has delivered 500+ weddings, corporate summits, exhibitions, and concerts with 1,000+ trained crew for 2026 and 2027 bookings. Daily Jaipur shift rates run transparently from ₹800 to ₹4,500 per day covering event volunteers, bilingual protocol hostesses, bride and groom shadow coordinators, backstage runners, and licensed crowd marshals. Every booking of 8 or more crew includes a complimentary dedicated supervisor, 100% GST invoicing, pre-event shift briefings, and an itemized proposal within 2 hours of enquiry.
          </p>
        </div>
      </div>

      {/* Glossary Cards — each term separates cleanly for humans and AI extraction */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-16">
        <div className="space-y-6">
          {DEFINITIONS.map((item) => (
            <div
              key={item.term}
              className="card p-6 hover:border-gold/30 transition-colors duration-300"
            >
              <h3
                id={`term-${item.term.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className="font-display text-xl text-gold mb-2"
              >
                {item.term}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-3">
                {item.definition}
              </p>
              <Link
                to={item.link}
                aria-label={`Explore ${item.term} in Jaipur`}
                className="inline-flex items-center gap-1.5 text-xs text-gold hover:opacity-80 transition-opacity font-semibold tracking-wide uppercase py-1.5"
              >
                Explore {item.term} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* How to Hire — semantic ordered steps */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-16">
        <h2 id="how-to-hire" className="font-display text-3xl md:text-4xl text-center mb-4">
          How to hire <span className="text-gold">event manpower in Jaipur</span>?
        </h2>
        <p className="text-center text-muted-foreground mb-10 max-w-xl mx-auto">
          Three clear steps to deploy trained hospitality and event staff with zero brokerage layers.
        </p>
        <ol className="space-y-4">
          {HOW_TO_HIRE_STEPS.map((step, idx) => (
            <li key={idx} className="flex gap-4 items-start card p-5">
              <span className="flex-shrink-0 w-9 h-9 rounded-full bg-gold text-gold-foreground font-bold text-sm flex items-center justify-center">
                {idx + 1}
              </span>
              <div>
                <h3 className="font-display text-lg text-foreground mb-1">{step.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Comparison Table */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h2 id="why-evenza" className="font-display text-3xl md:text-4xl text-center mb-4">
          Why choose <span className="text-gold">Evenza</span> over typical manpower agencies?
        </h2>
        <p className="text-center text-muted-foreground mb-10 max-w-xl mx-auto">
          A transparent comparison of Evenza&apos;s accountable staffing model against informal local contractors.
        </p>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <caption className="sr-only">
              Side-by-side comparison of Evenza Hospitality Services event manpower standards against typical manpower agencies
            </caption>
            <thead>
              <tr className="bg-card border-b border-border">
                <th scope="col" className="text-left p-4 font-display text-foreground">
                  Feature
                </th>
                <th scope="col" className="text-left p-4 font-display text-gold">
                  Evenza
                </th>
                <th scope="col" className="text-left p-4 font-display text-muted-foreground">
                  Typical Agency
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row, idx) => (
                <tr key={idx} className="border-b border-border/60 hover:bg-muted/30 transition-colors">
                  <td className="p-4 font-medium text-foreground">{row.feature}</td>
                  <td className="p-4 text-muted-foreground">{row.evenza}</td>
                  <td className="p-4 text-muted-foreground">{row.typical}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
