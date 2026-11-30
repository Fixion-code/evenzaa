import { Link } from "react-router-dom";
import { SectionHeader } from "./SectionHeader";

const CITY_LINKS: Record<string, string> = {
  Jaipur: "/event-manpower-jaipur",
  Udaipur: "/event-manpower-udaipur",
  Jodhpur: "/event-manpower-jodhpur",
  Ajmer: "/event-manpower-ajmer",
  Kota: "/event-manpower-kota",
  "Delhi NCR": "/event-manpower-delhi",
  Gurgaon: "/event-manpower-gurgaon",
  Noida: "/event-manpower-noida",
  Mumbai: "/event-manpower-mumbai",
  Bengaluru: "/event-manpower-bengaluru",
  Hyderabad: "/event-manpower-hyderabad",
  Chennai: "/event-manpower-chennai",
  Kolkata: "/event-manpower-kolkata",
  Goa: "/event-manpower-goa",
  Pune: "/event-manpower-pune",
  Ahmedabad: "/event-manpower-ahmedabad",
  Chandigarh: "/event-manpower-chandigarh",
  Lucknow: "/event-manpower-lucknow",
  Indore: "/event-manpower-indore",
  Surat: "/event-manpower-surat",
};

const STATE_AND_SPECIALTY_LINKS = [
  { label: "Rajasthan Event Manpower", path: "/event-manpower-rajasthan" },
  { label: "Uttar Pradesh", path: "/event-manpower-uttar-pradesh" },
  { label: "Maharashtra", path: "/event-manpower-maharashtra" },
  { label: "Karnataka", path: "/event-manpower-karnataka" },
  { label: "Pan-India Coverage", path: "/event-manpower-india" },
  { label: "Tour Managers Rajasthan", path: "/tour-managers-rajasthan" },
  { label: "Backstage & Event Crew Jaipur", path: "/event-crew-backstage-crew-jaipur" },
  { label: "Crowd & Security Support Jaipur", path: "/crowd-security-management-jaipur" },
  { label: "Sports & Rally Staffing Rajasthan", path: "/rally-sports-event-staffing-rajasthan" },
  { label: "Event Staff Pricing Jaipur", path: "/event-staff-pricing-jaipur" },
];

const CITIES = Object.keys(CITY_LINKS);

export function Coverage() {
  return (
    <section id="coverage" className="section-padding bg-muted">
      <SectionHeader
        kicker="Pan-India Coverage"
        title={
          <>
            From <span className="italic text-gold">Jaipur</span> to every
            corner of India
          </>
        }
        sub="Our crew travels with us. Stay, travel and food — fully managed on our end. You focus on the event; we move the people."
      />

      <div className="max-w-5xl mx-auto">
        <div className="flex flex-wrap justify-center gap-3">
          {CITIES.map((c) => (
            <Link
              key={c}
              to={CITY_LINKS[c]}
              className="inline-flex items-center px-5 py-3 min-h-[48px] bg-card border border-border rounded-full text-foreground font-medium hover:bg-gold/10 hover:text-gold hover:border-gold transition-colors duration-200"
              aria-label={`Event manpower in ${c}`}
            >
              {c}
            </Link>
          ))}
          <Link
            to="/event-manpower-india"
            className="inline-flex items-center px-5 py-3 min-h-[48px] rounded-full text-gold italic font-display text-lg hover:underline"
          >
            &amp; pan-India cities
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-border flex flex-wrap justify-center gap-2.5">
          {STATE_AND_SPECIALTY_LINKS.map((s) => (
            <Link
              key={s.path}
              to={s.path}
              className="inline-flex items-center px-4 py-2.5 min-h-[48px] rounded-full text-xs font-medium bg-card text-foreground/85 hover:text-gold border border-border hover:border-gold transition-colors"
            >
              {s.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
