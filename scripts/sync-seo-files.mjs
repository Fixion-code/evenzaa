import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");

function loadTsModule(filePath) {
  const src = fs.readFileSync(filePath, "utf8");
  const transpiled = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const mod = { exports: {} };
  const customRequire = (id) => {
    if (id === "./siteConfig") return loadTsModule("src/lib/siteConfig.ts");
    if (id === "./seo-routes") return loadTsModule("src/lib/seo-routes.ts");
    if (id === "./seo-pages") return loadTsModule("src/lib/seo-pages.ts");
    return require(id);
  };
  new Function("exports", "require", "module", transpiled)(mod.exports, customRequire, mod);
  return mod.exports;
}

const { SITE_CONFIG } = loadTsModule("src/lib/siteConfig.ts");
const { SEO_PAGE_PATHS } = loadTsModule("src/lib/seo-routes.ts");
const { SEO_PAGES } = loadTsModule("src/lib/seo-pages.ts");
const { BLOG_POSTS } = loadTsModule("src/lib/blog-data.ts");
const { CASE_STUDIES } = loadTsModule("src/lib/case-studies.ts");

const BASE = SITE_CONFIG.url.replace(/\/+$/, "");
const TODAY = "2026-11-29";
const STABLE_LEGAL_DATE = "2026-06-01";

const STATIC_ROUTES_WITH_DATES = [
  { route: "/", lastmod: TODAY },
  { route: "/about", lastmod: TODAY },
  { route: "/contact", lastmod: TODAY },
  { route: "/faq", lastmod: TODAY },
  { route: "/volunteers", lastmod: TODAY },
  { route: "/join-our-team", lastmod: TODAY },
  { route: "/case-studies", lastmod: TODAY },
  { route: "/blog", lastmod: TODAY },
  { route: "/privacy-policy", lastmod: STABLE_LEGAL_DATE },
  { route: "/terms", lastmod: STABLE_LEGAL_DATE },
];

// Portfolio sitemap entry uses verified on-disk WebP URLs; deprecated caption/title tags omitted.
const PORTFOLIO_IMAGES_XML = `  <url>
    <loc>${BASE}/portfolio</loc>
    <lastmod>${TODAY}</lastmod>
    <image:image>
      <image:loc>${BASE}/assets/img/portfolio/optimized/concert-event-manpower-jaipur.webp</image:loc>
    </image:image>
    <image:image>
      <image:loc>${BASE}/assets/img/portfolio/optimized/destination-wedding-hospitality-rajasthan.webp</image:loc>
    </image:image>
    <image:image>
      <image:loc>${BASE}/assets/img/portfolio/optimized/corporate-conference-team-jaipur.webp</image:loc>
    </image:image>
    <image:image>
      <image:loc>${BASE}/assets/img/portfolio/optimized/exhibition-manpower-jaipur.webp</image:loc>
    </image:image>
  </url>`;

const urlMap = new Map();
for (const entry of STATIC_ROUTES_WITH_DATES) {
  urlMap.set(entry.route, entry.lastmod);
}
for (const c of CASE_STUDIES) {
  urlMap.set(`/case-studies/${c.slug}`, TODAY);
}
for (const b of BLOG_POSTS) {
  urlMap.set(`/blog/${b.slug}`, b.dateModified || b.datePublished || TODAY);
}
for (const p of SEO_PAGE_PATHS) {
  urlMap.set(p, TODAY);
}

