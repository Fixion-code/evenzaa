import { siteConfig } from "@/lib/siteConfig";

interface ModelContextTool {
  name: string;
  title?: string;
  description: string;
  inputSchema: Record<string, unknown>;
  outputSchema?: Record<string, unknown>;
  annotations?: {
    readOnlyHint?: boolean;
    consequentialHint?: boolean;
    untrustedContentHint?: boolean;
  };
  execute: (
    input: Record<string, unknown>,
    context?: { signal?: AbortSignal }
  ) => Promise<{ content: { type: "text"; text: string }[] }>;
}

interface ModelContextLike {
  registerTool?: (
    tool: ModelContextTool,
    options?: { signal?: AbortSignal; exposedTo?: string[] }
  ) => Promise<void> | void;
  addEventListener?: (type: string, listener: (ev: Event) => void) => void;
}

const RATE_MATRIX = [
  { role: "Event Volunteer / Usher", dailyRateInr: "800-1200", shiftHours: "8" },
  { role: "Backstage / Concert Crew", dailyRateInr: "1200-2000", shiftHours: "8-12" },
  { role: "Hospitality Hostess / Attendant", dailyRateInr: "1500-2500", shiftHours: "8-10" },
  { role: "Bride/Groom Shadow", dailyRateInr: "1800-3000", shiftHours: "10-12" },
  { role: "Bouncer / Crowd Marshal", dailyRateInr: "1800-3000", shiftHours: "8" },
  { role: "Tour Manager / On-Ground Lead", dailyRateInr: "2500-4500", shiftHours: "Full day" },
];

/**
 * Registers Evenza read-only informational tools using the W3C WebMCP specification
 * (`document.modelContext` primary with `navigator.modelContext` fallback).
 * Quote & crew application submissions use declarative `<form toolname="...">` handlers.
 */
export function registerEvenzaWebMCP(): () => void {
  if (typeof window === "undefined") return () => {};

  const docWithMc = document as Document & { modelContext?: ModelContextLike };
  const navWithMc = navigator as Navigator & { modelContext?: ModelContextLike };
  const mc = docWithMc.modelContext ?? navWithMc.modelContext;

  if (!mc || typeof mc.registerTool !== "function") {
    return () => {};
  }

  const controller = new AbortController();
  const { signal } = controller;

  const tools: ModelContextTool[] = [
    {
      name: "get_evenza_office_and_sla",
      title: "Get Evenza Office Hours, Phone & SLA",
      description:
        "Returns Evenza Hospitality Services office hours, Jaipur address, primary desk phone numbers, WhatsApp contact, and proposal response SLA.",
      inputSchema: { type: "object", properties: {} },
      annotations: { readOnlyHint: true },
      async execute() {
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify({
                brand: siteConfig.name,
                legalEntity: siteConfig.legalName,
                address: `${siteConfig.address.streetAddress}, ${siteConfig.address.addressLocality}, ${siteConfig.address.addressRegion} ${siteConfig.address.postalCode}, India`,
                openingHours: "Monday-Sunday 09:00-21:00 IST",
                quoteSla: siteConfig.slaText,
                phonePrimary: siteConfig.phone,
                phoneOperations: siteConfig.phoneSecondary,
                whatsapp: siteConfig.whatsappUrl,
                email: siteConfig.email,
                quoteFormUrl: `${siteConfig.SITE_URL}/contact`,
              }),
            },
          ],
        };
      },
    },
    {
      name: "estimate_jaipur_staff_rates",
      title: "Get Verified Event Staff Rate Bands",
      description:
        "Returns transparent daily Jaipur shift rate bands by role and indicates supervisor inclusion for bookings of 8 or more crew.",
      inputSchema: {
        type: "object",
        properties: {
          role: {
            type: "string",
            description: "Optional role keyword such as hostess, volunteer, crew, shadow, bouncer, or manager.",
          },
          headcount: {
            type: "number",
            description: "Planned number of event personnel.",
          },
        },
      },
      annotations: { readOnlyHint: true },
      async execute(input) {
        const query = typeof input.role === "string" ? input.role.toLowerCase() : "";
        const headcount = typeof input.headcount === "number" ? input.headcount : 0;
        const matched = query
          ? RATE_MATRIX.filter((r) => r.role.toLowerCase().includes(query))
          : RATE_MATRIX;
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify({
                currency: "INR",
                gstNote: "18% GST billed via Shree Ji Company Pvt. Ltd.",
                freeSupervisorIncluded: headcount >= 8,
                supervisorThreshold: 8,
                rates: matched.length > 0 ? matched : RATE_MATRIX,
                pricingPage: `${siteConfig.SITE_URL}/event-staff-pricing-jaipur`,
              }),
            },
          ],
        };
      },
    },
    {
      name: "check_city_deployment",
      title: "Check Pan-India City Coverage",
      description:
        "Checks whether Evenza deploys local or travel-managed crew in an Indian city and returns standard lead time.",
      inputSchema: {
        type: "object",
        properties: {
          city: {
            type: "string",
            description: "City name in India, such as Jaipur, Udaipur, Delhi, Mumbai, Bengaluru, or Goa.",
          },
        },
        required: ["city"],
      },
      annotations: { readOnlyHint: true },
      async execute(input) {
        const city = typeof input.city === "string" ? input.city.trim() : "Jaipur";
        const isJaipur = /jaipur/i.test(city);
        const isListed = siteConfig.serviceCities.some(
          (c) => c.name.toLowerCase() === city.toLowerCase()
        );
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify({
                city,
                coverageSupported: true,
                deploymentType: isJaipur ? "Local headquarters roster" : isListed ? "Regular hub + managed travel team" : "Pan-India travel-managed crew",
                standardNotice: isJaipur ? "24-48 hours (up to 15 crew)" : "48-72 hours",
                totalCitiesCovered: "30+ cities across India",
              }),
            },
          ],
        };
      },
    },
    {
      name: "get_jaipur_office_directions",
      title: "Get Office Directions & Coordinates",
      description:
        "Returns headquarters coordinates and map links for Evenza Hospitality Services in Choti Chaupad, Jaipur.",
      inputSchema: { type: "object", properties: {} },
      annotations: { readOnlyHint: true },
      async execute() {
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify({
                address: `${siteConfig.address.streetAddress}, ${siteConfig.address.addressLocality}, ${siteConfig.address.addressRegion} ${siteConfig.address.postalCode}, India`,
                landmark: siteConfig.address.landmark,
                coordinates: siteConfig.geo,
                googleMapsUrl: `https://maps.google.com/?q=${siteConfig.geo.latitude},${siteConfig.geo.longitude}`,
              }),
            },
          ],
        };
      },
    },
  ];

  Promise.allSettled(
    tools.map((tool) => Promise.resolve(mc.registerTool?.(tool, { signal })))
  ).catch(() => {
    // Non-blocking progressive enhancement
  });

  return () => {
    controller.abort();
  };
}
