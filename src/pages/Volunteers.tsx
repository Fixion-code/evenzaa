import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useState } from "react";
import {
  Users,
  Star,
  Shield,
  Zap,
  ChevronRight,
  ChevronDown,
  MessageCircle,
  GraduationCap,
  Briefcase,
  Heart,
  Clock,
  MapPin,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Trophy,
  Phone,
} from "lucide-react";
import { PHONE, PHONE_TEL, WHATSAPP, EMAIL } from "@/lib/constants";

const SITE = "https://evenzaa-sable.vercel.app";
const WHATSAPP_COMMUNITY = "https://chat.whatsapp.com/EGyArsmV7TrA9MEFfCGt8V";

// ──────────────────── DATA ────────────────────

const BENEFITS = [
  {
    icon: GraduationCap,
    title: "Real Event Experience",
    desc: "Work on live events — concerts, corporate summits, weddings, expos. The experience you build here is the kind that looks great on your resume and actually teaches you how the industry works.",
    color: "from-violet-500/20 to-purple-500/10",
    border: "border-violet-500/20",
  },
  {
    icon: Briefcase,
    title: "Earn Part-Time",
    desc: "Get paid for each event you work. No monthly commitments, no fixed schedules. Pick events that fit your college timetable and earn while you learn.",
    color: "from-amber-500/20 to-yellow-500/10",
    border: "border-amber-500/20",
  },
  {
    icon: Shield,
    title: "100% Genuine — No Scam",
    desc: "Evenza is a registered company (brand of Shree Ji Company Pvt. Ltd.). We don't charge registration fees, we don't ask for deposits. If any company asks you to pay to volunteer — walk away.",
    color: "from-emerald-500/20 to-green-500/10",
    border: "border-emerald-500/20",
  },
  {
    icon: Users,
    title: "Join the Evenza Community",
    desc: "Become part of our WhatsApp volunteer community. Get first-access notifications for upcoming events in your city, connect with other volunteers, and grow your network in the event industry.",
    color: "from-blue-500/20 to-cyan-500/10",
    border: "border-blue-500/20",
  },
  {
    icon: Star,
    title: "Freelance Flexibility",
    desc: "Work as a freelancer. There's no boss telling you when to show up — you choose your events. Whether you're in college or maintaining another career, fit Evenza events around your life.",
    color: "from-rose-500/20 to-pink-500/10",
    border: "border-rose-500/20",
  },
  {
    icon: Trophy,
    title: "Grow Into a Full Role",
    desc: "Many of our supervisors and event managers started as volunteers. Show up, perform well, and the door to a full-time role — or a consistent freelance career in events — opens naturally.",
    color: "from-orange-500/20 to-amber-500/10",
    border: "border-orange-500/20",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Join the WhatsApp Community",
    desc: "Click the button below to join the Evenza Volunteers WhatsApp community. This is where we post all upcoming event opportunities.",
    icon: MessageCircle,
  },
  {
    step: "02",
    title: "Get Event Notifications",
    desc: "When a new event is coming up in your city, we post the details — date, location, role, and pay. You choose whether you want to apply.",
    icon: Zap,
  },
  {
    step: "03",
    title: "Get Shortlisted & Briefed",
    desc: "We select volunteers based on availability and suitability. If you're selected, you receive a briefing before the event covering exactly what's expected.",
    icon: CheckCircle,
  },
  {
    step: "04",
    title: "Work the Event & Get Paid",
    desc: "Show up, do your role, represent Evenza well. After the event, your payment is processed. Build your track record and access more events over time.",
    icon: Trophy,
  },
];

const ROLES = [
  { title: "Event Volunteer", desc: "General support — registration desks, ushering, crowd guidance, and guest assistance." },
  { title: "Registration Volunteer", desc: "Manage check-in, badge collection, and delegate queues at corporate events and conferences." },
  { title: "Hospitality Volunteer", desc: "Guest welcome, seating coordination, and guest care at weddings and private events." },
  { title: "Exhibition Volunteer", desc: "Booth support, visitor engagement, and data collection at trade fairs and expos." },
  { title: "Marathon / Outdoor Volunteer", desc: "Crowd management, route guidance, and participant support at marathons and outdoor events." },
  { title: "Production Support", desc: "Backstage and show-floor assistance for concerts, stage events, and award shows." },
];