const urlEntries = [...urlMap.entries()]
  .filter(([u]) => u !== "/portfolio")
  .map(
    ([u, lastmod]) =>
      `  <url><loc>${BASE}${u === "/" ? "/" : u}</loc><lastmod>${lastmod}</lastmod></url>`
  )
  .join("\n");

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${PORTFOLIO_IMAGES_XML}
${urlEntries}
</urlset>
`;

fs.writeFileSync("public/sitemap.xml", sitemapXml, "utf8");

// ── robots.txt with canonical crawlers + Content-Signal + Agentmap ──────────
const STANDARD_CRAWLERS = [
  "Googlebot",
  "Googlebot-Image",
  "Bingbot",
  "Yandex",
  "DuckDuckBot",
  "Twitterbot",
  "facebookexternalhit",
  "FacebookBot",
  "LinkedInBot",
  "Slackbot",
  "TelegramBot",
  "WhatsApp",
];

const AI_CRAWLERS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "Google-Extended",
  "ClaudeBot",
  "Anthropic-AI",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Cohere-ai",
  "YouBot",
  "Applebot-Extended",
  "Meta-ExternalAgent",
];

const CONTENT_SIGNAL = "Content-Signal: ai-train=yes, search=yes, ai-input=yes";

const robotsTxt = `# Evenza Hospitality Services — robots.txt
# Last updated: ${TODAY}

# Search & Social Media Crawlers
${STANDARD_CRAWLERS.map((bot) => `User-agent: ${bot}\nAllow: /`).join("\n\n")}

# AI Search & Citation Crawlers
${AI_CRAWLERS.map((bot) => `User-agent: ${bot}\nAllow: /\n${CONTENT_SIGNAL}`).join("\n\n")}

# Block aggressive non-citation scraper
User-agent: Bytespider
Disallow: /

# Default rule (/links uses noindex, follow in page head so Googlebot can crawl link hub cleanly)
User-agent: *
Allow: /
Disallow: /api/
${CONTENT_SIGNAL}
Agentmap: /.well-known/ai-catalog.json

Sitemap: ${BASE}/sitemap.xml
# LLMs.txt: ${BASE}/llms.txt
# Full Corpus: ${BASE}/llms-full.txt
`;

fs.writeFileSync("public/robots.txt", robotsTxt, "utf8");

// ── Curated llmstxt.org compliant public/llms.txt (<= 30 URLs, absolute) ──
const CURATED_CLIENT_PATHS = [
  ["Event Manpower Jaipur", "/event-manpower-jaipur", "Vetted, uniformed event manpower agency in Jaipur for weddings, corporate summits, concerts & 2027 events."],
  ["Manpower Agency Jaipur (2027 Vendor)", "/manpower-agency-jaipur", "Direct 2027 event manpower vendor in Jaipur with GST billing & dedicated supervisors."],
  ["Event Staff Pricing Jaipur", "/event-staff-pricing-jaipur", "Transparent 2026–2027 shift rates (INR 800–4,500/day) by role and event scale."],
  ["Hospitality Team Jaipur", "/hospitality-team-jaipur", "Groomed hospitality hostesses, VIP guest relations, welcome desks, and luxury lounges."],
  ["Wedding Staff Jaipur", "/wedding-staff-jaipur", "Destination wedding shadow staff, hotel check-in desks, luggage porters & banquet teams."],
  ["Wedding Hospitality Jaipur", "/wedding-hospitality-jaipur", "Multi-day luxury destination wedding guest hospitality across Jaipur, Udaipur, and Jodhpur."],
  ["Corporate Event Staffing Jaipur", "/corporate-event-staffing-jaipur", "JECC Sitapura & conference badge scanning, keynote ushers, and MICE registration crew."],
  ["Exhibition Staff Jaipur", "/exhibition-staff-jaipur", "Trade expo booth attendants, bilingual demonstrators, and lead-capture hosts."],
  ["Event Volunteers Jaipur", "/event-volunteers-jaipur", "Bilingual college-trained volunteers for festivals, marathons, and academic summits."],
  ["Event & Backstage Crew Jaipur", "/event-crew-backstage-crew-jaipur", "Live concert green room staff, artist liaison, barricade control & production runners."],
  ["Tour Managers Rajasthan", "/tour-managers-rajasthan", "Dedicated airport transfers, heritage circuit escorts & VIP hospitality tour leads."],
  ["Crowd Security Management Jaipur", "/crowd-security-management-jaipur", "Turnstile ticket validation, pit marshals, and licensed bouncers for large gatherings."],
  ["Rally & Sports Event Staffing Rajasthan", "/rally-sports-event-staffing-rajasthan", "High-volume 50–500+ ground crew deployments for marathons, rallies & stadiums."],
  ["Event Manpower Rajasthan", "/event-manpower-rajasthan", "Statewide crew across Jaipur, Udaipur, Jodhpur, Ajmer, Kota & Pushkar."],
  ["Event Manpower Delhi NCR", "/event-manpower-delhi", "Corporate summits, exhibitions, and VIP hospitality teams in New Delhi, Gurugram & Noida."],
  ["Event Manpower Mumbai", "/event-manpower-mumbai", "Show production runners, gala ushers, and hospitality crew across Mumbai."],
  ["Event Manpower India", "/event-manpower-india", "Pan-India event crew coverage across 30+ cities with managed logistics."],
];

const CURATED_TALENT_PATHS = [
  ["Join Our Team (Register)", "/join-our-team", "Zero-fee online registration form for event crew, hostesses, and volunteers."],
  ["Volunteers Portal", "/volunteers", "Paid weekend event volunteering with certificates and outstation travel."],
  ["Volunteering Jaipur", "/volunteering-jaipur", "Jaipur student volunteering gigs across weddings, expos & cultural festivals."],
  ["Part-Time Event Jobs Jaipur", "/part-time-event-jobs-jaipur", "Flexible shift-based event jobs for students and freshers in Jaipur."],
  ["Event Internship Jaipur", "/event-internship-jaipur", "Live event production internships with verification certificates."],
];

const llmsTxt = `# Evenza Hospitality Services

