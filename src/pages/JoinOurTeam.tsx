import { useState, type FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Shield,
  Award,
  Calendar,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  Send,
  Copy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { z } from "zod";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { submitLead } from "@/lib/leads";
import { Analytics } from "@/lib/analytics";

const talentSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(100),
  whatsapp: z
    .string()
    .trim()
    .regex(/^\+?[\d\s\-()]{10,20}$/, "Enter a valid 10-digit WhatsApp number")
    .max(20),
  email: z.string().trim().email("Enter a valid email address").optional().or(z.literal("")),
  city: z.string().trim().min(2, "Current city is required").max(60),
  age: z
    .string()
    .trim()
    .refine(
      (v) => {
        const n = Number(v);
        return Number.isInteger(n) && n >= 18 && n <= 45;
      },
      { message: "Age must be between 18 and 45" }
    ),
  role: z.string().min(1, "Please select preferred role"),
  experience: z.string().min(1, "Please select experience level"),
  availability: z.string().min(1, "Please select availability"),
  notes: z.string().trim().max(1000).optional(),
});

interface SubmittedApplication {
  refId: string;
  persisted: "supabase" | "local_fallback";
  waUrl: string;
  summaryText: string;
  fullName: string;
}

type WebMcpSubmitEvent = SubmitEvent & {
  agentInvoked?: boolean;
  respondWith?: (promise: Promise<string>) => void;
};

