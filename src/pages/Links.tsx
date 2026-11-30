import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Instagram,
  Linkedin,
  Send,
  MessageCircle,
  Globe,
  Users,
  Facebook,
  UserPlus,
  ArrowUpRight,
  Briefcase,
  X,
  Handshake,
  Building2,
  Heart,
  Phone,
  Mail,
  Sparkles,
  ShieldCheck,
  Award,
  CalendarCheck,
  MapPin,
  CheckCircle2,
  Zap,
  ExternalLink,
  GraduationCap,
  Plane,
  Compass,
} from "lucide-react";
import { useState, useEffect } from "react";
import {
  INSTAGRAM,
  LINKEDIN,
  TELEGRAM,
  WHATSAPP,
  FACEBOOK,
  PHONE_TEL,
  EMAIL,
} from "@/lib/constants";
import { TopProofSlider, EventProofItem } from "@/components/TopProofSlider";

const WHATSAPP_COMMUNITY = "https://chat.whatsapp.com/EGyArsmV7TrA9MEFfCGt8V";
const SITE_URL = "https://evenzaa-sable.vercel.app";

const MAIN_LINKS = [
  {
    title: "Visit Our Official Website",
    href: "/",
    icon: Globe,
    desc: "Explore full event manpower & hospitality services",
  },
  {
    title: "Our Work & Event Highlights",
    href: "/case-studies",
    icon: Award,
    desc: "See photos and scale from 100+ past events",
  },
  {
    title: "Volunteer Program Details",
    href: "/volunteers",
    icon: GraduationCap,
    desc: "How it works, eligibility, perks & growth stages",
  },
  {
    title: "Telegram Channel Updates",
    href: TELEGRAM,
    icon: Send,
    desc: "Fast alerts for upcoming event opportunities",
  },
];

const SOCIAL_LINKS = [
  { icon: Instagram, href: INSTAGRAM, label: "Instagram" },
  { icon: Facebook, href: FACEBOOK, label: "Facebook" },
  { icon: Linkedin, href: LINKEDIN, label: "LinkedIn" },
];

const WHATSAPP_OPTIONS = [
  {
    role: "Fresher & Student",
    icon: GraduationCap,
    desc: "Earn while studying, travel free & get certificates",
    message: "Hi Evenza! I'm a student/fresher looking to join your volunteer community, earn part-time, and gain live event experience.",
  },
  {
    role: "Experienced Freelancer",
    icon: Award,
    desc: "Team leads, supervisors & high-responsibility gigs",
    message: "Hi Evenza! I'm an experienced event freelancer / crew lead interested in leading on-ground operations for upcoming events.",
  },
  {
    role: "Event Planner & Agency",
    icon: Briefcase,
    desc: "Reliable, vetted on-ground manpower pan-India",
    message: "Hi Evenza, I'm an event planner/agency looking for a reliable manpower and hospitality partner for my upcoming events.",
  },
  {
    role: "Corporate Company",
    icon: Building2,
    desc: "Annual days, brand launches & employee summits",
    message: "Hi Evenza! We represent a corporate company and need professional manpower and coordinators for our upcoming corporate event.",
  },
  {
    role: "MICE Company",
    icon: Globe,
    desc: "Conferences, exhibitions & multi-thousand delegate care",
    message: "Hi Evenza! We are a MICE agency looking for large-scale registration desk management, crowd ushers, and conference crew.",
  },
  {
    role: "Tour Manager",
    icon: Compass,
    desc: "Airport transfers, guest welcome & luggage logistics",
    message: "Hi Evenza! I'm a tour manager / travel coordinator looking for on-ground hospitality staff and guest coordination.",
  },
  {
    role: "Wedding Company & Host",
    icon: Heart,
    desc: "Royal welcoming girls, banquet hospitality & shadow crew",
    message: "Hi Evenza! We are a wedding company / hosts looking for professional hospitality staff, shadow coordinators, and guest management.",
  },
  {
    role: "Event Organizer",
    icon: Zap,
    desc: "Concerts, marathons & sports arena ground crew",
    message: "Hi Evenza! I'm organizing a concert/sports event and need experienced ground operations, crowd marshals, and backstage crew.",
  },
  {
    role: "Hospitality Team",
    icon: Users,
    desc: "VIP lounge hostesses, banquet staff & ushering",
    message: "Hi Evenza! I'm interested in joining your VIP hospitality and hostess team for luxury events and high-profile summits.",
  },
  {
    role: "Mediator & Partner",
    icon: Handshake,
    desc: "Vendor collaboration, cross-agency liaisons & referrals",
    message: "Hi Evenza! I'm an event mediator / vendor interested in exploring collaboration and partnership opportunities with Evenza.",
  },
  {
    role: "General Support",
    icon: MessageCircle,
    desc: "General inquiries or custom requirements",
    message: "Hi Evenza, I have a general inquiry and would like to speak with your team.",
  }
];

