import { useState } from "react";
import { Sparkles, CheckCircle2, Eye, Pause, Play } from "lucide-react";

export interface EventProofItem {
  id: string;
  title: string;
  role: string;
  category:
    | "Conferences"
    | "Concerts"
    | "Sports & Gaming"
    | "Luxury Weddings"
    | "Exhibitions"
    | "MICE & Corporate"
    | "Project-Based Work"
    | "Sports Event";
  tag: string;
  badge: string;
  image: string;
  thumb: string;
  location: string;
  scale: string;
  perks: string[];
  proofText: string;
  audience: string;
  highlights: string;
}

const EVENT_PROOFS: EventProofItem[] = [
  {
    id: "destination-wedding",
    title: "Luxury Palace Destination Wedding",
    role: "Guest Welcome & VIP Hospitality Crew",
    category: "Luxury Weddings",
    tag: "Royal Hospitality",
    badge: "Stay, Travel & Food Covered",
    image: "/assets/img/portfolio/optimized/destination-wedding-hospitality-rajasthan.webp",
    thumb: "/assets/img/portfolio/optimized/destination-wedding-hospitality-rajasthan-thumb.webp",
    location: "Udaipur & Jaipur Palaces",
    scale: "75+ Hospitality Crew Deployed",
    audience: "Wedding Planners • Tour Managers • Volunteers",
    perks: [
      "Free 5-Star Stay & Food Covered",
      "All Outstation Travel Covered",
      "Official Experience Certificate",
      "High-Profile Networking & Luxury Exposure",
      "Multi-Day Event Operations Experience",
    ],
    proofText:
      "End-to-end luxury hospitality operations. Vetted student volunteers and experienced freelancers handled airport transfers, royal guest welcomes, banquet coordination, and palace hospitality.",
    highlights: "Travel & Explore While Volunteering • Multi-Day Heritage Experience",
  },
  {
    id: "corporate-conference",
    title: "Rajasthan Leadership & Tech Summit",
    role: "Delegate Registration & Help Desk",
    category: "Conferences",
    tag: "Corporate Summit",
    badge: "2,500+ Delegates Managed",
    image: "/assets/img/portfolio/optimized/corporate-conference-team-jaipur.webp",
    thumb: "/assets/img/portfolio/optimized/corporate-conference-team-jaipur-thumb.webp",
    location: "JECC Sitapura, Jaipur",
    scale: "40+ Corporate Crew",
    audience: "MICE Companies • Event Agencies • Students",
    perks: [
      "Official Experience Certificate",
      "Corporate Networking with Industry Leaders",
      "Executive Resume & LinkedIn Booster",
      "High-Tea & Buffet Meals Provided",
      "AC Hall Registration & QR Pass Coordination",
    ],
    proofText:
      "Managed registration counters, badge printing, and delegate navigation for India's leading corporate conclave. Ideal ground experience for management students and corporate coordinators.",
    highlights: "Real Corporate Exposure • Direct Networking with Planners",
  },
  {
    id: "concert-crew",
    title: "Arena & Mega Live Concerts",
    role: "Artist Hospitality & Backstage Crew",
    category: "Concerts",
    tag: "Live Concert Crew",
    badge: "Backstage Artist Access",
    image: "/assets/img/portfolio/optimized/concert-backstage-crew-jaipur.webp",
    thumb: "/assets/img/portfolio/optimized/concert-backstage-crew-jaipur-thumb.webp",
    location: "Jaipur, Rajasthan",
    scale: "50+ Production & Crowd Crew",
    audience: "Concert Promoters • Music Enthusiasts • Youth",
    perks: [
      "Live Concert Crew Duty Passes",
      "Official Crew Identity Card & Certificate",
      "Artist Greenroom & Backline Coordination",
      "Crew Meals & Refreshments Provided",
      "High-Energy Live Production Skills",
    ],
    proofText:
      "Fast-paced live show management. Volunteers and production crew coordinated artist hospitality, backstage security escorts, stage backline, and VIP lounge entry for headline performers.",
    highlights: "Live Music Industry Hands-On Work • Backstage Operations",
  },
  {
    id: "sports-tournament",
    title: "National Cricket & Sports Tournament",
    role: "Ground Operations & Dugout Crew",
    category: "Sports & Gaming",
    tag: "Sports & Gaming Crew",
    badge: "Stadium Operations",
    image: "/assets/img/portfolio/optimized/sports-tournament-event-crew-jaipur.webp",
    thumb: "/assets/img/portfolio/optimized/sports-tournament-event-crew-jaipur-thumb.webp",
    location: "SMS Stadium, Jaipur",
    scale: "60+ Stadium Operations Staff",
    audience: "Sports Leagues • Gaming Brands • Sports Volunteers",
    perks: [
      "Match Day Access & Official Crew Gear",
      "Player Dugout & Boundary Management",
      "Official Experience Certificate & Recognition",
      "Energy Drinks & Crew Meals Included",
      "Dynamic Arena Crowd Management Experience",
    ],
    proofText:
      "Ground crew and sports volunteers managed player dugouts, boundary logistics, VIP boxes, spectator turnstiles, and live arena activations.",
    highlights: "Stadium Match-Day Operations • Coordinated Field Teams",
  },
  {
    id: "trade-expo",
    title: "International Trade & Auto Expo",
    role: "Brand Promoters & Stall Coordinators",
    category: "Exhibitions",
    tag: "Mega Expo Crew",
    badge: "Top Brand Connect",
    image: "/assets/img/portfolio/optimized/exhibition-promoter-team-rajasthan.webp",
    thumb: "/assets/img/portfolio/optimized/exhibition-promoter-team-rajasthan-thumb.webp",
    location: "JECC Jaipur",
    scale: "35+ Brand Promoters Placed",
    audience: "Exhibition Organizers • Corporate Brands • College Youth",
    perks: [
      "Direct Brand & Exhibitor Interaction",
      "Official Certificate & Performance Letter",
      "Communication & Lead Generation Skills",
      "Buffet Meals & Beverage Coupons",
      "Flexible Shifts for College Students",
    ],
    proofText:
      "Student promoters and brand advocates managed major exhibition pavilions, attendee inquiries, product demonstrations, and corporate networking.",
    highlights: "Build Communications & Sales Skills • Connect with Corporates",
  },
  {
    id: "volunteer-leads",
    title: "Evenza Youth Volunteer Network",
    role: "On-Ground Team Leads & Operations",
    category: "MICE & Corporate",
    tag: "Team Lead Network",
    badge: "Pan-India Crew Network",
    image: "/assets/img/portfolio/optimized/event-volunteer-management-team-jaipur.webp",
    thumb: "/assets/img/portfolio/optimized/event-volunteer-management-team-jaipur-thumb.webp",
    location: "Pan-India / Rajasthan",
    scale: "1,000+ Trained Network Crew",
    audience: "Event Experts • Coordinators • Experienced Freelancers",
    perks: [
      "Career Progression to Team Lead & Manager",
      "Official Leadership Certificate & Letter of Recommendation",
      "Pan-India Travel Gigs & Interstate Events",
      "Collaborate with Tour Managers & Supervisors",
      "Community of Motivated Students & Event Pros",
    ],
    proofText:
      "Start as an event volunteer, learn on-ground execution, and step up to team lead roles overseeing crews of 10 to 50 members at major festivals and summits.",
    highlights: "Real Growth • Become an Operations Lead",
  },
  {
    id: "medical-conclave",
    title: "Pan-India Medical & Doctors Conclave",
    role: "Delegate Help Desk & Kit Coordination",
    category: "Conferences",
    tag: "National Convention",
    badge: "Official Certification",
    image: "/assets/img/portfolio/optimized/corporate-event-kit-distribution-staff-jaipur.webp",
    thumb: "/assets/img/portfolio/optimized/corporate-event-kit-distribution-staff-jaipur-thumb.webp",
    location: "Birla Auditorium, Jaipur",
    scale: "30+ Registration Volunteers",
    audience: "MICE Planners • Association Organizers • Students",
    perks: [
      "Official Certificate of Event Operations",
      "Formal Professional Working Environment",
      "Zero Registration Fees — 100% Genuine",
      "Buffet Lunch & High-Tea Included",
      "Valuable Interpersonal & Organizational Experience",
    ],
    proofText:
      "Organized registration desks, conference bag distribution, and audio-visual room support for medical professionals and delegates from across India.",
    highlights: "Disciplined Professional Setting • Ideal for First-Time Crew",
  },
  {
    id: "crowd-management",
    title: "Arena Marathon & Sports Run",
    role: "Route Marshals & Crowd Crew",
    category: "Sports & Gaming",
    tag: "Live Arena Ops",
    badge: "Medal & Stage Crew",
    image: "/assets/img/portfolio/optimized/sports-event-crowd-management-jaipur.webp",
    thumb: "/assets/img/portfolio/optimized/sports-event-crowd-management-jaipur-thumb.webp",
    location: "Jaipur City Circuit",
    scale: "80+ Volunteers Placed",
    audience: "Marathon Organizers • Athletic Clubs • Youth Volunteers",
    perks: [
      "Official Crew Jersey, Cap & Medals",
      "Early Morning Energetic Shift",
      "Official Certificate of Contribution",
      "Breakfast, Energy Drinks & Snacks",
      "Teamwork & City-Scale Coordination",
    ],
    proofText:
      "Volunteers managed hydration stations, timing-chip checkpoints, participant guidance, and finish-line medal ceremonies.",
    highlights: "Energizing Atmosphere • City-Wide Coordination",
  },
];

