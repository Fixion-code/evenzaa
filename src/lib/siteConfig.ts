/**
 * siteConfig.ts — Central Configuration for Evenza
 * ─────────────────────────────────────────────────────────────────────────────
 * SINGLE SOURCE OF TRUTH for domain, brand, legal, NAP (Name, Address, Phone),
 * geo coordinates, social channels, founders, and defaults.
 *
 * To change the domain or contact details later, edit this file ONLY.
 */

export const siteConfig = {
  // Domain & Site
  SITE_URL: "https://evenzaa-sable.vercel.app",
  name: "Evenza Hospitality Services",
  shortName: "Evenza",
  tagline: "India's Premier Event Manpower & Hospitality Partner",
  description:
    "Hire trained event manpower, volunteers, and hospitality staff in Jaipur, Rajasthan, and across India. Fast deployment for weddings, corporate summits, exhibitions, concerts, and sports events.",

  // Legal & Parent Company
  legalName: "Shree Ji Company Pvt. Ltd.",
  foundingYear: "2024",

  // NAP (Name, Address, Phone) — exact and consistent everywhere
  address: {
    streetAddress: "Choti Chaupad",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    postalCode: "302002",
    addressCountry: "IN",
    landmark: "Near City Palace, Jaipur",
  },
  // Verified 5-decimal office coordinates matching Chhoti Chaupar, Jaipur
  geo: {
    latitude: 26.92176,
    longitude: 75.82036,
  },
  openingHours: "Mo,Tu,We,Th,Fr,Sa,Su 09:00-21:00",
  openingHoursSpecification: [
    {
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "21:00",
    },
  ],
  priceRange: "₹₹",
  slaText: "within 2 hours",
  scale: {
    eventsDelivered: "500+",
    citiesCovered: "30+",
    trainedCrew: "1,000+",
    panIndia: "100%",
  },
  // Named cities per Google Service Area Business (SAB) guidelines (avoiding whole states/countries in SAB LocalBusiness schema)
  serviceCities: [
    { name: "Jaipur", wikidata: "https://www.wikidata.org/wiki/Q66485" },
    { name: "Udaipur", wikidata: "https://www.wikidata.org/wiki/Q200713" },
    { name: "Jodhpur", wikidata: "https://www.wikidata.org/wiki/Q189779" },
    { name: "Ajmer", wikidata: "https://www.wikidata.org/wiki/Q200016" },
    { name: "Kota", wikidata: "https://www.wikidata.org/wiki/Q200668" },
    { name: "Delhi", wikidata: "https://www.wikidata.org/wiki/Q1353" },
    { name: "Gurugram", wikidata: "https://www.wikidata.org/wiki/Q200673" },
    { name: "Noida", wikidata: "https://www.wikidata.org/wiki/Q272485" },
    { name: "Mumbai", wikidata: "https://www.wikidata.org/wiki/Q1156" },
    { name: "Bengaluru", wikidata: "https://www.wikidata.org/wiki/Q1355" },
    { name: "Hyderabad", wikidata: "https://www.wikidata.org/wiki/Q1361" },
    { name: "Pune", wikidata: "https://www.wikidata.org/wiki/Q1538" },
    { name: "Chennai", wikidata: "https://www.wikidata.org/wiki/Q1352" },
    { name: "Kolkata", wikidata: "https://www.wikidata.org/wiki/Q1348" },
    { name: "Ahmedabad", wikidata: "https://www.wikidata.org/wiki/Q1070" },
    { name: "Chandigarh", wikidata: "https://www.wikidata.org/wiki/Q43433" },
    { name: "Lucknow", wikidata: "https://www.wikidata.org/wiki/Q47916" },
  ],

  // Contact Points
  phone: "+91 91617 10849",
  phoneTel: "+919161710849",
  phoneSecondary: "+91 92194 65819",
  phoneSecondaryTel: "+919219465819",
  phoneShlok: "+91 80819 45789",
  phoneShlokTel: "+918081945789",
  whatsapp: "919161710849",
  whatsappUrl: "https://wa.me/919161710849",
  email: "indiaevenza@gmail.com",

  // Founders & E-E-A-T
  founders: [
    {
      id: "shlok",
      name: "Shlok Aggarwal",
      jobTitle: "Founder & Director",
      bio: "Founder of Evenza Hospitality Services (Shree Ji Company Pvt. Ltd.) in Jaipur. Oversees pan-India event manpower deployments, client partnerships, concert backstage operations, and large-scale summit logistics.",
      expertise: ["Event Manpower Strategy", "Concert & Festival Crew", "Corporate Summit Logistics", "Pan-India Staffing"],
      url: "https://evenzaa-sable.vercel.app/about#shlok",
      profileUrl: "https://www.linkedin.com/in/evenza-india",
      sameAs: [
        "https://www.linkedin.com/in/evenza-india",
        "https://instagram.com/evenzaevent",
      ],
      image: "https://evenzaa-sable.vercel.app/evenza-profile.webp",
    },
    {
      id: "stuti",
      name: "Stuti Shukla",
      jobTitle: "Co-Founder & Operations Lead",
      bio: "Co-Founder & Operations Lead at Evenza Hospitality Services. Leads destination wedding hospitality teams, guest shadow coordinators, grooming standards, and volunteer training across Jaipur and Rajasthan.",
      expertise: ["Destination Wedding Hospitality", "VIP Guest Relations", "Staff Training & Grooming", "Volunteer Programs"],
      url: "https://evenzaa-sable.vercel.app/about#stuti",
      profileUrl: "https://instagram.com/evenzaevent",
      sameAs: ["https://instagram.com/evenzaevent"],
      image: "https://evenzaa-sable.vercel.app/evenza-profile.webp",
    },
  ],

  // Social Channels
  social: {
    instagram: "https://instagram.com/evenzaevent",
    facebook: "https://www.facebook.com/people/Evenza-India/61591730651713/",
    threads: "https://www.threads.com/@evenzaevent",
    linkedin: "https://www.linkedin.com/in/evenza-india",
    telegram: "https://t.me/+78a-D_drgro2MTk1",
  },

  // Assets
  logo: "/evenza-profile-small.webp",
  logoFull: "/evenza-profile.webp",
  defaultOgImage: "/og-image.jpg",
  defaultOgWidth: 1200,
  defaultOgHeight: 630,

  // Knowledge & Authority
  knowsAbout: [
    "Event Manpower Staffing",
    "Hospitality Event Staffing",
    "Destination Wedding Guest Relations",
    "Corporate Summit & Conference Crew",
    "Exhibition & Trade Fair Booth Staff",
    "Live Concert & Festival Operations",
    "Trained Event Volunteers",
    "Tour Managers & VIP Escorts",
    "Crowd Control & Security Coordinators",
  ],
} as const;

export type SiteConfig = typeof siteConfig;

export const SITE_CONFIG = {
  ...siteConfig,
  url: siteConfig.SITE_URL,
  businessName: siteConfig.name,
};

export default siteConfig;
