import { Helmet } from "react-helmet-async";
import { useLocation, Link } from "react-router-dom";
import { useState, useId } from "react";
import {
  Sparkles,
  CheckCircle,
  ArrowRight,
  MessageCircle,
  Phone,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Users,
  Zap,
  ShieldCheck,
  Award,
  IndianRupee,
} from "lucide-react";
import { WHATSAPP, PHONE_TEL, PHONE, EMAIL, SLA_TEXT } from "@/lib/constants";
import { SITE_CONFIG } from "@/lib/siteConfig";
import type { FAQ, RelatedPage, PricingRate } from "@/lib/seo-pages";
import { Analytics } from "@/lib/analytics";

interface ServicePageProps {
  path?: string;
  seoTitle: string;
  metaDescription: string;
  keyword: string;
  subtitle: string;
  description: string;
  answerBlock?: string;
  pricingRates?: PricingRate[];
  features: string[];
  faqs?: FAQ[];
  relatedPages?: RelatedPage[];
  type?: "client" | "volunteer";
}

const SITE = SITE_CONFIG.url;

const CLIENT_HOW_IT_WORKS = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Share Your Requirements",
    desc: `Tell us your event date, venue city, headcount, and required roles. Our Jaipur operations desk sends a detailed staffing proposal ${SLA_TEXT}.`,
  },
  {
    icon: Users,
    step: "02",
    title: "We Select & Brief Your Crew",
    desc: "We shortlist Aadhaar-verified, bilingual personnel, assign uniform guidelines, and brief every coordinator on your brand and event run-of-show.",
  },
  {
    icon: Zap,
    step: "03",
    title: "We Deploy & Supervise",
    desc: "Your groomed crew arrives early on-site with a dedicated Evenza ground supervisor managing attendance, grooming, and station transitions.",
  },
];

const VOLUNTEER_HOW_IT_WORKS = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Register Free Online",
    desc: "Submit your basic profile in under 2 minutes with zero registration fees, zero uniform deposits, and instant confirmation on our Talent Desk.",
  },
  {
    icon: Users,
    step: "02",
    title: "Join Verified Shift Calls",
    desc: "Receive event listings with exact reporting time, dress code, role expectations, and clear shift payouts before accepting an assignment.",
  },
  {
    icon: Award,
    step: "03",
    title: "Work Supervised & Get Paid",
    desc: "Complete your briefing, work alongside trained Evenza supervisors, earn verified work certificates, and receive shift payouts within 48–72 hours.",
  },
];

const KNOWN_CITIES = [
  "Jaipur",
  "Udaipur",
  "Jodhpur",
  "Ajmer",
  "Kota",
  "Delhi",
  "Gurgaon",
  "Gurugram",
  "Noida",
  "Mumbai",
  "Bengaluru",
  "Hyderabad",
  "Chennai",
  "Kolkata",
  "Pune",
  "Ahmedabad",
  "Chandigarh",
  "Lucknow",
  "Goa",
  "Indore",
  "Surat",
];

function extractAreaServedCities(text: string): { "@type": "City"; name: string }[] {
  const matched = KNOWN_CITIES.filter((c) =>
    new RegExp(`\\b${c}\\b`, "i").test(text)
  );
  const unique = Array.from(
    new Set(matched.map((c) => (c === "Gurgaon" ? "Gurugram" : c)))
  );
  if (unique.length > 0) {
    return unique.map((name) => ({ "@type": "City", name }));
  }
  return [
    { "@type": "City", name: "Jaipur" },
    { "@type": "City", name: "Udaipur" },
    { "@type": "City", name: "Jodhpur" },
    { "@type": "City", name: "Delhi" },
    { "@type": "City", name: "Mumbai" },
  ];
}

function FAQItem({ faq, defaultOpen = false }: { faq: FAQ; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const buttonId = useId();

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card">
      <h3 className="m-0">
        <button
          id={buttonId}
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="w-full min-h-[52px] flex items-center justify-between gap-4 p-5 text-left hover:bg-muted/40 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
        className={`px-5 pb-5 pt-2 border-t border-border/60 ${
          open ? "block" : "hidden"
        }`}
      >
        <p className="text-muted-foreground leading-relaxed text-sm">{faq.a}</p>
      </div>
    </div>
  );
}