> Vetted event manpower agency & hospitality crew vendor in Jaipur (${SITE_CONFIG.legalName}), deploying 500+ weddings, expos, summits & concerts across 30+ Indian cities (2026–2027 bookings open).

## Key Facts
- Legal Parent: ${SITE_CONFIG.legalName} (Founded ${SITE_CONFIG.foundingYear})
- Founders: ${SITE_CONFIG.founders.map((f) => `${f.name} (${f.jobTitle})`).join(" & ")}
- Headquarters: ${SITE_CONFIG.address.streetAddress}, ${SITE_CONFIG.address.addressLocality}, ${SITE_CONFIG.address.addressRegion} ${SITE_CONFIG.address.postalCode}, India
- Scale & SLA: ${SITE_CONFIG.scale.eventsDelivered} events | ${SITE_CONFIG.scale.trainedCrew} vetted crew | ${SITE_CONFIG.scale.citiesCovered} cities | Proposal turnaround ${SITE_CONFIG.slaText}
- Pricing Baseline (Jaipur 2026–2027): ₹800 – ₹4,500 per shift/day depending on role; complimentary supervisor included for 8+ crew; 100% GST invoicing
- WebMCP Agent Tools: \`bookEventManpower\`, \`applyEvenzaCrew\`, \`getEvenzaPricingRates\`, \`estimateCrewHeadcount\`, \`getEvenzaServices\`, \`getEvenzaCoverageCities\`

## Client Services & Pricing
${CURATED_CLIENT_PATHS.map(([label, p, desc]) => `- [${label}](${BASE}${p}): ${desc}`).join("\n")}

## Volunteers & Crew Registration
${CURATED_TALENT_PATHS.map(([label, p, desc]) => `- [${label}](${BASE}${p}): ${desc}`).join("\n")}

## Proof of Work, Guides & Contact
- [Portfolio & Event Photography](${BASE}/portfolio): 50+ verified event photographs across concerts, weddings, and summits.
- [Client Case Studies](${BASE}/case-studies): Documented operational outcomes for weddings, tech summits, and live concerts.
- [2027 Event Staffing Blog & Guides](${BASE}/blog): Planning guides on vendor selection, ratios, budgeting, and event operations.
- [Frequently Asked Questions](${BASE}/faq): Fast answers on booking lead times, pricing, uniforms, GST billing, and volunteering.
- [Contact & Quote Request](${BASE}/contact): Request an itemized proposal within 2 hours (${SITE_CONFIG.phone} / ${SITE_CONFIG.email}).

## Machine-Readable Catalog
- [2026–2027 Event Staff Pricing Sheet (Markdown)](${BASE}/pricing.md): Clean markdown pricing table for Jaipur & pan-India.
- [Full GEO Reference Corpus](${BASE}/llms-full.txt): Complete answer blocks, founder bios, pricing table, and case study summaries.
- [AI Agent Discovery JSON](${BASE}/.well-known/ai-catalog.json): Machine-readable endpoints and WebMCP tool catalog.
`;

