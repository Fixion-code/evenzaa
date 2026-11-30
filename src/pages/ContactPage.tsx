import { useState, type FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  CheckCircle2,
  Copy,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { siteConfig } from "@/lib/siteConfig";
import { SLA_TEXT } from "@/lib/constants";
import { Analytics } from "@/lib/analytics";
import { submitLead } from "@/lib/leads";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name or company").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s\-()]{8,20}$/, "Enter a valid phone or WhatsApp number")
    .max(20),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address")
    .max(255)
    .optional()
    .or(z.literal("")),
  city: z.string().trim().max(100).optional(),
  event_type: z.string().trim().max(100).optional(),
  event_date: z.string().optional(),
  headcount: z.string().optional(),
  roles: z.string().trim().max(500).optional(),
  message: z.string().trim().max(2000).optional(),
});

interface SubmittedConfirmation {
  refId: string;
  persisted: "supabase" | "local_fallback";
  waUrl: string;
  summaryText: string;
  name: string;
}

type WebMcpSubmitEvent = SubmitEvent & {
  agentInvoked?: boolean;
  respondWith?: (promise: Promise<string>) => void;
};

export function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submittedLead, setSubmittedLead] = useState<SubmittedConfirmation | null>(null);
  const url = `${siteConfig.SITE_URL}/contact`;

  const contactJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${url}#webpage`,
        "url": url,
        "name": "Contact Evenza — Hire Event Manpower in Jaipur",
        "description":
          "Contact Evenza Hospitality Services to hire trained event staff, volunteers, and hospitality teams in Jaipur and across India. Get a quote within 2 hours.",
        "isPartOf": { "@id": `${siteConfig.SITE_URL}/#website` },
        "about": { "@id": `${siteConfig.SITE_URL}/#organization` },
        "datePublished": "2024-01-15",
        "dateModified": "2026-11-29",
        "breadcrumb": { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": siteConfig.SITE_URL },
          { "@type": "ListItem", "position": 2, "name": "Contact", "item": url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How fast does Evenza reply to event manpower enquiries?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Our operations team replies with a custom staffing proposal and itemized quotation within 2 hours of receiving your event date, city, roles, and headcount.",
            },
          },
          {
            "@type": "Question",
            "name": "Can we book Evenza as a manpower vendor for 2027 events right now?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Yes. Advance crew reservations for 2027 destination weddings, JECC trade expos, and corporate summits across Jaipur and pan-India are open via phone, WhatsApp, and this form.",
            },
          },
          {
            "@type": "Question",
            "name": "What is the minimum lead time for Jaipur event crew bookings?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Standard Jaipur requirements up to 15 staff can be deployed in 24 to 48 hours. Large events needing 50+ staff or outstation travel should be booked 7 to 14 days in advance.",
            },
          },
        ],
      },
    ],
  };

  const validateSingleField = (field: keyof z.infer<typeof leadSchema>, value: string) => {
    const fieldShape = leadSchema.shape[field];
    if (!fieldShape) return;
    const res = fieldShape.safeParse(value);
    setFieldErrors((prev) => {
      const next = { ...prev };
      if (res.success) {
        delete next[field];
      } else {
        next[field] = res.error.issues[0]?.message ?? "Invalid value";
      }
      return next;
    });
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const nativeEvent = e.nativeEvent as WebMcpSubmitEvent;
    const fd = new FormData(form);
    const raw = Object.fromEntries(fd.entries()) as Record<string, string>;
    const parsed = leadSchema.safeParse(raw);

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      const firstInvalidName = Object.keys(nextErrors)[0];
      if (firstInvalidName) {
        const el = form.elements.namedItem(firstInvalidName) as HTMLElement | null;
        el?.focus();
      }
      toast.error(parsed.error.issues[0]?.message ?? "Please check the highlighted fields");
      if (nativeEvent.agentInvoked && typeof nativeEvent.respondWith === "function") {
        nativeEvent.respondWith(
          Promise.resolve(JSON.stringify({ ok: false, errors: nextErrors }))
        );
      }
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const d = parsed.data;
      const numericHeadcount =
        d.headcount && Number.isFinite(Number(d.headcount)) && Number(d.headcount) > 0
          ? Number(d.headcount)
          : null;

      const result = await submitLead({
        name: d.name,
        phone: d.phone,
        email: d.email || null,
        city: d.city || null,
        event_type: d.event_type || null,
        event_date: d.event_date || null,
        headcount: numericHeadcount,
        roles: d.roles || null,
        message: d.message || null,
      });

      const parts = [
        `Hi Evenza! I would like to request an event manpower quote (${result.refId}):`,
        `*Name:* ${d.name}`,
        `*Phone:* ${d.phone}`,
      ];
      if (d.email) parts.push(`*Email:* ${d.email}`);
      if (d.city) parts.push(`*City:* ${d.city}`);
      if (d.event_type) parts.push(`*Event Type:* ${d.event_type}`);
      if (d.event_date) parts.push(`*Event Date:* ${d.event_date}`);
      if (d.headcount) parts.push(`*Staff Count:* ${d.headcount}`);
      if (d.roles) parts.push(`*Roles Required:* ${d.roles}`);
      if (d.message) parts.push(`*Notes:* ${d.message}`);

      const summaryText = parts.join("\n");
      const waUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(summaryText)}`;

      Analytics.formSubmit("contact_page_form", {
        ref_id: result.refId,
        persisted: result.persisted,
        event_type: d.event_type || "unspecified",
        city: d.city || "unspecified",
        headcount: d.headcount || "unspecified",
      });

      setSubmittedLead({
        refId: result.refId,
        persisted: result.persisted,
        waUrl,
        summaryText,
        name: d.name,
      });

      toast.success(`Quote request recorded (${result.refId})`, {
        description: `Expect our callback ${SLA_TEXT}, or send directly on WhatsApp below.`,
      });

      form.reset();

      if (nativeEvent.agentInvoked && typeof nativeEvent.respondWith === "function") {
        nativeEvent.respondWith(
          Promise.resolve(
            JSON.stringify({
              ok: true,
              refId: result.refId,
              persisted: result.persisted,
              sla: SLA_TEXT,
              whatsappUrl: waUrl,
            })
          )
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!submittedLead) return;
    try {
      await navigator.clipboard.writeText(submittedLead.summaryText);
      toast.success("Enquiry summary copied");
    } catch {
      toast.info("Copy unavailable — use Send on WhatsApp");
    }
  };

  return (
    <main id="main-content" className="pt-24 min-h-screen-dvh bg-background">
      <Helmet>
        <title>Contact Evenza — Hire Event Staff in Jaipur | Quote in 2h</title>
        <meta
          name="description"
          content="Contact Evenza to hire trained event manpower, hospitality staff, and volunteers in Jaipur. Get a quote within 2 hours. Call +91-91617-10849 or WhatsApp us."
        />
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
        <meta name="date" content="2024-01-15" />
        <meta name="last-modified" content="2026-11-29" />
        <link rel="canonical" href={url} />
        <meta property="og:title" content="Contact Evenza | Event Manpower Agency Jaipur" />
        <meta
          property="og:description"
          content="Reach our Jaipur headquarters for event staffing consultations and proposals. Quick response within 2 hours."
        />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(contactJsonLd)}</script>
      </Helmet>

      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumbs"
        className="breadcrumb-trail max-w-6xl mx-auto px-6 pt-4 pb-2"
      >
        <ol className="flex items-center flex-wrap text-xs text-muted-foreground">
          <li>
            <Link to="/" className="hover:text-gold transition-colors">
              Home
            </Link>
          </li>
          <li className="text-foreground font-medium" aria-current="page">
            Contact Us
          </li>
        </ol>
      </nav>

      {/* Hero Section */}
      <section className="py-12 md:py-16 border-b border-border">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold mb-3 block">
              Direct Contact &amp; Consultations
            </span>
            <h1 className="font-display text-3xl sm:text-5xl md:text-6xl text-foreground mb-4 leading-tight">
              Contact <span className="block sm:inline text-gold italic">Evenza Hospitality</span>
            </h1>
            <p className="text-xs text-muted-foreground mb-4">
              <time dateTime="2026-11-29">Updated 29 November 2026</time> · 2026–2027 Bookings Open · Response in Under 2 Hours
            </p>
            <p className="text-sm sm:text-lg text-muted-foreground leading-relaxed">
              Planning a destination wedding, corporate summit, live concert, or exhibition? Share your staffing requirements below for a transparent, itemized quote and custom crew plan.
            </p>
          </div>
        </div>
      </section>

      {/* Grid: NAP cards & Form */}
      <section className="py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-12 gap-10">
          {/* Left Column: Official Contact Channels */}
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-2xl text-foreground mb-6">
              Get in Touch with Our Team
            </h2>

            {/* Address Card */}
            <div className="card p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-gold" aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">
                  Headquarters
                </div>
                <div className="text-foreground font-medium mt-1">
                  {siteConfig.address.streetAddress}, {siteConfig.address.addressLocality},{" "}
                  {siteConfig.address.addressRegion} {siteConfig.address.postalCode}, India
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {siteConfig.address.landmark}
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="card p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-gold" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">
                  Direct Calls
                </div>
                <div className="text-foreground font-medium mt-1 space-y-1">
                  <a
                    href={`tel:${siteConfig.phoneTel}`}
                    onClick={() => Analytics.clickCall("contact_page_stuti", siteConfig.phone)}
                    className="hover:text-gold min-h-[36px] flex items-center transition-colors"
                  >
                    {siteConfig.phone} (Stuti Shukla)
                  </a>
                  <a
                    href={`tel:${siteConfig.phoneSecondaryTel}`}
                    onClick={() =>
                      Analytics.clickCall("contact_page_ops", siteConfig.phoneSecondary)
                    }
                    className="hover:text-gold min-h-[36px] flex items-center transition-colors"
                  >
                    {siteConfig.phoneSecondary} (Operations)
                  </a>
                  <a
                    href={`tel:${siteConfig.phoneShlokTel}`}
                    onClick={() => Analytics.clickCall("contact_page_shlok", siteConfig.phoneShlok)}
                    className="hover:text-gold min-h-[36px] flex items-center transition-colors"
                  >
                    {siteConfig.phoneShlok} (Shlok Aggarwal)
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp Card */}
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => Analytics.clickWhatsApp("contact_page_card")}
              className="card p-5 flex items-start gap-4 hover:border-gold/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-emerald-600/15 flex items-center justify-center shrink-0">
                <MessageCircle
                  className="w-5 h-5 text-emerald-700 dark:text-emerald-400"
                  aria-hidden="true"
                />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">
                  WhatsApp Direct
                </div>
                <div className="text-foreground font-medium mt-1">{siteConfig.phone}</div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  Instant messaging &amp; proposal sharing
                </div>
              </div>
            </a>

            {/* Email Card */}
            <a
              href={`mailto:${siteConfig.email}`}
              onClick={() => Analytics.clickEmail("contact_page_card")}
              className="card p-5 flex items-start gap-4 hover:border-gold/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-gold" aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">
                  Official Email
                </div>
                <div className="text-foreground font-medium mt-1">{siteConfig.email}</div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  Send RFPs, event decks, and briefs
                </div>
              </div>
            </a>

            {/* Operational Hours */}
            <div className="card p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-gold" aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">
                  Working Hours
                </div>
                <div className="text-foreground font-medium mt-1">
                  Monday – Sunday: 09:00 AM – 09:00 PM IST
                </div>
                <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400 mt-0.5">
                  24/7 on-call support during live client events
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Quote Request Form OR Confirmation */}
          <div className="lg:col-span-7">
            <div className="card p-6 sm:p-8">
              {submittedLead ? (
                <div role="status" aria-live="polite" className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-600/15 flex items-center justify-center shrink-0">
                      <CheckCircle2
                        className="w-6 h-6 text-emerald-700 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-widest font-semibold text-gold">
                        Proposal Request Logged
                      </span>
                      <h2 className="font-display text-2xl sm:text-3xl text-foreground mt-1">
                        Thank you, {submittedLead.name}
                      </h2>
                      <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                        Ticket{" "}
                        <strong className="font-mono text-foreground">{submittedLead.refId}</strong>{" "}
                        is registered. Expect a tailored staffing quote{" "}
                        <strong className="text-foreground">{SLA_TEXT}</strong>.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg bg-background/70 border border-border p-4 text-xs text-muted-foreground whitespace-pre-wrap leading-relaxed">
                    {submittedLead.summaryText}
                  </div>

                  <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                    <a
                      href={submittedLead.waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => Analytics.clickWhatsApp("contact_page_confirmation")}
                      className="btn-primary justify-center"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" /> Open on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="btn-secondary justify-center"
                    >
                      <Copy className="w-4 h-4" aria-hidden="true" /> Copy Details
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedLead(null)}
                      className="px-5 py-3 min-h-[48px] rounded-md border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors"
                    >
                      New Request
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-2xl text-foreground mb-2">
                    Request an Event Staffing Quote
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-6">
                    Fill in the details below. Our operations team reviews all submissions and replies {SLA_TEXT}.
                  </p>

                  <form
                    id="contact-page-form"
                    onSubmit={onSubmit}
                    noValidate
                    className="space-y-4"
                    toolname="bookEventManpower"
                    tooldescription="Submit an inquiry to book event manpower or hospitality teams in Jaipur and India"
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="contact-name" className="text-foreground text-xs font-medium">
                          Your Name *
                        </Label>
                        <Input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="e.g. Rahul Sharma"
                          onBlur={(e) => validateSingleField("name", e.target.value)}
                          aria-invalid={Boolean(fieldErrors.name)}
                          aria-describedby={fieldErrors.name ? "contact-page-name-error" : undefined}
                          className="mt-1.5 h-12 bg-card border-border"
                          toolparamdescription="Full name of client or event manager"
                        />
                        {fieldErrors.name && (
                          <p id="contact-page-name-error" className="mt-1 text-xs text-destructive">
                            {fieldErrors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="contact-phone" className="text-foreground text-xs font-medium">
                          Phone Number *
                        </Label>
                        <Input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          placeholder="e.g. +91 98765 43210"
                          onBlur={(e) => validateSingleField("phone", e.target.value)}
                          aria-invalid={Boolean(fieldErrors.phone)}
                          aria-describedby={
                            fieldErrors.phone ? "contact-page-phone-error" : undefined
                          }
                          className="mt-1.5 h-12 bg-card border-border"
                          toolparamdescription="Phone number with country code"
                        />
                        {fieldErrors.phone && (
                          <p id="contact-page-phone-error" className="mt-1 text-xs text-destructive">
                            {fieldErrors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="contact-email" className="text-foreground text-xs font-medium">
                          Email Address
                        </Label>
                        <Input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="name@company.com"
                          onBlur={(e) => {
                            if (e.target.value.trim()) validateSingleField("email", e.target.value);
                            else
                              setFieldErrors((p) => {
                                const n = { ...p };
                                delete n.email;
                                return n;
                              });
                          }}
                          aria-invalid={Boolean(fieldErrors.email)}
                          aria-describedby={
                            fieldErrors.email ? "contact-page-email-error" : undefined
                          }
                          className="mt-1.5 h-12 bg-card border-border"
                          toolparamdescription="Client email address for proposals"
                        />
                        {fieldErrors.email && (
                          <p id="contact-page-email-error" className="mt-1 text-xs text-destructive">
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="contact-city" className="text-foreground text-xs font-medium">
                          Event City
                        </Label>
                        <Input
                          id="contact-city"
                          name="city"
                          type="text"
                          autoComplete="address-level2"
                          placeholder="e.g. Jaipur, Udaipur, Delhi"
                          className="mt-1.5 h-12 bg-card border-border"
                          toolparamdescription="City where event is hosted"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-4">
                      <div>
                        <Label
                          htmlFor="contact-event-type"
                          className="text-foreground text-xs font-medium"
                        >
                          Event Type
                        </Label>
                        <Input
                          id="contact-event-type"
                          name="event_type"
                          type="text"
                          placeholder="Wedding / Expo / Concert"
                          className="mt-1.5 h-12 bg-card border-border"
                          toolparamdescription="Event category"
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact-date" className="text-foreground text-xs font-medium">
                          Event Date
                        </Label>
                        <Input
                          id="contact-date"
                          name="event_date"
                          type="date"
                          className="mt-1.5 h-12 bg-card border-border"
                          toolparamdescription="Date of event"
                        />
                      </div>
                      <div>
                        <Label
                          htmlFor="contact-headcount"
                          className="text-foreground text-xs font-medium"
                        >
                          Staff Count Needed
                        </Label>
                        <Input
                          id="contact-headcount"
                          name="headcount"
                          type="number"
                          min="1"
                          placeholder="e.g. 25"
                          className="mt-1.5 h-12 bg-card border-border"
                          toolparamdescription="Estimated number of staff"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="contact-roles" className="text-foreground text-xs font-medium">
                        Roles Needed
                      </Label>
                      <Input
                        id="contact-roles"
                        name="roles"
                        type="text"
                        placeholder="e.g. Shadow staff, luggage porters, registration desk, ushers"
                        className="mt-1.5 h-12 bg-card border-border"
                        toolparamdescription="Specific manpower roles"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="contact-message"
                        className="text-foreground text-xs font-medium"
                      >
                        Event Overview &amp; Special Requirements
                      </Label>
                      <Textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        placeholder="Tell us about the venue, timings, uniform preferences, or specific client requests..."
                        className="mt-1.5 bg-card border-border"
                        toolparamdescription="Additional details or instructions"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={submitting}
                      className="btn-primary w-full py-5 min-h-[52px] text-sm uppercase tracking-wider font-semibold"
                    >
                      {submitting ? "Logging Request..." : "Request Staffing Proposal"}
                    </Button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Booking FAQ Section */}
      <section className="py-12 border-t border-border">
        <div className="max-w-3xl mx-auto px-6">
          <div className="card p-6 mb-8 border-gold/25 bg-card/80">
            <h2 className="font-display text-2xl text-foreground mb-2">
              What should you include when requesting an event manpower quote?
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Sharing your event dates, venue city, estimated guest count, required uniform code, and specific roles (protocol hostesses, wedding shadow coordinators, registration desks, or backstage production runners) lets Evenza Hospitality Services issue a line-item quotation {SLA_TEXT}. Standard Jaipur shift rates run transparently from ₹800 to ₹4,500 per day with 100% GST invoicing from Shree Ji Company Pvt. Ltd., complimentary dedicated supervisors included for 8 or more crew, and flexible rescheduling with 48-hour advance notice across 2026–2027 bookings.
            </p>
          </div>

          <h2 id="contact-faqs" className="font-display text-2xl text-foreground text-center mb-6">
            Booking &amp; Proposal FAQs
          </h2>
          <div className="space-y-4">
            <div className="card p-5">
              <h3 className="font-semibold text-foreground text-sm mb-1.5">
                How fast does Evenza reply to event manpower enquiries?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Our operations team replies with a custom staffing proposal and itemized quotation within 2 hours of receiving your event date, city, roles, and headcount.
              </p>
            </div>
            <div className="card p-5">
              <h3 className="font-semibold text-foreground text-sm mb-1.5">
                Can we book Evenza as a manpower vendor for 2027 events right now?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Yes. Advance crew reservations for 2027 destination weddings, JECC trade expos, and corporate summits across Jaipur and pan-India are open via phone, WhatsApp, and this form.
              </p>
            </div>
            <div className="card p-5">
              <h3 className="font-semibold text-foreground text-sm mb-1.5">
                What is the minimum lead time for Jaipur event crew bookings?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Standard Jaipur requirements up to 15 staff can be deployed in 24 to 48 hours. Large events needing 50+ staff or outstation travel should be booked 7 to 14 days in advance.
              </p>
            </div>
            <div className="card p-5">
              <h3 className="font-semibold text-foreground text-sm mb-1.5">
                Do you provide GST invoicing and dedicated site supervision?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Yes. All corporate, exhibition, and wedding contracts are billed under Shree Ji Company Pvt. Ltd. with GST invoices, attendance sheets, and an included on-ground supervisor on bookings of 8 or more staff.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy-first Google Map Facade */}
      <section className="py-12 border-t border-border bg-card/40">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-8">
            <h2 className="font-display text-2xl text-foreground">Find Us in Jaipur</h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Choti Chaupad, Pink City, Jaipur, Rajasthan 302002
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border border-border h-80 sm:h-96 bg-card">
            {mapLoaded ? (
              <iframe
                title="Evenza Hospitality Services Location - Choti Chaupad Jaipur"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.424409395276!2d75.82035937583626!3d26.92176495904803!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db149021e1dd7%3A0xc47b93a9e6ebbe44!2sChhoti%20Chaupar%2C%20Jaipur%2C%20Rajasthan%20302002!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-background to-card">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-gold" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl text-foreground">
                  Evenza Hospitality Headquarters
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-md mt-2 mb-6">
                  Choti Chaupad, Pink City, Jaipur, Rajasthan 302002 · Coordinates 26.92176° N,
                  75.82036° E
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setMapLoaded(true)}
                    className="btn-primary justify-center"
                  >
                    Load Interactive Map
                  </button>
                  <a
                    href="https://maps.google.com/?q=Chhoti+Chaupar,+Jaipur,+Rajasthan+302002"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary justify-center"
                  >
                    Open in Google Maps <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