interface TopProofSliderProps {
  onSelectProof: (proof: EventProofItem) => void;
}

function ProofCard({
  item,
  index,
  isClone,
  onSelectProof,
}: {
  item: EventProofItem;
  index: number;
  isClone?: boolean;
  onSelectProof: (proof: EventProofItem) => void;
}) {
  return (
    <button
      type="button"
      tabIndex={isClone ? -1 : 0}
      aria-hidden={isClone ? "true" : undefined}
      onClick={() => onSelectProof(item)}
      aria-label={isClone ? undefined : `Inspect proof details: ${item.title} (${item.location})`}
      className="w-48 sm:w-60 h-32 sm:h-36 rounded-2xl overflow-hidden relative shrink-0 border border-white/20 bg-neutral-900 shadow-lg hover:border-amber-300 transition-transform duration-200 hover:scale-[1.02] text-left group/card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
    >
      <img
        src={item.thumb}
        alt={isClone ? "" : item.title}
        width={240}
        height={144}
        loading={!isClone && index < 5 ? "eager" : "lazy"}
        fetchpriority={!isClone && index === 0 ? "high" : "auto"}
        decoding="async"
        className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/25 pointer-events-none" />

      <div className="absolute top-2 left-2 right-2 flex items-center justify-between gap-1 z-10 pointer-events-none">
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/80 text-amber-200 border border-amber-300/30 truncate">
          {item.badge}
        </span>
        <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-md bg-emerald-700 text-white flex items-center gap-0.5 shrink-0">
          <CheckCircle2 className="w-2.5 h-2.5" aria-hidden="true" />
          <span>Verified</span>
        </span>
      </div>

      <div className="absolute bottom-2 left-2 right-2 z-10 text-left pointer-events-none">
        <div className="text-[11px] font-bold text-white line-clamp-1">{item.title}</div>
        <div className="flex items-center justify-between text-[10px] text-white/85 mt-0.5">
          <span className="truncate max-w-[125px] text-amber-200 font-medium">{item.role}</span>
          <span className="flex items-center gap-0.5 text-white/80 shrink-0">
            <Eye className="w-2.5 h-2.5 text-amber-300" aria-hidden="true" />
            Details
          </span>
        </div>
      </div>
    </button>
  );
}