const FAQS = [
  {
    q: "Is there a registration fee to join Evenza as a volunteer?",
    a: "No. Evenza charges absolutely nothing to register as a volunteer. If any company or individual claims to be affiliated with Evenza and asks for a fee — do not pay them. Report it to us at indiaevenza@gmail.com. We do not and will never charge volunteers.",
  },
  {
    q: "Do I need prior event experience to apply?",
    a: "No prior experience is required for your first event. We provide a briefing before every event so you know exactly what's expected. Your willingness to show up, communicate, and work as a team matters more to us than experience.",
  },
  {
    q: "Can I work as an Evenza volunteer while I'm still in college?",
    a: "Absolutely — and we encourage it. Most of our volunteers are college students or recent graduates. Events typically happen on weekends or during college holidays, and you can choose which events to apply for based on your schedule.",
  },
  {
    q: "How and when do I get paid?",
    a: "Payment is processed after the event is completed. Rates vary based on the event type, duration, and role. All payment terms are shared clearly before you confirm your participation — no surprises.",
  },
  {
    q: "Can I work as a freelance volunteer from any city?",
    a: "Yes. Evenza operates across India. If you're in a city where we have an event, you can apply. We currently have the highest volume of opportunities in Jaipur and Rajasthan, with growing activity across Delhi, Mumbai, and other metros.",
  },
  {
    q: "What happens after I join the WhatsApp community?",
    a: "You'll start receiving notifications about upcoming events in your city. For each event, we share the role, date, location, and pay. Reply if you're interested, and our team will reach out to shortlisted volunteers.",
  },
  {
    q: "Can volunteering with Evenza lead to a full-time or ongoing role?",
    a: "Yes — and it happens regularly. Several of our team members started as one-time volunteers and now work with us consistently as supervisors, event managers, or part of our core crew. Performance on events is how you build that path.",
  },
];

// ──────────────────── SUB-COMPONENTS ────────────────────

