import { useState, type FormEvent } from "react";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Linkedin,
  Send,
  CheckCircle2,
  Copy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { z } from "zod";
import { SectionHeader } from "./SectionHeader";
import {
  PHONE,
  PHONE_TEL,
  PHONE_SHLOK,
  PHONE_SHLOK_TEL,
  WHATSAPP,
  EMAIL,
  ADDRESS,
  SLA_TEXT,
  INSTAGRAM,
  FACEBOOK,
  THREADS,
  LINKEDIN,
  TELEGRAM,
} from "@/lib/constants";
import { Analytics } from "@/lib/analytics";
import { submitLead } from "@/lib/leads";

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
  event_type: z.string().trim().max(100).optional(),
  event_date: z.string().optional(),
  city: z.string().trim().max(100).optional(),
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

export function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submittedLead, setSubmittedLead] = useState<SubmittedConfirmation | null>(null);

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
        `Hi Evenza! I'd like to enquire about event manpower (${result.refId}).`,
        `*Name:* ${d.name}`,
        `*Phone:* ${d.phone}`,
      ];
      if (d.email) parts.push(`*Email:* ${d.email}`);
      if (d.event_type) parts.push(`*Event:* ${d.event_type}`);
      if (d.event_date) parts.push(`*Date:* ${d.event_date}`);
      if (d.city) parts.push(`*City:* ${d.city}`);
      if (d.headcount) parts.push(`*Crew needed:* ${d.headcount}`);
      if (d.roles) parts.push(`*Roles:* ${d.roles}`);
      if (d.message) parts.push(`*Message:* ${d.message}`);

      const summaryText = parts.join("\n");
      const waUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(summaryText)}`;

      Analytics.formSubmit("contact_quote_form", {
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

      toast.success(`Enquiry logged (${result.refId})`, {
        description: `Expect our coordinator quote ${SLA_TEXT}, or open WhatsApp right away.`,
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

  const contactCards = [
    {
      href: `tel:${PHONE_TEL}`,
      icon: Phone,
      label: "Call Stuti (Operations Desk)",
      value: PHONE,
      kind: "call" as const,
      source: "home_contact_stuti",
    },
    {
      href: `tel:${PHONE_SHLOK_TEL}`,
      icon: Phone,
      label: "Call Shlok (Founder Desk)",
      value: PHONE_SHLOK,
      kind: "call" as const,
      source: "home_contact_shlok",
    },
    {
      href: `https://wa.me/${WHATSAPP}`,
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat with coordinators",
      kind: "whatsapp" as const,
      source: "home_contact_whatsapp",
      external: true,
    },
    {
      href: `mailto:${EMAIL}`,
      icon: Mail,
      label: "Email",
      value: EMAIL,
      kind: "email" as const,
      source: "home_contact_email",
    },
  ];

  const handleCopySummary = async () => {
    if (!submittedLead) return;
    try {
      await navigator.clipboard.writeText(submittedLead.summaryText);
      toast.success("Enquiry summary copied");
    } catch {
      toast.info("Copy unavailable — please use Open on WhatsApp");
    }
  };

  return (
    <section
      id="contact"
      className="section-padding bg-gradient-to-b from-background to-[hsl(var(--sky))]/40"
    >
      <SectionHeader
        kicker="Get In Touch"
        title={
          <>
            Let's build your{" "}
            <span className="italic text-gold">next event</span>
          </>
        }
        sub={`Share a few details and we'll send a tailored quote ${SLA_TEXT}.`}
      />

      <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-10">
        {/* Left contact cards */}
        <div className="lg:col-span-2 space-y-4">
          {contactCards.map((c) => (
            <a
              key={c.label}
              href={c.href}
              onClick={() => {
                if (c.kind === "whatsapp") Analytics.clickWhatsApp(c.source);
                else if (c.kind === "call") Analytics.clickCall(c.source, c.value);
                else Analytics.clickEmail(c.source);
              }}
              target={c.external ? "_blank" : undefined}
              rel={c.external ? "noopener noreferrer" : undefined}
              className="card p-5 group flex items-start gap-4 transition-all hover:-translate-y-0.5 min-h-[72px]"
            >
              <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                <c.icon className="w-4 h-4 text-gold" aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">
                  {c.label}
                </div>
                <div className="text-foreground font-medium mt-1">{c.value}</div>
              </div>
            </a>
          ))}

          {/* Address (non-link) */}
          <div className="card p-5 flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-gold" aria-hidden="true" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                Headquarters
              </div>
              <div className="text-foreground font-medium mt-1">{ADDRESS}</div>
            </div>
          </div>

          {/* Social Channels */}
          <div className="card p-5">
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
              Official Social Media
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-3 min-h-[48px] rounded-lg bg-background/60 hover:bg-gold/10 hover:text-gold border border-border text-xs text-muted-foreground transition-colors"
              >
                <Instagram className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <span className="truncate">@evenzaevent</span>
              </a>
              <a
                href={FACEBOOK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-3 min-h-[48px] rounded-lg bg-background/60 hover:bg-gold/10 hover:text-gold border border-border text-xs text-muted-foreground transition-colors"
              >
                <Facebook className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <span className="truncate">Evenza India</span>
              </a>
              <a
                href={THREADS}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-3 min-h-[48px] rounded-lg bg-background/60 hover:bg-gold/10 hover:text-gold border border-border text-xs text-muted-foreground transition-colors"
              >
                <span
                  className="w-4 h-4 rounded-full bg-gold/20 text-gold flex items-center justify-center font-bold text-[10px] shrink-0"
                  aria-hidden="true"
                >
                  @
                </span>
                <span className="truncate">Threads</span>
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-3 min-h-[48px] rounded-lg bg-background/60 hover:bg-gold/10 hover:text-gold border border-border text-xs text-muted-foreground transition-colors"
              >
                <Linkedin className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <span className="truncate">LinkedIn</span>
              </a>
              <a
                href={TELEGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-3 min-h-[48px] rounded-lg bg-background/60 hover:bg-gold/10 hover:text-gold border border-border text-xs text-muted-foreground transition-colors col-span-2"
              >
                <Send className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <span className="truncate">Join our Telegram Channel</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right column: Inline Confirmation OR WebMCP Declarative Lead Form */}
        <div className="lg:col-span-3">
          {submittedLead ? (
            <div
              role="status"
              aria-live="polite"
              className="card p-6 md:p-8 space-y-6 border-gold/40"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-600/15 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                </div>
                <div>
                  <span className="inline-block text-xs uppercase tracking-widest font-semibold text-gold">
                    Quote Request Received
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl text-foreground mt-1">
                    Thank you, {submittedLead.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    Reference Ticket{" "}
                    <strong className="font-mono text-foreground">{submittedLead.refId}</strong>{" "}
                    has been recorded. Our Jaipur coordinator desk responds{" "}
                    <strong className="text-foreground">{SLA_TEXT}</strong> with crew profiles
                    and GST quotation.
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
                  onClick={() => Analytics.clickWhatsApp("contact_quote_confirmation")}
                  className="btn-primary justify-center"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> Send on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="btn-secondary justify-center"
                >
                  <Copy className="w-4 h-4" aria-hidden="true" /> Copy Enquiry
                </button>
                <button
                  type="button"
                  onClick={() => setSubmittedLead(null)}
                  className="px-5 py-3 min-h-[48px] rounded-md border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              id="enquiry-form"
              onSubmit={onSubmit}
              noValidate
              className="card p-5 md:p-8 space-y-5"
              toolname="bookEventManpower"
              tooldescription="Submit an enquiry to book event manpower, volunteers, or hospitality teams in Jaipur and India"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="name" className="text-foreground text-sm font-medium">
                    Name <span aria-hidden="true">*</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    onBlur={(e) => validateSingleField("name", e.target.value)}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                    className="mt-2 h-12 bg-card border-border"
                    toolparamdescription="Full name of client or organization"
                  />
                  {fieldErrors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-destructive">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="phone" className="text-foreground text-sm font-medium">
                    Phone / WhatsApp <span aria-hidden="true">*</span>
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    onBlur={(e) => validateSingleField("phone", e.target.value)}
                    aria-invalid={Boolean(fieldErrors.phone)}
                    aria-describedby={fieldErrors.phone ? "contact-phone-error" : undefined}
                    className="mt-2 h-12 bg-card border-border"
                    toolparamdescription="Contact phone number with country code"
                  />
                  {fieldErrors.phone && (
                    <p id="contact-phone-error" className="mt-1.5 text-xs text-destructive">
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="email" className="text-foreground text-sm font-medium">
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    onBlur={(e) => {
                      if (e.target.value.trim()) validateSingleField("email", e.target.value);
                      else setFieldErrors((p) => {
                        const n = { ...p };
                        delete n.email;
                        return n;
                      });
                    }}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                    className="mt-2 h-12 bg-card border-border"
                    toolparamdescription="Client email address for official proposals"
                  />
                  {fieldErrors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-destructive">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="city" className="text-foreground text-sm font-medium">
                    City
                  </Label>
                  <Input
                    id="city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="Jaipur, Udaipur, Delhi…"
                    className="mt-2 h-12 bg-card border-border"
                    toolparamdescription="City where the event will take place"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-5">
                <div>
                  <Label htmlFor="event_type" className="text-foreground text-sm font-medium">
                    Event Type
                  </Label>
                  <Input
                    id="event_type"
                    name="event_type"
                    type="text"
                    placeholder="Wedding / Corporate…"
                    className="mt-2 h-12 bg-card border-border"
                    toolparamdescription="Category of event: Wedding, Corporate, Concert, Exhibition, etc."
                  />
                </div>
                <div>
                  <Label htmlFor="event_date" className="text-foreground text-sm font-medium">
                    Date
                  </Label>
                  <Input
                    id="event_date"
                    name="event_date"
                    type="date"
                    className="mt-2 h-12 bg-card border-border"
                    toolparamdescription="Event start date"
                  />
                </div>
                <div>
                  <Label htmlFor="headcount" className="text-foreground text-sm font-medium">
                    Crew needed
                  </Label>
                  <Input
                    id="headcount"
                    name="headcount"
                    type="number"
                    min="1"
                    placeholder="e.g. 25"
                    className="mt-2 h-12 bg-card border-border"
                    toolparamdescription="Estimated number of event crew or staff needed"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="roles_required" className="text-foreground text-sm font-medium">
                  Roles required
                </Label>
                <Input
                  id="roles_required"
                  name="roles"
                  type="text"
                  placeholder="Runners, hospitality hostesses, F&B, supervisors…"
                  className="mt-2 h-12 bg-card border-border"
                  toolparamdescription="Specific roles: runners, ushers, F&B service, supervisors, shadow staff"
                />
              </div>

              <div>
                <Label htmlFor="message" className="text-foreground text-sm font-medium">
                  Tell us more
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Venue, shift hours, dress code or multi-day schedule…"
                  className="mt-2 bg-card border-border"
                  toolparamdescription="Additional instructions, event timings, or specific venue requirements"
                />
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full justify-center py-6 text-base min-h-[52px]"
              >
                {submitting ? (
                  <span className="flex items-center gap-2">
                    <svg
                      className="w-4 h-4 animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Logging Enquiry…
                  </span>
                ) : (
                  "Request Quote Within 2 Hours"
                )}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