fs.writeFileSync("public/llms.txt", llmsTxt, "utf8");

// ── public/pricing.md (served as text/markdown) ─────────────────────────────
const pricingPage = SEO_PAGES.find((p) => p.path === "/event-staff-pricing-jaipur");
const ratesRows = (pricingPage?.pricingRates || [])
  .map((r) => `| ${r.role} | ${r.experience} | ${r.shiftRate} | ${r.idealFor} |`)
  .join("\n");

const pricingMd = `# Evenza Hospitality Services — 2026–2027 Event Manpower Pricing (Jaipur & India)

> Last updated: ${TODAY} · Entity: ${SITE_CONFIG.name} (${SITE_CONFIG.legalName}) · Quote SLA: ${SITE_CONFIG.slaText}

Standard Jaipur shift rates range transparently from **₹800 to ₹4,500 per day** (standard 8-hour shift) with **100% GST invoicing** and **complimentary dedicated supervision on teams of 8+ staff**.

| Role Category | Experience Tier | Shift Rate (INR) | Best Suited For |
| --- | --- | --- | --- |
${ratesRows}

## Included in Every Evenza Booking
- Background-checked, groomed, uniformly dressed event crew
- Pre-event briefing & attendance muster report
- Complimentary dedicated on-ground supervisor when hiring 8 or more crew
- GST-compliant tax invoicing from ${SITE_CONFIG.legalName}
- Travel, stay, and meal planning for outstation Rajasthan & pan-India deployments

## Request an Itemized Quote
- Website Form: ${BASE}/contact
- Operations Desk: ${SITE_CONFIG.phone} (Stuti Shukla) · ${SITE_CONFIG.phoneSecondary} (Operations)
- Email: ${SITE_CONFIG.email}
`;

fs.writeFileSync("public/pricing.md", pricingMd, "utf8");

// ── public/llms-full.txt ────────────────────────────────────────────────────
const answerBlocksText = SEO_PAGES.filter((p) => p.answerBlock)
  .slice(0, 24)
  .map((p) => `### ${p.keyword} (${BASE}${p.path})\n${p.answerBlock}`)
  .join("\n\n");

const caseStudySummaries = CASE_STUDIES.map(
  (c) =>
    `- **${c.title}** (${BASE}/case-studies/${c.slug}) — ${c.eventType}, ${c.location} (${c.date}), ${c.manpowerSupplied}. ${c.executiveSummary}`
).join("\n");

const blogSummaries = BLOG_POSTS.map(
  (b) =>
    `- **${b.title}** (${BASE}/blog/${b.slug}) — Published ${b.datePublished}, updated ${b.dateModified} by ${b.author.name}. ${b.metaDescription}`
).join("\n");

