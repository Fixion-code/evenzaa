import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Calendar, Users } from "lucide-react";
import { CASE_STUDIES } from "@/lib/case-studies";
import { cloudinaryUrl, cloudinarySrcSet } from "@/lib/cloudinary";
import { SITE_CONFIG } from "@/lib/siteConfig";

const SITE = SITE_CONFIG.url;

export function CaseStudies() {
  const url = `${SITE}/case-studies`;

  const pageJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "Our Work & Case Studies | Evenza Event Manpower",
        description:
          "Explore verified case studies of events staffed by Evenza in Jaipur and Rajasthan — destination weddings, corporate summits, and live concerts.",
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${SITE}/#organization` },
        datePublished: "2024-06-01",
        dateModified: "2026-11-30",
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Case Studies", item: url },
        ],
      },
    ],
  };

  return (
    <main id="main-content" className="pt-24 min-h-screen-dvh bg-background">
      <Helmet>
        <title>Our Work & Case Studies | Evenza Event Manpower</title>
        <meta
          name="description"
          content="Explore real case studies of events staffed by Evenza in Jaipur and Rajasthan — royal weddings, JECC tech summits, and live concerts."
        />
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
        <link rel="canonical" href={url} />
        <meta property="og:title" content="Our Work & Case Studies | Evenza Event Manpower" />
        <meta
          property="og:description"
          content="Real case studies of destination weddings, corporate summits, and live concerts staffed by Evenza in Jaipur and Rajasthan."
        />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={`${SITE}/og-image.jpg`} />
        <script type="application/ld+json">{JSON.stringify(pageJsonLd)}</script>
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
            <Link to="/case-studies" aria-current="page" className="text-gold font-semibold py-1 inline-block">
              Case Studies
            </Link>
          </li>
        </ol>
      </nav>

      {/* HERO — Visible immediately on SSR */}
      <section className="relative py-14 md:py-20 overflow-hidden border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-foreground mb-5 leading-tight">
              Our <span className="text-gold italic">Work</span>
            </h1>
            <p className="answer-lead text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
              See how Evenza deploys vetted, supervised manpower teams on the ground across royal destination weddings, 2,000-delegate JECC conferences, and international concerts across Jaipur and Rajasthan.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
              <span>40–65+ Staff Per Featured Deployment</span>
              <span>•</span>
              <span>1 Supervisor Per 8–15 Crew</span>
              <span>•</span>
              <span>Zero Missed Check-Ins</span>
            </div>
          </div>
        </div>
      </section>

      {/* CASE STUDIES GRID */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h2 className="sr-only">Featured Event Staffing Case Studies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CASE_STUDIES.map((study, idx) => (
              <article
                key={study.slug}
                className="group flex flex-col bg-card rounded-2xl border border-border hover:border-gold/40 transition-colors duration-200 overflow-hidden shadow-sm"
              >
                <Link
                  to={`/case-studies/${study.slug}`}
                  className="block relative aspect-[3/2] overflow-hidden bg-muted"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 pointer-events-none" />
                  <img
                    src={cloudinaryUrl(study.thumbnail, { width: 600, height: 400 })}
                    srcSet={cloudinarySrcSet(study.thumbnail, [400, 600, 900], { aspectRatio: 3 / 2 })}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    alt={`${study.eventType}: ${study.title}`}
                    width={600}
                    height={400}
                    loading={idx === 0 ? "eager" : "lazy"}
                    fetchpriority={idx === 0 ? "high" : "auto"}
                    decoding="async"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <span className="inline-block px-3 py-1 bg-card/95 text-gold text-xs font-semibold rounded-full border border-border shadow-sm">
                      {study.eventType}
                    </span>
                  </div>
                </Link>

                <div className="flex flex-col flex-grow p-6">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gold" aria-hidden="true" /> {study.location}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-gold" aria-hidden="true" /> {study.date}
                    </div>
                  </div>

                  <Link to={`/case-studies/${study.slug}`} className="block group-hover:text-gold transition-colors">
                    <h3 className="font-display text-xl text-foreground mb-3 leading-snug line-clamp-2">
                      {study.title}
                    </h3>
                  </Link>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-6 line-clamp-3">
                    {study.executiveSummary}
                  </p>

                  <div className="mt-auto pt-4 border-t border-border flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                      <Users className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                      <span>{study.manpowerSupplied}</span>
                    </div>
                    <Link
                      to={`/case-studies/${study.slug}`}
                      className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-gold hover:opacity-80 transition-opacity py-2 shrink-0"
                    >
                      Read Case Study <ArrowRight className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
