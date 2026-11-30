export interface CaseStudy {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  eventType: string;
  location: string;
  date: string;
  client?: string;
  manpowerSupplied: string;
  thumbnail: string;
  images: string[];
  executiveSummary: string;
  challenge: string;
  solution: string;
  result: string;
  deliverables: string[];
  tags: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "royal-destination-wedding-jaipur",
    title: "Managing 1,000+ Guests at a Jaipur Royal Destination Wedding",
    seoTitle: "Wedding Hospitality Case Study Jaipur | Evenza",
    metaDescription: "See how Evenza managed RSVP desks, luggage logistics, and 65+ hospitality staff for a 1,000+ guest royal destination wedding in Jaipur.",
    eventType: "Destination Wedding",
    location: "Jaipur, Rajasthan",
    date: "December 2025",
    manpowerSupplied: "65+ Hospitality & Logistics Staff",
    thumbnail: "evenza/weddings/destination-wedding-hospitality-rajasthan",
    images: [
      "evenza/weddings/destination-wedding-logistics-crew-jaipur",
      "evenza/weddings/wedding-all-rounder-event-staff-jaipur",
      "evenza/weddings/wedding-desk-management-staff-jaipur",
      "evenza/weddings/wedding-hospitality-team-jaipur",
      "evenza/weddings/wedding-welcoming-girls-jaipur",
    ],
    executiveSummary:
      "Over three high-intensity days across Jaipur heritage venues and five partner hotels, Evenza deployed 65+ groomed hospitality executives, bilingual welcome hostesses, luggage runners, and family shadows for a 1,000+ guest destination wedding. Structured in two overlapping rotation shifts under senior supervisors, the team operated Jaipur Airport arrival desks from 06:00 AM, coordinated room-key check-ins with digital manifest tracking, and ensured zero-delay transitions from Mehendi and Sangeet functions to the royal Varmala procession.",
    challenge:
      "High-guest-count heritage weddings across Jaipur involve staggered flights into Jaipur International Airport (JAI), split accommodation across five boutique and luxury hotel properties, and tight gaps between afternoon Mehendi rituals and evening Sangeet showcases. Coordinating welcome hampers, room key envelopes, airport tempo transfers, elderly guest assistance, and 24/7 family shadow needs across 1,000+ invitees risked lobby queues and misrouted luggage without unified on-ground leadership.",
    solution:
      "Evenza built a hub-and-spoke manpower structure led by 4 senior zone supervisors (1 supervisor per 12–15 crew). Bilingual welcome executives greeted flights with placard branding, hotel hospitality desk teams ran pre-tagged key and tikka check-ins, dedicated luggage runners bar-coded bags directly to guest suites, and trained male/female family shadows stayed closely paired with immediate wedding principals across every ritual.",
    result:
      "100% on-schedule airport pickups and smooth five-hotel room allotments with zero lost luggage incidents across the 72-hour celebration. Host family members stayed free from operational firefighting while Evenza handled late-night VIP drop-offs, Sangeet prop cues, and departure transfers smoothly.",
    deliverables: [
      "Airport & Railway Welcome Desk Team (06:00 AM–11:00 PM Shifts)",
      "Multi-Hotel Check-In, Tikka & Room Hamper Placement Crew",
      "Tagged Luggage Logistics & Bell-Desk Runner Squad",
      "Dedicated Bride, Groom & Immediate Family Shadow Coordinators",
      "Shift Supervisors Managing Real-Time WhatsApp Manifest Updates",
    ],
    tags: ["Wedding", "Hospitality", "RSVP Management", "VIP Handlers"],
  },
  {
    slug: "corporate-tech-summit-jecc",
    title: "On-Ground Execution for a Major Tech Summit in Rajasthan",
    seoTitle: "Corporate Event Manpower Case Study JECC | Evenza",
    metaDescription: "Explore how Evenza deployed 40+ registration staff, QR badge executives & summit ushers for a 2,000-delegate corporate conference at JECC Jaipur.",
    eventType: "Corporate Summit",
    location: "JECC, Jaipur",
    date: "February 2026",
    manpowerSupplied: "40+ Event Volunteers & Registration Staff",
    thumbnail: "evenza/corporate/corporate-event-registration-team-jaipur",
    images: [
      "evenza/corporate/corporate-conference-registration-staff-jaipur",
      "evenza/corporate/corporate-event-badge-distribution-jaipur",
      "evenza/corporate/corporate-event-desk-management-jaipur",
      "evenza/corporate/corporate-event-help-desk-team-jaipur",
    ],
    executiveSummary:
      "At Jaipur Exhibition and Convention Centre (JECC) Sitapura, Evenza staffed a two-day, 2,000-delegate technology summit using 40+ tech-literate event volunteers, bilingual badge printing executives, auditorium ushers, and speaker lounge hosts. Pre-briefed 24 hours before doors opened, our counters eliminated morning check-in bottlenecks, kept multi-track breakout halls flowing on schedule, and supported exhibition booth inquiries with 100% uniform dress-code adherence.",
    challenge:
      "Large B2B conventions at JECC Sitapura face 80% of all 2,000+ attendees arriving within a concentrated 90-minute morning window. Traditional untrained temp labor struggles with QR badge thermal printers, enterprise guest etiquette, and multi-hall session changes, which creates registration queue delays before opening keynotes begin.",
    solution:
      "Evenza deployed screened college-educated bilingual registration executives and operational volunteers, running a hands-on dry run on the organizer's check-in web platform one day prior. Stationed across express QR counters, spot-registration desks, VIP speaker green rooms, and breakout hall doors, 3 on-ground supervisors rotated breaks and balanced counter queues dynamically.",
    result:
      "Delegate check-in time averaged under 45 seconds from queue entry to lanyard handover across peak keynote arrivals. Speaker sessions ran strictly on cue, exhibitor kits were tracked cleanly, and corporate organizers re-engaged Evenza as a preferred Rajasthan MICE staffing vendor.",
    deliverables: [
      "Pre-Trained QR Code & Thermal Badge Registration Counter Executives",
      "Delegate Kit & Conference Tote Bag Distribution Team",
      "VIP Speaker Green-Room & Keynote Cue Assistants",
      "Breakout Track Wayfinding & Auditorium Ushering Squad",
      "Supervisor-Led Queue Balancing & Hourly Attendance Logs",
    ],
    tags: ["Corporate Event", "Registration", "Event Volunteers", "Tech Staff"],
  },
  {
    slug: "live-music-concert-crew",
    title: "Backstage & Crowd Management for an International Concert",
    seoTitle: "Concert Manpower Case Study Rajasthan | Evenza",
    metaDescription: "See how Evenza supplied 50+ concert backstage crew, barricade runners & VIP hospitality staff for an international live music show in Jaipur.",
    eventType: "Live Concert",
    location: "Jaipur, Rajasthan",
    date: "March 2026",
    manpowerSupplied: "50+ Event Crew & Runners",
    thumbnail: "evenza/concerts/concert-event-manpower-jaipur",
    images: [
      "evenza/concerts/concert-backstage-crew-jaipur",
      "evenza/exhibitions/event-backstage-crew-jaipur",
      "evenza/exhibitions/event-on-ground-support-crew-jaipur",
      "evenza/exhibitions/event-production-support-staff-jaipur",
    ],
    executiveSummary:
      "For a high-decibel international live music concert in Jaipur, Evenza mobilized 50+ dual-role manpower personnel spanning heavy production load-in runners, artist hospitality liaisons, pit barricade support crew, F&B voucher verification teams, and VIP enclosure hosts. Running split shift handovers from soundcheck through overnight strike-down, zero backstage unauthorized breaches or hospitality service delays occurred across a multi-thousand-fan arena setup.",
    challenge:
      "International concert production schedules involve compressed changeovers, fragile backline gear movement, simultaneous box-office wristband surges at gates, and disciplined VIP/sponsor hospitality expectations steps away from high-volume general admission barricades. Crew fatigue during 12-hour load-in-to-encore windows makes casual unorganized hiring risky.",
    solution:
      "Evenza segregated the 50+ team into two specialized wings: heavy-duty backstage and console runners briefed on cable safety and green-room artist etiquette, and formally dressed VIP lounge/sponsor deck hospitality stewards. Two senior site supervisors maintained walkie-talkie coordination directly with show callers and venue security officers.",
    result:
      "Smooth artist green-room hospitality, rapid stage turnover between opening acts and headliners, orderly gate wristband scanning, and full post-show equipment inventory clearance without a single attrition drop-out through midnight wrap.",
    deliverables: [
      "Stage Backline, Soundcheck & Production Runner Crew",
      "Artist Liaison & Green-Room Hospitality Executives",
      "Gate Box-Office Wristband Exchange & Queue Stewards",
      "VIP Deck & Sponsor Lounge Table Service Staff",
      "Walkie-Coordinated Ground Supervisors for Split Shifts",
    ],
    tags: ["Concert", "Event Crew", "Runners", "VIP Hospitality"],
  },
];