export function TopProofSlider({ onSelectProof }: TopProofSliderProps) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="w-full relative overflow-hidden bg-[#161a10] bg-gradient-to-b from-[#2a3219] via-[#1c2211] to-[#12160b] select-none">
      {/* Subtle pattern grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#d4a253 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="absolute left-0 inset-y-0 w-8 sm:w-14 bg-gradient-to-r from-[#12160b] to-transparent z-20 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute right-0 inset-y-0 w-8 sm:w-14 bg-gradient-to-l from-[#12160b] to-transparent z-20 pointer-events-none"
      />

      <div className="relative z-10 pt-3 pb-14 sm:pb-16 flex flex-col justify-between">
        {/* Top Ticker Header + Accessible Pause/Play Control */}
        <div className="px-4 mb-2.5 flex items-center justify-between max-w-5xl mx-auto w-full gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex rounded-full h-2 w-2 bg-emerald-400 shrink-0" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs font-bold tracking-wide uppercase text-white truncate flex items-center gap-1.5">
              Live Event Working Proofs
              <span className="hidden sm:inline-block text-amber-200 font-normal">| Pan-India Crew</span>
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setPaused((v) => !v)}
              aria-pressed={paused}
              aria-label={paused ? "Resume proof slider animation" : "Pause proof slider animation"}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-white bg-neutral-900/95 hover:bg-neutral-900 border border-white/25 px-2.5 py-1 min-h-[36px] rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              {paused ? <Play className="w-3 h-3" aria-hidden="true" /> : <Pause className="w-3 h-3" aria-hidden="true" />}
              <span>{paused ? "Play" : "Pause"}</span>
            </button>
            <div className="hidden xs:flex items-center gap-1.5 text-[11px] font-semibold text-amber-200 bg-black/40 px-2.5 py-1 rounded-full border border-amber-300/35">
              <Sparkles className="w-3 h-3 text-amber-300 shrink-0" aria-hidden="true" />
              <span>Pan-India Gigs</span>
            </div>
          </div>
        </div>

        {/* Marquee Track — Primary interactive list + aria-hidden duplicate track */}
        <div className="w-full overflow-hidden relative">
          <div className={`animate-proof-marquee flex gap-3 sm:gap-4 px-2 ${paused ? "is-paused" : ""}`}>
            {EVENT_PROOFS.map((item, index) => (
              <ProofCard
                key={item.id}
                item={item}
                index={index}
                onSelectProof={onSelectProof}
              />
            ))}
            <div aria-hidden="true" className="flex gap-3 sm:gap-4 shrink-0">
              {EVENT_PROOFS.map((item, index) => (
                <ProofCard
                  key={`${item.id}-clone`}
                  item={item}
                  index={index}
                  isClone
                  onSelectProof={onSelectProof}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="px-4 mt-2 text-center text-[11px] text-white/80">
          Tap any card to inspect crew scale, event perks &amp; certificates
        </div>
      </div>
    </div>
  );
}