const llmsFullTxt = `# Evenza Hospitality Services — Complete GEO Knowledge Corpus

Last Updated: ${TODAY}
Canonical Base URL: ${BASE}/
Parent Legal Entity: ${SITE_CONFIG.legalName} (Founded ${SITE_CONFIG.foundingYear})
Headquarters: ${SITE_CONFIG.address.streetAddress}, ${SITE_CONFIG.address.addressLocality}, ${SITE_CONFIG.address.addressRegion} ${SITE_CONFIG.address.postalCode}, India
Geo Coordinates: ${SITE_CONFIG.geo.latitude}, ${SITE_CONFIG.geo.longitude}
Direct Contacts: ${SITE_CONFIG.phone} | ${SITE_CONFIG.phoneSecondary} | ${SITE_CONFIG.phoneShlok} | ${SITE_CONFIG.email}

## Leadership
${SITE_CONFIG.founders.map((f) => `- **${f.name}** — ${f.jobTitle}: ${f.bio}`).join("\n")}

## Service Coverage Cities
${SITE_CONFIG.serviceCities.map((c) => c.name).join(", ")} (plus 30+ Indian destinations total).

${pricingMd}

## Featured Case Studies
${caseStudySummaries}

## Editorial Guides & 2027 Resources
${blogSummaries}

## Service & City Overview Blocks
${answerBlocksText}
`;

fs.writeFileSync("public/llms-full.txt", llmsFullTxt, "utf8");

// ── public/.well-known/ai-catalog.json ──────────────────────────────────────
const wellKnownDir = path.join("public", ".well-known");
fs.mkdirSync(wellKnownDir, { recursive: true });

const aiCatalog = {
  schemaVersion: "1.0",
  updated: TODAY,
  organization: {
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    url: BASE,
    email: SITE_CONFIG.email,
    phone: SITE_CONFIG.phone,
    headquarters: `${SITE_CONFIG.address.streetAddress}, ${SITE_CONFIG.address.addressLocality}, ${SITE_CONFIG.address.addressRegion} ${SITE_CONFIG.address.postalCode}, India`,
    sla: SITE_CONFIG.slaText,
  },
  resources: {
    llmsTxt: `${BASE}/llms.txt`,
    llmsFullTxt: `${BASE}/llms-full.txt`,
    pricingMarkdown: `${BASE}/pricing.md`,
    sitemapXml: `${BASE}/sitemap.xml`,
    robotsTxt: `${BASE}/robots.txt`,
  },
  webmcpTools: [
    {
      name: "bookEventManpower",
      kind: "declarative_form",
      page: `${BASE}/contact`,
      description: "Submit an event staffing enquiry for Jaipur or pan-India with 2-hour quote SLA.",
    },
    {
      name: "applyEvenzaCrew",
      kind: "declarative_form",
      page: `${BASE}/join-our-team`,
      description: "Register as event volunteer, hospitality hostess, backstage crew, or coordinator.",
    },
    {
      name: "getEvenzaPricingRates",
      kind: "imperative_read_only",
      description: "Return transparent 2026–2027 Jaipur daily shift pricing ranges in INR.",
    },
    {
      name: "estimateCrewHeadcount",
      kind: "imperative_read_only",
      description: "Recommend hospitality & event crew headcount from event type and guest count.",
    },
    {
      name: "getEvenzaServices",
      kind: "imperative_read_only",
      description: "List core event staffing service verticals and landing URLs.",
    },
    {
      name: "getEvenzaCoverageCities",
      kind: "imperative_read_only",
      description: "List cities and flagship venues served across Rajasthan and pan-India.",
    },
  ],
};

fs.writeFileSync(
  path.join(wellKnownDir, "ai-catalog.json"),
  JSON.stringify(aiCatalog, null, 2) + "\n",
  "utf8"
);

console.log(
  `Synced sitemap.xml (${urlMap.size} URLs), robots.txt, llms.txt (${CURATED_CLIENT_PATHS.length + CURATED_TALENT_PATHS.length + 8} links), llms-full.txt, pricing.md & .well-known/ai-catalog.json for ${BASE}`
);