export function Links() {
  const [showWaModal, setShowWaModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [selectedProof, setSelectedProof] = useState<EventProofItem | null>(null);

  const handleDownloadVCard = () => {
    // Robust OS Identification
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.userAgent.includes("Mac") && "ontouchend" in document);

    // vCard content ensuring correct line breaks (\r\n is standard for vCard)
    const vcard = `BEGIN:VCARD\r
VERSION:3.0\r
FN:Evenza Manpower & Hospitality\r
ORG:Evenza Manpower & Hospitality Company\r
TITLE:Event Manpower & Hospitality Partner\r
TEL;TYPE=WORK,VOICE:+919161710849\r
TEL;TYPE=CELL,VOICE:+919219465819\r
EMAIL;TYPE=WORK:${EMAIL}\r
URL:${SITE_URL}\r
NOTE:Services: Event Manpower, Hospitality Crew, Volunteers, Production Team. Let's elevate your next event!\r
END:VCARD`;

    if (isIOS) {
      // iOS Safari blocks direct navigation to blob URLs but supports opening data URIs directly to trigger the native Contacts app
      const dataURI = `data:text/vcard;charset=utf-8,${encodeURIComponent(vcard)}`;
      window.location.href = dataURI;
    } else {
      // Standard Blob download for Android, Windows, Mac Desktop (Chrome, Edge, Firefox, etc.)
      const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Evenza_Contact.vcf";
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up the URL object after a short delay
      setTimeout(() => URL.revokeObjectURL(url), 500);
    }
  };

  // Lock background scroll & close any open modal on Escape
  useEffect(() => {
    const hasModal = showWaModal || showContactModal || Boolean(selectedProof);
    if (hasModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowWaModal(false);
        setShowContactModal(false);
        setSelectedProof(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [showWaModal, showContactModal, selectedProof]);

  return (
    <main id="main-content" className="min-h-screen-dvh relative bg-background pb-12">
      <Helmet>
        <title>Connect with Evenza | Links &amp; Socials</title>
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href="https://evenzaa-sable.vercel.app/links" />
        <meta
          name="description"
          content="Connect with Evenza Hospitality Services. Find all our official links, event manpower proofs, volunteer gigs, and contact channels in one place."
        />
        <meta property="og:title" content="Connect with Evenza | Official Links &amp; Event Community" />
        <meta
          property="og:description"
          content="Connect with Evenza Hospitality Services — volunteer community, WhatsApp enquiry, portfolio proofs, and contact details."
        />
        <meta property="og:url" content="https://evenzaa-sable.vercel.app/links" />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Top Sliding Event & Manpower Working Proofs Showcase */}
      <TopProofSlider onSelectProof={(proof) => setSelectedProof(proof)} />

      <div className="max-w-md mx-auto px-4 relative z-20 -mt-16 sm:-mt-20">
        {/* Profile Avatar & Bio */}
        <div className="flex flex-col items-center text-center mb-5">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-background bg-[#191e10] shadow-[0_16px_40px_rgba(0,0,0,0.35)] ring-2 ring-gold/50 flex items-center justify-center overflow-hidden relative group">
            <img
              src="/evenza-profile-small.webp"
              width={128}
              height={128}
              alt="Evenza Hospitality Services official logo"
              loading="eager"
              fetchpriority="high"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mt-3 mb-1 inline-flex items-center justify-center gap-2">
            <span>Evenza India</span>
            <span className="w-5 h-5 rounded-full bg-emerald-700/15 inline-flex items-center justify-center" aria-hidden="true">
              <svg className="w-3 h-3 text-emerald-700 dark:text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
              </svg>
            </span>
          </h1>
          <p className="text-muted-foreground text-xs sm:text-sm max-w-xs mx-auto leading-relaxed">
            India&apos;s Premier Event Manpower &amp; Hospitality Partner
          </p>

          {/* High-contrast value pill */}
          <div className="mt-3 inline-flex flex-wrap items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-[11px] font-medium text-foreground">
            <span className="flex items-center gap-1 text-gold font-bold">
              <Sparkles className="w-3 h-3 text-gold" aria-hidden="true" />
              Earn While Studying
            </span>
            <span className="text-muted-foreground" aria-hidden="true">•</span>
            <span>Free Travel</span>
            <span className="text-muted-foreground" aria-hidden="true">•</span>
            <span className="text-emerald-800 dark:text-emerald-400 font-semibold">Certificate Provided</span>
          </div>
        </div>

        {/* PRIMARY HERO ACTIONS */}
        <h2 className="sr-only">Quick Connection Options</h2>
        <div className="flex flex-col gap-3 mb-4">
          {/* Action 1: For Freshers & Students */}
          <a
            href={WHATSAPP_COMMUNITY}
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden group flex items-center p-3.5 sm:p-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white transition-colors duration-200 shadow-lg text-left"
          >
            <div className="w-12 h-12 rounded-xl bg-white/15 text-white flex items-center justify-center shrink-0 mr-3.5 shadow-sm">
              <Users className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-950 bg-white px-2 py-0.5 rounded-full">
                  Students &amp; Freshers
                </span>
              </div>
              <div className="font-bold text-base sm:text-lg text-white group-hover:underline underline-offset-2 truncate">
                Join Volunteer WhatsApp Group
              </div>
              <div className="text-[11px] sm:text-xs text-white/95 truncate">
                Part-time event gigs • Free travel &amp; food • Certificate
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-white shrink-0 ml-1.5" aria-hidden="true" />
          </a>

          {/* Action 2: For Event Planners & Clients */}
          <a
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
              "Hi Evenza! I'm an event planner / client looking to hire professional manpower & hospitality crew for an upcoming event or project. Can we discuss?"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden group flex items-center p-3.5 sm:p-4 rounded-2xl bg-card border-2 border-gold/50 hover:border-gold hover:bg-gold/5 transition-colors duration-200 shadow-md text-left"
          >
            <div className="w-12 h-12 rounded-xl bg-gold/15 text-gold flex items-center justify-center shrink-0 mr-3.5">
              <Briefcase className="w-6 h-6 text-gold" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gold bg-gold/15 px-2 py-0.5 rounded-full">
                  Planners &amp; Clients
                </span>
              </div>
              <div className="font-bold text-base sm:text-lg text-foreground group-hover:text-gold transition-colors truncate">
                WhatsApp for New Project
              </div>
              <div className="text-[11px] sm:text-xs text-muted-foreground truncate">
                Hire manpower, ushers &amp; event crew pan-India
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-gold shrink-0 ml-1.5" aria-hidden="true" />
          </a>
        </div>

        {/* Quick Utility Actions (>= 48px touch targets) */}
        <div className="grid grid-cols-2 gap-2.5 mb-6">
          <button
            type="button"
            onClick={() => setShowContactModal(true)}
            className="flex items-center justify-center gap-2 py-3 min-h-[48px] px-3 rounded-xl bg-card hover:bg-muted border border-border text-xs font-semibold text-foreground transition-colors"
          >
            <UserPlus className="w-4 h-4 text-gold" aria-hidden="true" />
            <span>Save Contact Card</span>
          </button>

          <button
            type="button"
            onClick={() => setShowWaModal(true)}
            className="flex items-center justify-center gap-2 py-3 min-h-[48px] px-3 rounded-xl bg-card hover:bg-muted border border-border text-xs font-semibold text-foreground transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            <span>Specific Role Chat</span>
          </button>
        </div>

        {/* Links List */}
        <h2 className="sr-only">Official Evenza Websites &amp; Directories</h2>
        <div className="w-full space-y-3 mb-8">
          {MAIN_LINKS.map((link) => {
            const isInternal = link.href.startsWith("/");
            return isInternal ? (
              <Link
                key={link.title}
                to={link.href}
                className="group flex items-center p-3.5 sm:p-4 rounded-2xl border border-border bg-card hover:border-gold hover:bg-gold/5 transition-colors duration-200 w-full min-h-[64px]"
              >
                <div className="flex items-center justify-center w-11 h-11 rounded-xl shrink-0 mr-3.5 bg-muted text-foreground group-hover:text-gold group-hover:bg-gold/10 transition-colors">
                  <link.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="font-semibold text-foreground text-sm sm:text-[15px] group-hover:text-gold transition-colors pr-2 truncate">
                    {link.title}
                  </div>
                  {link.desc && (
                    <div className="text-[11px] sm:text-xs text-muted-foreground mt-0.5 line-clamp-1">
                      {link.desc}
                    </div>
                  )}
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-muted-foreground group-hover:text-gold" aria-hidden="true" />
              </Link>
            ) : (
              <a
                key={link.title}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center p-3.5 sm:p-4 rounded-2xl border border-border bg-card hover:border-gold hover:bg-gold/5 transition-colors duration-200 w-full min-h-[64px]"
              >
                <div className="flex items-center justify-center w-11 h-11 rounded-xl shrink-0 mr-3.5 bg-muted text-foreground group-hover:text-gold group-hover:bg-gold/10 transition-colors">
                  <link.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="font-semibold text-foreground text-sm sm:text-[15px] group-hover:text-gold transition-colors pr-2 truncate">
                    {link.title}
                  </div>
                  {link.desc && (
                    <div className="text-[11px] sm:text-xs text-muted-foreground mt-0.5 line-clamp-1">
                      {link.desc}
                    </div>
                  )}
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-muted-foreground group-hover:text-gold" aria-hidden="true" />
              </a>
            );
          })}
        </div>

        {/* Social Icons Row */}
        <div className="flex justify-center items-center gap-4">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:text-gold hover:border-gold transition-colors duration-200 shadow-sm"
            >
              <social.icon className="w-5 h-5" aria-hidden="true" />
            </a>
          ))}
        </div>

        {/* Footer Attribution */}
        <div className="mt-10 pt-8 border-t border-border text-xs text-muted-foreground text-center">
          <div className="font-display italic text-lg text-gold mb-2" aria-hidden="true">E</div>
          © {new Date().getFullYear()} Shree Ji Company Pvt. Ltd. <br />
          All rights reserved.
        </div>
      </div>

      {/* Smart WhatsApp Modal */}
      {showWaModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="wa-modal-title"
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={() => setShowWaModal(false)}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />
          <div className="relative w-full max-w-md bg-card border border-border rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 pb-4 border-b border-border flex items-center justify-between shrink-0">
              <div>
                <h2 id="wa-modal-title" className="font-display text-xl font-bold text-foreground">
                  How can we help?
                </h2>
                <p className="text-xs text-muted-foreground mt-1">Select your profile to start chatting.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowWaModal(false)}
                aria-label="Close WhatsApp options"
                className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-muted/80 transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto flex-1">
              <div className="space-y-3">
                {WHATSAPP_OPTIONS.map((opt) => (
                  <a
                    key={opt.role}
                    href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(opt.message)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setShowWaModal(false)}
                    className="flex items-center p-4 rounded-2xl border border-border bg-card hover:border-emerald-700 transition-colors group w-full text-left"
                  >
                    <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center shrink-0 mr-4">
                      <opt.icon className="w-5 h-5 text-foreground group-hover:text-emerald-700 dark:group-hover:text-emerald-400" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-foreground group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                        {opt.role}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">{opt.desc}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Save Contact Modal */}
      {showContactModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={() => setShowContactModal(false)}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />
          <div className="relative w-full max-w-sm bg-card border border-border rounded-3xl shadow-2xl overflow-hidden flex flex-col">
            <div className="p-6 pb-4 border-b border-border flex items-center justify-between shrink-0">
              <div>
                <h2 id="contact-modal-title" className="font-display text-xl font-bold text-foreground">
                  Save Contact
                </h2>
                <p className="text-xs text-muted-foreground mt-1">Download or save manually</p>
              </div>
              <button
                type="button"
                onClick={() => setShowContactModal(false)}
                aria-label="Close save contact dialog"
                className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-muted/80 transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 flex flex-col gap-6">
              <button
                type="button"
                onClick={handleDownloadVCard}
                className="btn-primary w-full justify-center text-sm rounded-xl shadow-soft"
              >
                <UserPlus className="w-4 h-4" aria-hidden="true" /> Download Contact Card
              </button>

              <div className="space-y-4">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                  Manual Save Info
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-foreground" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold tracking-wide">+91 91617 10849</div>
                    <div className="text-xs text-muted-foreground">Primary Booking / Info</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-foreground" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold tracking-wide">+91 92194 65819</div>
                    <div className="text-xs text-muted-foreground">Operations / Alternate</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-foreground" aria-hidden="true" />
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-sm font-semibold tracking-wide truncate">{EMAIL}</div>
                    <div className="text-xs text-muted-foreground">Official Email</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Event Proof Modal */}
      {selectedProof && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="proof-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={() => setSelectedProof(null)}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />

          <div className="relative w-full max-w-lg bg-card border border-border rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] z-10">
            <div className="relative h-48 sm:h-56 w-full shrink-0 overflow-hidden bg-neutral-900">
              <img
                src={selectedProof.image}
                alt={`${selectedProof.title} — ${selectedProof.location}`}
                width={500}
                height={224}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/35" />

              <button
                type="button"
                onClick={() => setSelectedProof(null)}
                aria-label="Close event proof dialog"
                className="absolute top-3 right-3 w-12 h-12 rounded-full bg-black/75 flex items-center justify-center text-white hover:bg-black transition-colors z-20"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-20 pr-14">
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-700 text-white flex items-center gap-1 shadow-sm">
                  <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                  Verified Event Proof
                </span>
                <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-black/75 text-amber-200 border border-amber-300/35">
                  {selectedProof.tag}
                </span>
              </div>

              <div className="absolute bottom-3 left-4 right-4 z-20 text-left">
                <div className="text-xs text-amber-300 font-semibold uppercase tracking-wider mb-0.5">
                  {selectedProof.category}
                </div>
                <h2 id="proof-modal-title" className="text-lg sm:text-xl font-bold text-white leading-tight">
                  {selectedProof.title}
                </h2>
                <div className="flex items-center gap-1.5 text-xs text-white/90 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                  <span>{selectedProof.location}</span>
                  <span className="text-white/50" aria-hidden="true">•</span>
                  <span className="text-emerald-300 font-semibold">{selectedProof.scale}</span>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4 text-left">
              <div className="p-3.5 rounded-2xl bg-gold/10 border border-gold/25 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                      Event Scope &amp; Operations
                    </div>
                    <div className="text-sm sm:text-base font-bold text-foreground">
                      {selectedProof.scale}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-700/15 text-emerald-800 dark:text-emerald-400 border border-emerald-700/30">
                      <Zap className="w-3 h-3" aria-hidden="true" />
                      {selectedProof.badge}
                    </span>
                  </div>
                </div>

                <div className="text-[11px] text-foreground/85 font-medium bg-card px-2.5 py-1.5 rounded-xl border border-border">
                  <strong>Designed For:</strong> {selectedProof.audience}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5 flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  Role &amp; On-Ground Operations
                </h3>
                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed bg-muted/40 p-3 rounded-xl border border-border">
                  {selectedProof.proofText}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  Included Perks &amp; Opportunities
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedProof.perks.map((perk, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 p-2 rounded-xl bg-card border border-border text-xs text-foreground"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-muted/40 border border-border flex items-start gap-2.5 text-xs text-muted-foreground">
                <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <strong className="text-foreground">Official Certificate &amp; 100% Genuine:</strong> Evenza provides an official experience certificate and recognition for every event. Zero registration fees or deposits.
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-5 border-t border-border bg-card shrink-0 flex flex-col sm:flex-row gap-2.5">
              <a
                href={WHATSAPP_COMMUNITY}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 min-h-[48px] px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs sm:text-sm shadow-md transition-colors"
              >
                <Users className="w-4 h-4" aria-hidden="true" />
                Join Volunteer Network
              </a>

              <a
                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
                  `Hi Evenza! I saw your work on "${selectedProof.title}". I'm an event planner / organizer interested in hiring professional manpower for an upcoming event.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-3 min-h-[48px] px-4 rounded-xl border border-border hover:bg-muted text-foreground font-semibold text-xs sm:text-sm transition-colors"
              >
                <Briefcase className="w-4 h-4 text-gold" aria-hidden="true" />
                Hire Manpower
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