export function ServicePageTemplate({
  seoTitle,
  metaDescription,
  keyword,
  subtitle,
  description,
  answerBlock,
  pricingRates,
  features,
  faqs = [],
  relatedPages = [],
  type,
}: ServicePageProps) {
  const { pathname } = useLocation();
  const url = `${SITE}${pathname}`;
  const isVolunteer = type === "volunteer";
  const steps = isVolunteer ? VOLUNTEER_HOW_IT_WORKS : CLIENT_HOW_IT_WORKS;
  const areaCities = extractAreaServedCities(`${keyword} ${seoTitle} ${description}`);
  const isPricingPage = pathname === "/event-staff-pricing-jaipur";

  const graphJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: seoTitle,
        description: metaDescription,
        isPartOf: { "@id": `${SITE_CONFIG.url}/#website` },
        about: { "@id": `${SITE_CONFIG.url}/#organization` },
        datePublished: "2024-06-01",
        dateModified: "2026-11-30",
        breadcrumb: { "@id": `${url}#breadcrumb` },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".answer-lead"],
        },
      },
      ...(!isVolunteer
        ? [
            {
              "@type": "Service",
              "@id": `${url}#service`,
              name: keyword,
              description: metaDescription,
              serviceType: keyword,
              areaServed: areaCities,
              provider: { "@id": `${SITE_CONFIG.url}/#organization` },
              url,
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_CONFIG.url}/` },
          { "@type": "ListItem", position: 2, name: keyword, item: url },
        ],
      },
      ...(faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.a,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <main id="main-content" className="pt-24 min-h-screen-dvh">
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
        <meta name="date" content="2024-06-01" />
        <meta name="last-modified" content="2026-11-30" />
        <link rel="canonical" href={url} />
        {isPricingPage && (
          <link rel="alternate" type="text/markdown" href={`${SITE}/pricing.md`} />
        )}
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:site_name" content="Evenza" />
        <meta property="og:image" content={`${SITE}/og-image.jpg`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={`${keyword} — Evenza Event Staffing India`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@evenzaevent" />
        <meta name="twitter:title" content={seoTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={`${SITE}/og-image.jpg`} />
        <script type="application/ld+json">{JSON.stringify(graphJsonLd)}</script>
      </Helmet>

      {/* Semantic Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumbs"
        className="breadcrumb-trail max-w-7xl mx-auto px-6 lg:px-12 pt-4 pb-2"
      >
        <ol className="flex flex-wrap items-center text-xs text-muted-foreground list-none p-0 m-0">
          <li>
            <Link to="/" className="hover:text-gold underline-offset-4 hover:underline py-1 inline-block">
              Home
            </Link>
          </li>
          <li>
            <Link
              to={pathname}
              aria-current="page"
              className="text-gold font-semibold truncate max-w-[240px] py-1 inline-block"
            >
              {keyword}
            </Link>
          </li>
        </ol>
      </nav>

      {/* Hero Section — Immediately Visible in SSR (No opacity:0 Block) */}
      <section className="relative py-14 md:py-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 65% 50% at 50% 15%, hsl(var(--gold) / 0.08), transparent 70%)",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-card text-gold text-xs tracking-widest uppercase mb-6 font-medium">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              {isVolunteer ? "Paid Student & Crew Opportunities" : "Professional Event Staffing"}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-foreground mb-5 capitalize leading-tight">
              {keyword}
            </h1>
            <p className="text-xl text-foreground font-medium mb-4">{subtitle}</p>
            <p className="text-xs text-muted-foreground mb-5">
              <time dateTime="2026-11-30">Updated 30 November 2026</time> · Evenza Hospitality Services (Shree Ji Company Pvt. Ltd.)
            </p>
            <p className="answer-lead text-base md:text-lg text-muted-foreground leading-relaxed mb-8 max-w-3xl mx-auto">
              {description}
            </p>

            {/* Primary CTA Row */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              {isVolunteer ? (
                <>
                  <Link
                    to="/join-our-team"
                    className="btn-primary justify-center"
                    onClick={() => Analytics.viewServicePage(keyword, areaCities[0]?.name)}
                  >
                    Register for Paid Crew Desk <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi Evenza! I want to apply for ${keyword} roles.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary justify-center"
                    onClick={() => Analytics.clickWhatsApp(`service_hero_${pathname}`)}
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" /> Chat with Talent Desk
                  </a>
                </>
              ) : (
                <>
                  <Link
                    to="/contact"
                    className="btn-primary justify-center"
                    onClick={() => Analytics.viewServicePage(keyword, areaCities[0]?.name)}
                  >
                    Get a Quote Within 2 Hours <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi Evenza! I want a manpower quote for ${keyword}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary justify-center"
                    onClick={() => Analytics.clickWhatsApp(`service_hero_${pathname}`)}
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" /> Chat on WhatsApp
                  </a>
                </>
              )}
            </div>

            {/* Trust / SLA Strip */}
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground pt-2">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                {isVolunteer ? "Zero Registration Fee" : "100% GST-Compliant Billing"}
              </span>
              <span>•</span>
              <span>{isVolunteer ? "Shift Payouts in 48–72 Hours" : "Dedicated Supervisor on 8+ Crew"}</span>
              <span>•</span>
              <span>{isVolunteer ? "Verified Work Certificates" : "500+ Events · 1,000+ Trained Crew"}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Self-Contained GEO Overview & Local Context Block */}
      {answerBlock && (
        <section className="py-10 bg-section-bg border-y border-border/60" aria-labelledby="overview-heading">
          <div className="max-w-4xl mx-auto px-6">
            <h2 id="overview-heading" className="font-display text-2xl text-foreground mb-3">
              {isVolunteer ? `What makes ${keyword} with Evenza different?` : `What does ${keyword} from Evenza include?`}
            </h2>
            <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
              {answerBlock}
            </p>
          </div>
        </section>
      )}

      {/* Structured Jaipur Pricing Rate Card (when pricingRates present) */}
      {pricingRates && pricingRates.length > 0 && (
        <section className="py-14 bg-background border-b border-border/60" aria-labelledby="pricing-table-heading">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-gold font-semibold mb-2">
                <IndianRupee className="w-3.5 h-3.5" aria-hidden="true" /> Transparent 2026–2027 Jaipur Rate Card
              </div>
              <h2 id="pricing-table-heading" className="font-display text-3xl text-foreground">
                Event Staff Daily Shift Rates in Jaipur
              </h2>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">
                  Evenza Jaipur 2026–2027 daily event manpower rate card per 8 to 10 hour shift excluding 18% GST
                </caption>
                <thead className="bg-muted border-b border-border">
                  <tr>
                    <th scope="col" className="p-4 font-display text-foreground">Staff Role</th>
                    <th scope="col" className="p-4 font-display text-foreground">Experience Level</th>
                    <th scope="col" className="p-4 font-display text-gold">Shift Rate (8–10 hrs)</th>
                    <th scope="col" className="p-4 font-display text-foreground">Best Suited For</th>
                  </tr>
                </thead>
                <tbody>
                  {pricingRates.map((row) => (
                    <tr key={row.role} className="border-b border-border/60 last:border-0 hover:bg-muted/30">
                      <td className="p-4 font-semibold text-foreground">{row.role}</td>
                      <td className="p-4 text-muted-foreground">{row.experience}</td>
                      <td className="p-4 font-bold text-gold whitespace-nowrap">{row.shiftRate}</td>
                      <td className="p-4 text-muted-foreground">{row.idealFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted-foreground mt-4 text-center">
              All multi-day bookings (10+ staff) receive a dedicated supervisor at no extra charge. GST (18%) invoiced via Shree Ji Company Pvt. Ltd.; free rescheduling or cancellation on 48+ hour notice.
            </p>
          </div>
        </section>
      )}

      {/* Features / Why Choose */}
      <section className="py-14 md:py-18 bg-muted/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h2 id="why-choose" className="font-display text-3xl md:text-4xl text-center mb-4">
            {isVolunteer ? "Why Join Evenza for " : "Why Choose Our "}
            <span className="text-gold">{keyword}</span>?
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            {isVolunteer
              ? "Safe, structured event shifts with clear pay, zero entry fees, and hands-on event operations mentorship."
              : "Every Evenza deployment is backed by verification, uniformed grooming checks, and direct supervisor accountability."}
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="bg-card p-6 rounded-2xl border border-border flex gap-4 hover:border-gold/40 transition-colors duration-200"
              >
                <CheckCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-foreground/90 leading-relaxed">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-14 md:py-18">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h2 id="how-it-works" className="font-display text-3xl md:text-4xl text-center mb-4">
            How It <span className="text-gold">Works</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
            {isVolunteer
              ? "From free registration to confirmed event shifts and timely bank payouts."
              : "Simple, transparent, and accountable — from your enquiry to final event sign-off."}
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="relative text-center p-8 rounded-2xl bg-card border border-border hover:border-gold/40 transition-colors duration-200"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gold text-gold-foreground font-bold text-xs flex items-center justify-center">
                  {step.step}
                </div>
                <step.icon className="w-8 h-8 text-gold mx-auto mb-4 mt-2" aria-hidden="true" />
                <h3 className="font-display text-xl text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section — Accessible native DOM visibility & semantic h3 > button */}
      {faqs.length > 0 && (
        <section className="py-14 md:py-18 bg-muted/40" aria-label="Frequently Asked Questions">
          <div className="max-w-3xl mx-auto px-6 lg:px-12">
            <h2 id="faqs" className="font-display text-3xl md:text-4xl text-center mb-4">
              Frequently Asked <span className="text-gold">Questions</span>
            </h2>
            <p className="text-center text-muted-foreground mb-10">
              {isVolunteer
                ? `Clear answers about payouts, certificates, and eligibility for ${keyword}.`
                : `Everything you need to know about booking ${keyword} with Evenza.`}
            </p>
            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <FAQItem key={idx} faq={faq} defaultOpen={idx === 0} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Pages */}
      {relatedPages.length > 0 && (
        <section className="py-12 md:py-14">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <h2 id="related-services" className="font-display text-2xl md:text-3xl text-center mb-8">
              Explore Related <span className="text-gold">{isVolunteer ? "Opportunities" : "Services"}</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {relatedPages.map((rp) => (
                <Link
                  key={rp.path}
                  to={rp.path}
                  className="inline-flex items-center px-5 py-3 min-h-[48px] rounded-full border border-border bg-card hover:border-gold text-foreground hover:text-gold transition-colors text-sm font-medium"
                >
                  {rp.label} <ChevronRight className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom Conversion / Application Section */}
      <section id="contact" className="py-14 md:py-20 border-t border-border">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-card text-gold text-xs tracking-widest uppercase mb-5 font-medium">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            {isVolunteer ? "Ready to Apply?" : "Ready to Book?"}
          </div>
          <h2 id="get-started" className="font-display text-3xl md:text-4xl mb-4">
            {isVolunteer ? "Apply for " : "Book "}
            <span className="text-gold">{keyword}</span>
          </h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            {isVolunteer
              ? "Register free with Evenza Crew to get verified shift calls, campus event internships, and paid hospitality assignments across India."
              : `Contact Evenza now to receive an itemized crew quote ${SLA_TEXT}. Transparent rates, verified staff, and GST invoicing.`}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            {isVolunteer ? (
              <>
                <Link to="/join-our-team" className="btn-primary justify-center">
                  Register Free Now <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi Evenza Talent Desk! I'd like to join for ${keyword}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary justify-center"
                  onClick={() => Analytics.clickWhatsApp(`service_footer_${pathname}`)}
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp Talent Desk
                </a>
              </>
            ) : (
              <>
                <Link to="/contact" className="btn-primary justify-center">
                  Request Quote Form <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi Evenza! Please share availability and pricing for ${keyword}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary justify-center"
                  onClick={() => Analytics.clickWhatsApp(`service_footer_${pathname}`)}
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp Quote Desk
                </a>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="btn-secondary justify-center"
                  onClick={() => Analytics.clickCall(`service_footer_${pathname}`, PHONE)}
                >
                  <Phone className="w-4 h-4" aria-hidden="true" /> Call {PHONE}
                </a>
              </>
            )}
          </div>
          {!isVolunteer && (
            <p className="text-muted-foreground text-xs">
              Or email us at{" "}
              <a
                href={`mailto:${EMAIL}`}
                className="text-gold underline-offset-4 hover:underline font-medium"
                onClick={() => Analytics.clickEmail(`service_footer_${pathname}`)}
              >
                {EMAIL}
              </a>
            </p>
          )}
          <div className="mt-8 pt-6 border-t border-border">
            <Link to="/" className="text-sm text-muted-foreground hover:text-gold transition-colors inline-block py-2">
              ← Back to Evenza Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