export function JoinOurTeam() {
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submittedApp, setSubmittedApp] = useState<SubmittedApplication | null>(null);
  const url = `${SITE_CONFIG.url}/join-our-team`;

  const validateSingleField = (field: keyof z.infer<typeof talentSchema>, value: string) => {
    const fieldShape = talentSchema.shape[field];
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
    const parsed = talentSchema.safeParse(raw);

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
      const structuredNotes = [
        `Age: ${d.age}`,
        `Experience: ${d.experience}`,
        `Availability: ${d.availability}`,
        d.notes ? `Bio: ${d.notes}` : null,
      ]
        .filter(Boolean)
        .join(" | ");

      const result = await submitLead({
        name: d.fullName,
        phone: d.whatsapp,
        email: d.email || null,
        city: d.city,
        event_type: "Crew Application",
        roles: d.role,
        message: structuredNotes,
      });

      const lines = [
        `*New Talent Registration (${result.refId}) — Evenza Crew*`,
        `*Name:* ${d.fullName}`,
        `*WhatsApp:* ${d.whatsapp}`,
        d.email ? `*Email:* ${d.email}` : null,
        `*City:* ${d.city}`,
        `*Age:* ${d.age}`,
        `*Role Preference:* ${d.role}`,
        `*Experience:* ${d.experience}`,
        `*Availability:* ${d.availability}`,
        d.notes ? `*Notes:* ${d.notes}` : null,
      ].filter(Boolean);

      const summaryText = lines.join("\n");
      const waUrl = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(summaryText)}`;

      Analytics.formSubmit("join_our_team_form", {
        ref_id: result.refId,
        persisted: result.persisted,
        city: d.city,
        role: d.role,
      });

      setSubmittedApp({
        refId: result.refId,
        persisted: result.persisted,
        waUrl,
        summaryText,
        fullName: d.fullName,
      });

      toast.success(`Registration submitted (${result.refId})`, {
        description: "Open WhatsApp Talent Desk below to receive broadcast alerts.",
      });

      form.reset();

      if (nativeEvent.agentInvoked && typeof nativeEvent.respondWith === "function") {
        nativeEvent.respondWith(
          Promise.resolve(
            JSON.stringify({
              ok: true,
              refId: result.refId,
              persisted: result.persisted,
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
    if (!submittedApp) return;
    try {
      await navigator.clipboard.writeText(submittedApp.summaryText);
      toast.success("Application details copied");
    } catch {
      toast.info("Copy unavailable — use Open WhatsApp Talent Desk");
    }
  };

  const faqs = [
    {
      q: "Does Evenza charge any registration or training fee?",
      a: "No! Evenza never asks for any money, registration fees, or uniform deposits. Working or volunteering with Evenza is 100% free.",
    },
    {
      q: "How do I get notified about upcoming event opportunities?",
      a: "Once you register, our talent desk connects with you on WhatsApp and adds you to the verified Evenza Crew broadcast channel where event calls are posted with dates, roles, and payouts.",
    },
    {
      q: "Can college students apply for weekend events?",
      a: "Yes! The majority of our volunteer and hospitality assignments happen on weekends and evenings, making it ideal for college students balancing coursework.",
    },
    {
      q: "Do you provide safety and transport for outstation events?",
      a: "Yes. For destination weddings or events outside your home city, Evenza provides supervised group travel, secure hotel accommodation, and meals for all crew members.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        "url": url,
        "name": "Join Our Team | Work with Evenza Event Crew & Volunteers",
        "description":
          "Register to work with Evenza as event manpower, hospitality staff, backstage crew, or volunteer in Jaipur and Rajasthan.",
        "isPartOf": { "@id": `${SITE_CONFIG.url}/#website` },
        "about": { "@id": `${SITE_CONFIG.url}/#organization` },
        "breadcrumb": { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_CONFIG.url}/` },
          { "@type": "ListItem", "position": 2, "name": "Join Our Team", "item": url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        "mainEntity": faqs.map((f) => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.a,
          },
        })),
      },
    ],
  };

  return (
    <main id="main-content" className="pt-24 min-h-screen-dvh">
      <Helmet>
        <title>Join Our Team | Event Crew &amp; Volunteer Registration | Evenza</title>
        <meta
          name="description"
          content="Register free for paid event jobs, hospitality hostess roles, backstage crew & volunteering in Jaipur and Rajasthan with certificates."
        />
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
        <link rel="canonical" href={url} />
        <meta property="og:title" content="Join Our Team | Evenza Event Crew Registration" />
        <meta
          property="og:description"
          content="Join Evenza's verified event crew network in Jaipur and Rajasthan. Zero registration fees, prompt pay, and verified work certificates."
        />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:image" content={`${SITE_CONFIG.url}/og-image.jpg`} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumbs"
        className="breadcrumb-trail max-w-7xl mx-auto px-6 lg:px-12 pt-4 pb-2"
      >
        <ol className="flex items-center flex-wrap text-xs text-muted-foreground">
          <li>
            <Link to="/" className="hover:text-gold transition-colors">
              Home
            </Link>
          </li>
          <li className="text-foreground font-medium" aria-current="page">
            Join Our Team
          </li>
        </ol>
      </nav>

      {/* Header */}
      <section className="py-12 md:py-16 text-center max-w-4xl mx-auto px-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border gold-border text-gold text-xs tracking-widest uppercase mb-6 font-medium">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> Talent &amp; Crew Registration
        </div>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mb-6 leading-tight">
          Join Evenza Event Crew &amp; Volunteer Network in Jaipur &amp; Rajasthan
        </h1>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
          Work on royal destination weddings, major concerts, business summits, and cultural festivals. Gain valuable event management experience, earn competitive event stipends, and receive verified certificates.
        </p>

        {/* E-E-A-T Trust Highlights */}
        <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-left mb-12">
          <div className="p-4 rounded-xl bg-card border border-border flex gap-3">
            <Shield
              className="w-5 h-5 text-emerald-700 dark:text-emerald-400 flex-shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <h2 className="text-sm font-semibold text-foreground">100% Free To Join</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Zero registration fees or deposits. Beware of scams asking for money.
              </p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-card border border-border flex gap-3">
            <Award className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-semibold text-foreground">Official Certificates</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Verified certificates from Shree Ji Company Pvt. Ltd. to boost your resume.
              </p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-card border border-border flex gap-3">
            <Calendar
              className="w-5 h-5 text-sky-700 dark:text-sky-400 flex-shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <h2 className="text-sm font-semibold text-foreground">Flexible Dates</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Choose weekend or holiday shifts that suit your study schedule.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="pb-20 px-6 max-w-3xl mx-auto">
        <div className="bg-card border border-border rounded-2xl p-6 sm:p-10 shadow-xl">
          {submittedApp ? (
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
                    Registration Logged
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl text-foreground mt-1">
                    Welcome, {submittedApp.fullName}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    Application ID{" "}
                    <strong className="font-mono text-foreground">{submittedApp.refId}</strong> is
                    recorded with Evenza Talent Desk. Send your application card to our WhatsApp desk
                    below to join active event dispatch broadcasts.
                  </p>
                </div>
              </div>

              <div className="rounded-lg bg-background/70 border border-border p-4 text-xs text-muted-foreground whitespace-pre-wrap leading-relaxed">
                {submittedApp.summaryText}
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a
                  href={submittedApp.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => Analytics.clickWhatsApp("join_team_confirmation")}
                  className="btn-primary justify-center"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> Open WhatsApp Talent Desk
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
                  onClick={() => setSubmittedApp(null)}
                  className="px-5 py-3 min-h-[48px] rounded-md border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors"
                >
                  Submit Another Application
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-8 border-b border-border pb-6">
                <h2 id="register-form" className="font-display text-2xl text-foreground mb-2">
                  Talent Registration Form
                </h2>
                <p className="text-sm text-muted-foreground">
                  Fill in your details below. We review applications daily and invite shortlisted candidates to the official Evenza Crew roster.
                </p>
              </div>

              <form
                id="join-our-team-form"
                onSubmit={onSubmit}
                noValidate
                className="space-y-6"
                toolname="applyEvenzaCrew"
                tooldescription="Submit an application to join Evenza Hospitality Services as event volunteer, hostess, hospitality crew, or backstage staff"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-sm font-medium text-foreground">
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      autoComplete="name"
                      onBlur={(e) => validateSingleField("fullName", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      aria-describedby={fieldErrors.fullName ? "join-fullName-error" : undefined}
                      className="h-12 bg-background border-border"
                      toolparamdescription="Applicant full name"
                    />
                    {fieldErrors.fullName && (
                      <p id="join-fullName-error" className="text-xs text-destructive">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="whatsapp" className="text-sm font-medium text-foreground">
                      WhatsApp Number <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="whatsapp"
                      name="whatsapp"
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      autoComplete="tel"
                      onBlur={(e) => validateSingleField("whatsapp", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.whatsapp)}
                      aria-describedby={fieldErrors.whatsapp ? "join-whatsapp-error" : undefined}
                      className="h-12 bg-background border-border"
                      toolparamdescription="Applicant 10-digit WhatsApp mobile number"
                    />
                    {fieldErrors.whatsapp && (
                      <p id="join-whatsapp-error" className="text-xs text-destructive">
                        {fieldErrors.whatsapp}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium text-foreground">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="name@example.com"
                      autoComplete="email"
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
                      aria-describedby={fieldErrors.email ? "join-email-error" : undefined}
                      className="h-12 bg-background border-border"
                      toolparamdescription="Optional applicant email address"
                    />
                    {fieldErrors.email && (
                      <p id="join-email-error" className="text-xs text-destructive">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="city" className="text-sm font-medium text-foreground">
                      Current City <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="city"
                      name="city"
                      type="text"
                      required
                      placeholder="e.g. Jaipur, Udaipur, Kota"
                      autoComplete="address-level2"
                      onBlur={(e) => validateSingleField("city", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.city)}
                      aria-describedby={fieldErrors.city ? "join-city-error" : undefined}
                      className="h-12 bg-background border-border"
                      toolparamdescription="Applicant current city"
                    />
                    {fieldErrors.city && (
                      <p id="join-city-error" className="text-xs text-destructive">
                        {fieldErrors.city}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="age" className="text-sm font-medium text-foreground">
                      Age <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="age"
                      name="age"
                      type="number"
                      min="18"
                      max="45"
                      required
                      placeholder="e.g. 21"
                      onBlur={(e) => validateSingleField("age", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.age)}
                      aria-describedby={fieldErrors.age ? "join-age-error" : undefined}
                      className="h-12 bg-background border-border"
                      toolparamdescription="Applicant age in years (18 to 45)"
                    />
                    {fieldErrors.age && (
                      <p id="join-age-error" className="text-xs text-destructive">
                        {fieldErrors.age}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="role" className="text-sm font-medium text-foreground">
                      Preferred Role <span className="text-destructive">*</span>
                    </Label>
                    <select
                      id="role"
                      name="role"
                      required
                      onChange={(e) => validateSingleField("role", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.role)}
                      aria-describedby={fieldErrors.role ? "join-role-error" : undefined}
                      className="w-full h-12 px-3 rounded-md bg-background border border-border text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring text-foreground"
                      toolparamdescription="Preferred event crew role"
                    >
                      <option value="">Select role...</option>
                      <option value="Guest Hospitality & Hostess">Guest Hospitality / Hostess</option>
                      <option value="Event Volunteer & Registration">
                        Event Volunteer / Registration
                      </option>
                      <option value="Backstage & Production Crew">
                        Backstage &amp; Production Crew
                      </option>
                      <option value="Tour Escort / Manager">Tour Escort / Manager</option>
                      <option value="Crowd Marshal / Bouncer">Crowd Marshal / Bouncer</option>
                      <option value="General Event Operations">General Event Operations</option>
                    </select>
                    {fieldErrors.role && (
                      <p id="join-role-error" className="text-xs text-destructive">
                        {fieldErrors.role}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="experience" className="text-sm font-medium text-foreground">
                      Past Experience <span className="text-destructive">*</span>
                    </Label>
                    <select
                      id="experience"
                      name="experience"
                      required
                      onChange={(e) => validateSingleField("experience", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.experience)}
                      aria-describedby={
                        fieldErrors.experience ? "join-experience-error" : undefined
                      }
                      className="w-full h-12 px-3 rounded-md bg-background border border-border text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring text-foreground"
                      toolparamdescription="Past event work experience level"
                    >
                      <option value="">Select experience...</option>
                      <option value="Fresher (No event experience)">
                        Fresher (No event experience)
                      </option>
                      <option value="1-5 Events done">1–5 Events done</option>
                      <option value="6-15 Events done">6–15 Events done</option>
                      <option value="Experienced Pro (15+ events)">
                        Experienced Pro (15+ events)
                      </option>
                    </select>
                    {fieldErrors.experience && (
                      <p id="join-experience-error" className="text-xs text-destructive">
                        {fieldErrors.experience}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="availability" className="text-sm font-medium text-foreground">
                    Availability <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="availability"
                    name="availability"
                    required
                    onChange={(e) => validateSingleField("availability", e.target.value)}
                    aria-invalid={Boolean(fieldErrors.availability)}
                    aria-describedby={
                      fieldErrors.availability ? "join-availability-error" : undefined
                    }
                    className="w-full h-12 px-3 rounded-md bg-background border border-border text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring text-foreground"
                    toolparamdescription="Shift availability schedule"
                  >
                    <option value="">Select availability...</option>
                    <option value="Weekends Only (Saturday/Sunday)">
                      Weekends Only (Saturday/Sunday)
                    </option>
                    <option value="Full-Time Freelance (Any Day)">
                      Full-Time Freelance (Any Day)
                    </option>
                    <option value="Evening Events Only">Evening Events Only</option>
                    <option value="Available during College Vacations">
                      Available during College Vacations
                    </option>
                  </select>
                  {fieldErrors.availability && (
                    <p id="join-availability-error" className="text-xs text-destructive">
                      {fieldErrors.availability}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes" className="text-sm font-medium text-foreground">
                    Languages Spoken &amp; Brief Bio (Optional)
                  </Label>
                  <Textarea
                    id="notes"
                    name="notes"
                    placeholder="Mention languages (e.g. English, Hindi, Marwari), college name, or past events you have worked on..."
                    rows={3}
                    className="bg-background border-border text-sm resize-none"
                    toolparamdescription="Languages spoken, college affiliation, or past event experience"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full btn-primary h-12 min-h-[52px] text-base font-medium flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  {submitting ? "Registering Application..." : "Submit Crew Registration"}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  By submitting, you agree to receive verified event shift alerts from Evenza via WhatsApp.
                </p>
              </form>
            </>
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-muted/30 border-t border-border">
        <div className="max-w-3xl mx-auto px-6">
          <h2 id="faqs" className="font-display text-2xl md:text-3xl text-center mb-8">
            Frequently Asked <span className="text-gold">Questions</span>
          </h2>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <div key={i} className="p-5 rounded-xl bg-card border border-border">
                <h3 className="font-semibold text-foreground text-base mb-2">{f.q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
export default JoinOurTeam;