function FAQItem({ faq, defaultOpen = false }: { faq: { q: string; a: string }; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card">
      <h3 className="m-0">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="w-full min-h-[52px] flex items-center justify-between gap-4 p-5 text-left hover:bg-muted/40 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-expanded={open}
        >
          <span className="font-medium text-foreground leading-snug text-base">{faq.q}</span>
          <ChevronDown
            aria-hidden="true"
            className={`w-5 h-5 text-gold flex-shrink-0 transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </h3>
      <div className={`px-5 pb-5 pt-2 border-t border-border/60 ${open ? "block" : "hidden"}`}>
        <p className="text-muted-foreground leading-relaxed text-sm">{faq.a}</p>
      </div>
    </div>
  );
}

// ──────────────────── MAIN PAGE ────────────────────

export function Volunteers() {
  const url = `${SITE}/volunteers`;

  const graphJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        "url": url,
        "name": "Volunteer with Evenza | Paid Event Volunteering in India",
        "description":
          "Join Evenza as a paid event volunteer. Genuine opportunities for freshers, students, and freelancers with zero registration fees.",
        "isPartOf": { "@id": `${SITE}/#website` },
        "about": { "@id": `${SITE}/#organization` },
        "datePublished": "2024-03-01",
        "dateModified": "2026-11-29",
        "breadcrumb": { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE },
          { "@type": "ListItem", "position": 2, "name": "Volunteer with Evenza", "item": url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        "mainEntity": FAQS.map((f) => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a },
        })),
      },
    ],
  };

  return (
    <main id="main-content" className="pt-24 min-h-screen-dvh">
      <Helmet>
        <title>Volunteer with Evenza | Event Volunteering India | Evenza</title>
        <meta
          name="description"
          content="Join Evenza as a paid event volunteer in Jaipur & India. Zero registration fees, real pay per event & certificates for freshers and college students."
        />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <link rel="canonical" href={url} />
        <meta property="og:title" content="Volunteer with Evenza | Genuine Event Volunteering in India" />
        <meta
          property="og:description"
          content="Paid event volunteering for freshers, students, and freelancers. No registration fee. Join the Evenza Volunteers WhatsApp community and get real event opportunities."
        />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content="Volunteer with Evenza | Event Volunteering India" />
        <meta
          name="twitter:description"
          content="Genuine paid volunteering opportunities for freshers & students. Join the Evenza Volunteers WhatsApp community."
        />
        <script type="application/ld+json">{JSON.stringify(graphJsonLd)}</script>
      </Helmet>

      {/* Semantic Breadcrumb Navigation */}
      <nav aria-label="Breadcrumbs" className="breadcrumb-trail max-w-7xl mx-auto px-6 lg:px-12 pt-4 pb-2">
        <ol className="flex flex-wrap items-center text-xs text-muted-foreground list-none p-0 m-0">
          <li>
            <Link to="/" className="hover:text-gold underline-offset-4 hover:underline py-1 inline-block">
              Home
            </Link>
          </li>
          <li>
            <Link to="/volunteers" aria-current="page" className="text-gold font-semibold py-1 inline-block">
              Volunteer with Evenza
            </Link>
          </li>
        </ol>
      </nav>

      {/* HERO — Visible immediately in SSR, zero heavy animated blurs */}
      <section className="relative py-14 md:py-22 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 65% 50% at 50% 15%, hsl(var(--gold) / 0.08), transparent 70%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-card text-gold text-xs tracking-widest uppercase mb-6 font-medium">
              <Shield className="w-3.5 h-3.5" aria-hidden="true" /> 100% Genuine · No Fees Ever
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-7xl text-foreground mb-6 leading-tight">
              Volunteer With{" "}
              <span className="text-gold italic">Evenza</span>
            </h1>

            <p className="text-xl md:text-2xl text-foreground font-medium mb-4">
              Real Events. Real Pay. Real Experience.
            </p>

            <p className="answer-lead text-base md:text-lg text-muted-foreground leading-relaxed mb-4 max-w-3xl mx-auto">
              Are you a fresher, student, or freelancer looking for genuine event volunteering
              opportunities? Tired of agencies that ask you to pay a registration fee or
              ghost you after your application? You found the right place.
            </p>

            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-10 max-w-3xl mx-auto">
              Evenza (Shree Ji Company Pvt. Ltd.) is a registered event staffing company based in Jaipur that operates across India, providing paid event gigs, supervised shifts, and verified experience certificates.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/join-our-team" className="btn-primary justify-center text-base">
                Register Free Online <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={WHATSAPP_COMMUNITY}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-7 py-3 min-h-[48px] rounded-lg font-semibold text-white text-base bg-emerald-700 hover:bg-emerald-800 transition-colors shadow-md"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white flex-shrink-0" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Join Volunteers Community
              </a>
              <a href={`tel:${PHONE_TEL}`} className="btn-secondary justify-center text-base">
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call Us: {PHONE}
              </a>
            </div>

            <p className="mt-6 text-xs text-muted-foreground">
              Free to join · Zero registration fee · Shift pay in 48–72 hours · Real events
            </p>
          </div>
        </div>
      </section>

      {/* SCAM WARNING BANNER */}
      <section className="py-6">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="flex gap-4 items-start p-5 rounded-2xl border border-red-600/35 bg-red-50 dark:bg-red-950/30">
            <Shield className="w-6 h-6 text-red-700 dark:text-red-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-red-700 dark:text-red-400 mb-1">Important: Protect Yourself from Scams</p>
              <p className="text-sm text-foreground/85 leading-relaxed">
                Evenza <strong>never charges a registration fee</strong> to join as a volunteer. We do not ask for any deposit, advance payment, or &ldquo;training fee.&rdquo; If anyone asks for money claiming to represent Evenza, do not pay — verify directly via {PHONE}.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY VOLUNTEER WITH EVENZA ── */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-card text-gold text-xs tracking-widest uppercase mb-6 font-medium">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> Why Join Us
            </div>
            <h2 className="font-display text-3xl md:text-5xl mb-4">
              What You Get By{" "}
              <span className="text-gold">Volunteering With Evenza</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              This isn&apos;t about filling seats. It&apos;s about building real skills, real connections,
              and a real career path in one of India&apos;s most exciting industries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((b, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl border bg-gradient-to-br ${b.color} ${b.border} backdrop-blur-sm hover:-translate-y-1 transition-transform duration-200`}
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
                  <b.icon className="w-6 h-6 text-gold" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3 text-foreground">{b.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl mb-4">
              How It <span className="text-gold">Works</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Four simple steps from joining the community to working your first event.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step, idx) => (
              <div
                key={idx}
                className="relative text-center p-8 rounded-2xl bg-card border border-border hover:border-gold/30 transition-colors duration-300"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gold text-gold-foreground font-bold text-xs flex items-center justify-center">
                  {step.step}
                </div>
                <step.icon className="w-8 h-8 text-gold mx-auto mb-4 mt-2" aria-hidden="true" />
                <h3 className="font-display text-lg mb-3 text-foreground">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VOLUNTEER ROLES ── */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl mb-4">
              Roles You Can <span className="text-gold">Work</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Evenza deploys volunteers in a range of roles across different event types.
              No prior experience is needed for most roles — we brief you before every event.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ROLES.map((role, idx) => (
              <div
                key={idx}
                className="bg-card p-6 rounded-2xl border border-border flex gap-4 hover:border-gold/30 transition-colors duration-300"
              >
                <CheckCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{role.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{role.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHO SHOULD JOIN ── */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl mb-4">
              This Is For <span className="text-gold">You</span> If…
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              { icon: GraduationCap, text: "You're a student or fresher looking for your first break in the events industry" },
              { icon: Clock, text: "You want a part-time income that works around your college or existing schedule" },
              { icon: Briefcase, text: "You're a freelancer who wants consistent event work without being tied to one employer" },
              { icon: MapPin, text: "You're based in Jaipur, Rajasthan, or any major Indian city where events happen" },
              { icon: Shield, text: "You're tired of shady 'volunteering agencies' that charge fees or never respond" },
              { icon: Heart, text: "You have a genuine interest in events, hospitality, or the entertainment industry" },
              { icon: Users, text: "You want to build a professional network in the events industry from day one" },
              { icon: Star, text: "You want experience that actually looks good on your CV — not just a certificate" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border hover:border-gold/25 transition-colors"
              >
                <item.icon className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHATSAPP COMMUNITY CTA ── */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(21,128,61,0.08) 0%, transparent 70%)",
          }}
        />
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div>
            <div
              aria-hidden="true"
              className="w-20 h-20 rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-xl bg-emerald-700 text-white"
            >
              <svg viewBox="0 0 24 24" className="w-10 h-10 fill-white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </div>

            <h2 className="font-display text-3xl md:text-5xl mb-4">
              Join the <span className="text-gold">Evenza Volunteers</span> Community
            </h2>
            <p className="text-muted-foreground mb-4 leading-relaxed text-lg">
              This is our official WhatsApp community for volunteers across India. Join to get
              first-access notifications for upcoming events, connect with fellow volunteers,
              and stay updated on new opportunities.
            </p>
            <p className="text-muted-foreground mb-10 text-sm">
              Free to join. No spam. Event alerts only. You can leave any time.
            </p>

            <a
              href={WHATSAPP_COMMUNITY}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-10 py-4 min-h-[52px] rounded-2xl font-bold text-white text-lg bg-emerald-700 hover:bg-emerald-800 transition-colors shadow-xl mb-6"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white flex-shrink-0" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Open WhatsApp Community →
            </a>

            <p className="text-xs text-muted-foreground">
              Community link:{" "}
              <a
                href={WHATSAPP_COMMUNITY}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline transition-colors break-all"
              >
                {WHATSAPP_COMMUNITY}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 md:py-28 bg-muted/30" aria-label="Frequently Asked Questions">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl mb-4">
              Frequently Asked <span className="text-gold">Questions</span>
            </h2>
            <p className="text-muted-foreground">
              Everything freshers, students, and freelancers ask us about volunteering with Evenza.
            </p>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <FAQItem key={idx} faq={faq} defaultOpen={idx === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* PAN-INDIA VOLUNTEERING HUB LINKS (Eliminates all volunteering crawl islands) */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-2xl md:text-3xl text-center mb-4">
            Volunteering &amp; Student Gigs Across <span className="text-gold">India</span>
          </h2>
          <p className="text-center text-muted-foreground text-sm mb-8 max-w-2xl mx-auto">
            Explore city and state event crew communities, student internships, and paid hospitality openings near your campus.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {[
              { label: "Volunteering in Jaipur", path: "/volunteering-jaipur" },
              { label: "Event Volunteers Jaipur", path: "/event-volunteers-jaipur" },
              { label: "Event Internship Jaipur", path: "/event-internship-jaipur" },
              { label: "Part-Time Event Jobs Jaipur", path: "/part-time-event-jobs-jaipur" },
              { label: "Volunteering Rajasthan", path: "/volunteering-rajasthan" },
              { label: "Freelance Work Rajasthan", path: "/freelance-event-work-rajasthan" },
              { label: "Volunteering Delhi", path: "/volunteering-delhi" },
              { label: "Volunteering Mumbai", path: "/volunteering-mumbai" },
              { label: "Volunteering Bengaluru", path: "/volunteering-bengaluru" },
              { label: "Volunteering Hyderabad", path: "/volunteering-hyderabad" },
              { label: "Volunteering Chennai", path: "/volunteering-chennai" },
              { label: "Volunteering Kolkata", path: "/volunteering-kolkata" },
              { label: "Volunteering Pune", path: "/volunteering-pune" },
              { label: "Volunteering Ahmedabad", path: "/volunteering-ahmedabad" },
              { label: "Volunteering Chandigarh", path: "/volunteering-chandigarh" },
              { label: "Volunteering Lucknow", path: "/volunteering-lucknow" },
              { label: "Volunteering Goa", path: "/volunteering-goa" },
              { label: "Volunteering Maharashtra", path: "/volunteering-maharashtra" },
              { label: "Volunteering Karnataka", path: "/volunteering-karnataka" },
              { label: "Volunteering Tamil Nadu", path: "/volunteering-tamil-nadu" },
              { label: "Volunteering West Bengal", path: "/volunteering-west-bengal" },
              { label: "Volunteering Gujarat", path: "/volunteering-gujarat" },
              { label: "Volunteering Punjab", path: "/volunteering-punjab" },
              { label: "Volunteering Uttar Pradesh", path: "/volunteering-uttar-pradesh" },
              { label: "Volunteering India", path: "/volunteering-india" },
              { label: "Event Jobs for Students", path: "/event-jobs-students" },
              { label: "Part-Time Event Work", path: "/part-time-event-work" },
              { label: "Freelance Event Work India", path: "/freelance-event-work-india" },
              { label: "Join Our Team Form", path: "/join-our-team" },
              { label: "Event Manpower Jaipur", path: "/event-manpower-jaipur" },
              { label: "Event Manpower Rajasthan", path: "/event-manpower-rajasthan" },
            ].map((rp) => (
              <Link
                key={rp.path}
                to={rp.path}
                className="inline-flex items-center px-4 py-2.5 min-h-[44px] rounded-full border border-border bg-card hover:border-gold text-foreground hover:text-gold transition-colors text-xs sm:text-sm font-medium"
              >
                {rp.label} <ChevronRight className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-16 md:py-24 border-t border-border">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-card text-gold text-xs tracking-widest uppercase mb-6 font-medium">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> Ready to Start?
          </div>
          <h2 className="font-display text-3xl md:text-4xl mb-4">
            Your First <span className="text-gold">Event</span> Is Waiting
          </h2>
          <p className="text-muted-foreground mb-10 leading-relaxed">
            Join the community, watch for events near you, and show up. It&apos;s that simple.
            Evenza has been the starting point for hundreds of event professionals across
            India — and it can be yours too.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a
              href={WHATSAPP_COMMUNITY}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-3 min-h-[48px] rounded-xl font-semibold text-white text-base bg-emerald-700 hover:bg-emerald-800 transition-colors shadow-lg"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white flex-shrink-0" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Join Volunteers Community
            </a>
            <a href={`tel:${PHONE_TEL}`} className="btn-secondary justify-center">
              <Phone className="w-4 h-4" aria-hidden="true" /> Call {PHONE}
            </a>
          </div>
          <p className="text-muted-foreground text-xs">
            Or email us at{" "}
            <a href={`mailto:${EMAIL}`} className="text-gold hover:underline">
              {EMAIL}
            </a>
          </p>
          <div className="mt-10 pt-8 border-t border-border">
            <Link to="/" className="text-sm text-muted-foreground hover:text-gold transition-colors py-2 inline-block">
              ← Back to Evenza Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
