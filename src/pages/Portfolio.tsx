import { useState, useEffect, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import { X, ZoomIn, Users, MapPin, Search } from "lucide-react";
import {
  PORTFOLIO_IMAGES,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_STATS,
  type PortfolioImage,
} from "@/lib/portfolio-images";
import { cloudinaryUrl, cloudinarySrcSet } from "@/lib/cloudinary";
import { SITE_CONFIG } from "@/lib/siteConfig";

const SITE = SITE_CONFIG.url;

export function Portfolio() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedImage, setSelectedImage] = useState<PortfolioImage | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  useEffect(() => {
    const qParam = searchParams.get("q") || "";
    setSearchQuery(qParam);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PORTFOLIO_IMAGES.filter((img) => {
      const catMatch = activeCategory === "All" || img.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return `${img.eventName} ${img.category} ${img.location} ${img.alt}`
        .toLowerCase()
        .includes(q);
    });
  }, [activeCategory, searchQuery]);

  // Lock body scroll & handle Escape close for lightbox
  useEffect(() => {
    document.body.style.overflow = selectedImage ? "hidden" : "";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedImage]);

  // ── JSON-LD Structured Data ─────────────────────────────────────────────
  const url = `${SITE}/portfolio`;

  const PORTFOLIO_FAQS = [
    {
      q: "What event types does Evenza staff across Rajasthan and India?",
      a: "Evenza provides vetted event manpower and hospitality crews for luxury destination weddings, corporate summits, trade exhibitions, live music concerts, college festivals, and sports events across Jaipur, Rajasthan, and 30+ Indian cities.",
    },
    {
      q: "Are all portfolio photographs verified proof of work?",
      a: "Yes. Every photograph in our portfolio captures real on-ground staff deployments managed directly by Evenza supervisors without external subcontracting.",
    },
    {
      q: "How quickly can Evenza deploy event manpower for an upcoming event?",
      a: "We send itemized staffing proposals within 2 hours of receiving event dates and role counts. For local Jaipur events, rapid crew deployments can be mobilized within 24 to 48 hours.",
    },
  ];

  const portfolioGraphJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "Event Staffing Portfolio & Proof of Work | Evenza Jaipur",
        description:
          "Browse 50+ real event photographs from Evenza — concert manpower, destination wedding hospitality, corporate event staffing, exhibition crew, and sports management across Rajasthan and India.",
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${SITE}/#organization` },
        publisher: { "@id": `${SITE}/#organization` },
        datePublished: "2024-01-15",
        dateModified: "2026-11-29",
        breadcrumb: { "@id": `${url}#breadcrumb` },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["#portfolio-title", "#portfolio-overview", "#faq-heading"],
        },
        mainEntity: { "@id": `${url}#gallery` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Portfolio", item: url },
        ],
      },
      {
        "@type": "ImageGallery",
        "@id": `${url}#gallery`,
        name: "Evenza Event Management Portfolio — Proof of Work",
        description:
          "Professional hospitality and event manpower portfolio showcasing live deployments across concerts, destination weddings, corporate summits, exhibitions, festivals, and sports gatherings.",
        url,
        image: PORTFOLIO_IMAGES.slice(0, 15).map((img) => ({
          "@type": "ImageObject",
          contentUrl: cloudinaryUrl(img.publicId, { width: 1200, height: 800 }),
          thumbnailUrl: cloudinaryUrl(img.publicId, { width: 600, height: 400 }),
          name: `${img.eventName} — ${img.location}`,
          description: img.caption,
          width: { "@type": "QuantitativeValue", value: 1200 },
          height: { "@type": "QuantitativeValue", value: 800 },
          creator: { "@id": `${SITE}/#organization` },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: PORTFOLIO_FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  const DEPLOYMENT_TABLE = [
    {
      category: "Destination Weddings",
      roles: "Shadow staff, luggage handlers, guest welcoming hostesses, F&B service crew",
      scale: "20 to 120+ staff per wedding",
      venues: "Rambagh Palace, Fairmont, City Palace Jaipur, Lake Pichola Udaipur",
    },
    {
      category: "Corporate Summits & Expos",
      roles: "QR registration desk, badge distribution, session ushers, help desk associates",
      scale: "15 to 80+ crew per summit",
      venues: "JECC Jaipur, Marriott, Clarks Amer, Novotel",
    },
    {
      category: "Concerts & Festivals",
      roles: "Backstage operations, artist liaisons, ticket scanners, gate marshals",
      scale: "30 to 200+ crew per show",
      venues: "SMS Stadium, Diggi Palace, Exhibition grounds",
    },
    {
      category: "Sports & Marathons",
      roles: "Route marshals, finish line medal crew, athlete kit counters, turnstile stewards",
      scale: "25 to 150+ marshals",
      venues: "JLN Marg, city circuits, sports complexes",
    },
  ];

  return (
    <main id="main-content" className="pt-24 min-h-screen-dvh bg-background">
      <Helmet>
        <title>Event Staffing Portfolio &amp; Proof of Work | Evenza Jaipur</title>
        <meta
          name="description"
          content="See 50+ real event staffing photos across Rajasthan — concerts, destination weddings, corporate summits, and expos delivered by Evenza crews."
        />
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
        <meta name="date" content="2024-01-15" />
        <meta name="last-modified" content="2026-11-30" />
        <link rel="canonical" href={url} />
        <meta property="og:title" content="Event Portfolio | Evenza Hospitality Services" />
        <meta property="og:description" content="50+ real event photos — concerts, weddings, corporate events, exhibitions across Rajasthan and India." />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(portfolioGraphJsonLd)}</script>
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
            <Link to="/portfolio" aria-current="page" className="text-gold font-semibold py-1 inline-block">
              Portfolio
            </Link>
          </li>
        </ol>
      </nav>

      {/* Hero Section — Immediately Visible in SSR */}
      <section className="relative py-14 md:py-20 overflow-hidden border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto">
            <h1 id="portfolio-title" className="font-display text-4xl sm:text-5xl md:text-6xl text-foreground mb-4 leading-tight">
              Event Staffing <span className="text-gold italic">Portfolio</span>{" "}
              <span className="block text-2xl sm:text-3xl md:text-4xl mt-2 text-muted-foreground not-italic font-normal">
                Weddings, Concerts &amp; Corporate Events Across Jaipur &amp; India
              </span>
            </h1>
            <p className="text-xs text-muted-foreground mb-4">
              <time dateTime="2026-11-30">Updated November 2026</time> · Verified On-Ground Deliveries
            </p>
            <p id="portfolio-overview" className="answer-lead text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              Every photograph is a real deployment. Real teams. Real events. Real results.
              From intimate destination weddings to 10,000-person public conclaves — see how
              Evenza delivers on-ground excellence across Rajasthan and India.
            </p>

            {/* Stats bar */}
            <div className="flex flex-wrap justify-center gap-6 md:gap-10 mt-6">
              <div className="text-center">
                <p className="text-3xl font-display text-gold">{PORTFOLIO_STATS.totalImages}+</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Events Documented</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-display text-gold">{PORTFOLIO_STATS.categories}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Event Categories</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-display text-gold">Pan-Rajasthan</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Coverage Area</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Grid Section */}
      <section id="gallery" className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <h2 id="gallery-heading" className="font-display text-2xl sm:text-3xl text-center text-foreground mb-6">
            Event Deployments &amp; <span className="text-gold italic">Visual Proof</span>
          </h2>

          {/* Accessible Portfolio Search (<search> + <label>) */}
          <search className="max-w-md mx-auto mb-8 relative">
            <label htmlFor="portfolio-search" className="sr-only">
              Search event portfolio by city, venue, or category
            </label>
            <Search
              className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="portfolio-search"
              type="search"
              placeholder="Search deployments (e.g. Jaipur, JECC, wedding, concert)..."
              value={searchQuery}
              onChange={(e) => {
                const v = e.target.value;
                setSearchQuery(v);
                setSearchParams(v.trim() ? { q: v } : {}, { replace: true });
              }}
              className="w-full min-h-[48px] pl-10 pr-4 py-2.5 rounded-full bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </search>

          {/* Category Filter Buttons (>= 44px touch height + high contrast) */}
          <div
            className="flex flex-wrap justify-center gap-2 mb-10"
            role="group"
            aria-label="Filter portfolio by event category"
          >
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
                className={`px-5 py-3 min-h-[44px] rounded-full text-sm font-medium border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  activeCategory === cat
                    ? "bg-gold text-gold-foreground border-gold shadow-md"
                    : "border-border bg-card text-foreground hover:border-gold hover:text-gold"
                }`}
              >
                {cat}
                {cat !== "All" && (
                  <span className="ml-1.5 text-xs opacity-80">
                    ({PORTFOLIO_IMAGES.filter((i) => i.category === cat).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Image Grid (zero FLIP popLayout thrashing, keyboard buttons inside semantic figure) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {filtered.map((img, idx) => (
              <figure
                key={img.id}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted m-0 border border-border hover:border-gold transition-colors duration-200"
              >
                <button
                  type="button"
                  onClick={() => setSelectedImage(img)}
                  aria-label={`View enlarged photo: ${img.eventName} in ${img.location}`}
                  className="block w-full h-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <img
                    src={cloudinaryUrl(img.publicId, { width: 600, height: 450 })}
                    srcSet={cloudinarySrcSet(img.publicId, [400, 600, 900], { aspectRatio: 4 / 3 })}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    alt={img.alt}
                    title={`${img.eventName} — ${img.location}`}
                    width={600}
                    height={450}
                    loading={idx < 4 ? "eager" : "lazy"}
                    fetchpriority={idx === 0 ? "high" : "auto"}
                    decoding="async"
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 pt-10 flex flex-col justify-end"
                  >
                    <span className="inline-block self-start px-2.5 py-0.5 bg-neutral-900/90 text-[#f3d18a] border border-amber-300/30 text-[10px] font-bold tracking-wider uppercase rounded-full mb-1.5">
                      {img.category}
                    </span>
                    <span className="text-white text-base font-semibold leading-snug line-clamp-1">
                      {img.eventName}
                    </span>
                    <span className="flex items-center gap-3 mt-1 text-xs text-white/85">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {img.location}
                      </span>
                      {img.teamSize && (
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" /> {img.teamSize}
                        </span>
                      )}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </button>
                <figcaption className="sr-only">{img.caption}</figcaption>
              </figure>
            ))}
          </div>

          <p className="text-center text-muted-foreground text-sm mt-8">
            Showing {filtered.length} of {PORTFOLIO_IMAGES.length} events
          </p>
        </div>
      </section>

      {/* Deployment Scale Matrix Table */}
      <section id="deployment-matrix" className="py-16 md:py-20 border-t border-border bg-card/40">
        <div className="max-w-5xl mx-auto px-6">
          <h2 id="matrix-heading" className="font-display text-2xl md:text-3xl text-center text-foreground mb-4">
            Event Staffing <span className="text-gold italic">Deployment Scale</span>
          </h2>
          <p className="text-center text-muted-foreground text-sm max-w-2xl mx-auto mb-10">
            A structured breakdown of Evenza&apos;s crew specializations, typical staffing ratios, and premier venue deployments.
          </p>

          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full text-sm">
              <caption className="sr-only">
                Evenza Hospitality Services staffing deployment scale by event sector and Jaipur/Rajasthan venues
              </caption>
              <thead>
                <tr className="bg-muted border-b border-border text-left">
                  <th scope="col" className="p-4 font-display text-gold">Sector</th>
                  <th scope="col" className="p-4 font-display text-foreground">Core Crew Roles</th>
                  <th scope="col" className="p-4 font-display text-foreground">Typical Scale</th>
                  <th scope="col" className="p-4 font-display text-muted-foreground">Premier Venue Deployments</th>
                </tr>
              </thead>
              <tbody>
                {DEPLOYMENT_TABLE.map((row, idx) => (
                  <tr key={idx} className="border-b border-border/60 hover:bg-muted/30 transition-colors">
                    <td className="p-4 font-medium text-gold whitespace-nowrap">{row.category}</td>
                    <td className="p-4 text-muted-foreground">{row.roles}</td>
                    <td className="p-4 text-foreground whitespace-nowrap">{row.scale}</td>
                    <td className="p-4 text-muted-foreground">{row.venues}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Portfolio Q&A Section */}
      <section id="portfolio-faq" className="py-16 md:py-20 border-t border-border">
        <div className="max-w-3xl mx-auto px-6">
          <h2 id="faq-heading" className="font-display text-2xl md:text-3xl text-center text-foreground mb-4">
            Frequently Asked <span className="text-gold italic">Questions</span>
          </h2>
          <p className="text-center text-muted-foreground text-sm max-w-xl mx-auto mb-10">
            Common questions regarding our past event deployments, verification, and booking process.
          </p>

          <div className="space-y-4">
            {PORTFOLIO_FAQS.map((item, idx) => (
              <div key={idx} className="card p-6 border border-border rounded-xl">
                <h3 className="font-display text-lg text-foreground mb-2">{item.q}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 border-t border-border">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 id="cta-heading" className="font-display text-2xl md:text-3xl text-foreground mb-4">
            Need a team for your <span className="text-gold italic">next event</span>?
          </h2>
          <p className="text-muted-foreground text-base mb-8 leading-relaxed">
            From 10-person intimate events to 10,000-person mega rallies — Evenza provides
            trained, uniformed, professional event manpower across Rajasthan and India.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="btn-primary rounded-full text-sm tracking-wide uppercase px-8"
            >
              Get a Quote
            </Link>
            <Link
              to="/case-studies"
              className="btn-secondary rounded-full text-sm tracking-wide uppercase px-8"
            >
              Read Case Studies
            </Link>
          </div>
        </div>
      </section>

      {/* Accessible Native Lightbox Dialog */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Enlarged view: ${selectedImage.eventName}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-8"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            className="absolute top-4 right-4 md:top-8 md:right-8 text-white hover:bg-white/20 transition-colors z-50 w-12 h-12 rounded-full bg-neutral-900 flex items-center justify-center"
            onClick={() => setSelectedImage(null)}
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>

          <figure
            className="max-w-4xl w-full bg-neutral-950 p-4 sm:p-6 rounded-2xl border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={cloudinaryUrl(selectedImage.publicId, { width: 1200, height: 800 })}
              alt={selectedImage.alt}
              width={1200}
              height={800}
              loading="eager"
              className="max-w-full max-h-[70vh] object-contain rounded-md shadow-2xl mx-auto block"
            />
            <figcaption className="text-center mt-4 px-4 leading-relaxed">
              <strong className="text-[#f3d18a] text-base">
                {selectedImage.eventName}, {selectedImage.location}
              </strong>
              {selectedImage.teamSize && (
                <span className="text-white/80 text-sm"> · {selectedImage.teamSize}</span>
              )}
              <p className="text-[#f5f0e8] text-sm mt-2">{selectedImage.caption}</p>
            </figcaption>
          </figure>
        </div>
      )}
    </main>
  );
}
