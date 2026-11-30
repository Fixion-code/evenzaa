import { Helmet } from "react-helmet-async";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Users, Calendar, MapPin, CheckCircle, ShieldCheck } from "lucide-react";
import { CASE_STUDIES } from "@/lib/case-studies";
import { cloudinaryUrl, cloudinarySrcSet } from "@/lib/cloudinary";
import { SITE_CONFIG } from "@/lib/siteConfig";
import NotFound from "@/pages/NotFound";

const SITE = SITE_CONFIG.url;

export function CaseStudyTemplate() {
  const { slug } = useParams<{ slug: string }>();
  const study = CASE_STUDIES.find((c) => c.slug === slug);

  if (!study) {
    return <NotFound />;
  }

  const url = `${SITE}/case-studies/${study.slug}`;
  const heroImageUrl = cloudinaryUrl(study.thumbnail, { width: 1200, height: 630 });
  const totalWords = [
    study.executiveSummary,
    study.challenge,
    study.solution,
    study.result,
    ...study.deliverables,
  ]
    .join(" ")
    .split(/\s+/).length;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: study.title,
        description: study.metaDescription,
        articleSection: study.eventType,
        wordCount: totalWords,
        image: heroImageUrl,
        author: { "@id": `${SITE}/about#shlok` },
        publisher: { "@id": `${SITE}/#organization` },
        datePublished: "2026-04-01",
        dateModified: "2026-11-30",
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".answer-lead"],
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Case Studies", item: `${SITE}/case-studies` },
          { "@type": "ListItem", position: 3, name: study.title, item: url },
        ],
      },
    ],
  };

  return (
    <main id="main-content" className="pt-24 min-h-screen-dvh bg-background">
      <Helmet>
        <title>{study.seoTitle}</title>
        <meta name="description" content={study.metaDescription} />
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={study.seoTitle} />
        <meta property="og:description" content={study.metaDescription} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={heroImageUrl} />
        <script type="application/ld+json">{JSON.stringify(articleJsonLd)}</script>
      </Helmet>

      {/* Semantic Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumbs"
        className="breadcrumb-trail max-w-7xl mx-auto px-6 lg:px-12 pt-4 pb-6"
      >
        <ol className="flex flex-wrap items-center text-xs text-muted-foreground list-none p-0 m-0">
          <li>
            <Link to="/" className="hover:text-gold underline-offset-4 hover:underline py-1 inline-block">
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/case-studies"
              className="hover:text-gold underline-offset-4 hover:underline py-1 inline-block"
            >
              Case Studies
            </Link>
          </li>
          <li>
            <Link
              to={`/case-studies/${study.slug}`}
              aria-current="page"
              className="text-gold font-semibold truncate max-w-[240px] sm:max-w-[400px] py-1 inline-block"
            >
              {study.title}
            </Link>
          </li>
        </ol>
      </nav>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pb-24">
        <Link
          to="/case-studies"
          className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-gold mb-8 py-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" aria-hidden="true" /> Back to all work
        </Link>

        {/* HEADER — kept inside div/article context so extractors retain H1 + metadata */}
        <div className="mb-12">
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="px-3 py-1 bg-gold/10 text-gold text-xs font-bold uppercase tracking-wider rounded-full border border-gold/25">
              {study.eventType}
            </span>
            {study.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-muted text-foreground/85 text-xs font-medium rounded-full border border-border"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground leading-tight mb-8 max-w-5xl">
            {study.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-12 gap-y-5 py-6 border-y border-border">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Location</p>
              <div className="flex items-center gap-2 font-medium text-foreground">
                <MapPin className="w-4 h-4 text-gold" aria-hidden="true" /> {study.location}
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Date</p>
              <div className="flex items-center gap-2 font-medium text-foreground">
                <Calendar className="w-4 h-4 text-gold" aria-hidden="true" /> {study.date}
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Manpower Deployed</p>
              <div className="flex items-center gap-2 font-medium text-foreground">
                <Users className="w-4 h-4 text-gold" aria-hidden="true" /> {study.manpowerSupplied}
              </div>
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <div className="grid lg:grid-cols-[1fr_380px] gap-12 items-start">
          <article className="prose-evenza max-w-none">
            {/* Hero Image — Matching 1200x630 (1.905:1) aspect box */}
            <div className="w-full aspect-[1200/630] rounded-2xl overflow-hidden mb-10 border border-border bg-muted">
              <img
                src={heroImageUrl}
                srcSet={cloudinarySrcSet(study.thumbnail, [600, 900, 1200], { aspectRatio: 1200 / 630 })}
                sizes="(max-width: 1024px) 100vw, 800px"
                alt={`${study.title} — ${study.location}`}
                width={1200}
                height={630}
                loading="eager"
                fetchpriority="high"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="answer-lead p-6 rounded-2xl bg-gold/10 border border-gold/25 mb-10 text-base text-foreground leading-relaxed">
              {study.executiveSummary}
            </div>

            <div className="mb-10">
              <h2 id="challenge" className="flex items-center gap-3 text-2xl font-display text-foreground mb-4">
                <ShieldCheck className="w-6 h-6 text-gold shrink-0" aria-hidden="true" /> The Challenge
              </h2>
              <p className="text-foreground/85 leading-relaxed bg-card p-6 rounded-2xl border border-border">
                {study.challenge}
              </p>
            </div>

            <div className="mb-10">
              <h2 id="solution" className="flex items-center gap-3 text-2xl font-display text-foreground mb-4">
                <Users className="w-6 h-6 text-gold shrink-0" aria-hidden="true" /> Our Solution
              </h2>
              <p className="text-foreground/85 leading-relaxed p-6 rounded-2xl bg-card border border-gold/25">
                {study.solution}
              </p>
            </div>

            <div className="mb-10">
              <h2 id="result" className="flex items-center gap-3 text-2xl font-display text-foreground mb-4">
                <CheckCircle className="w-6 h-6 text-gold shrink-0" aria-hidden="true" /> The Result
              </h2>
              <p className="text-foreground/85 leading-relaxed border-l-4 border-gold pl-6 py-2 bg-card/60 rounded-r-xl">
                {study.result}
              </p>
            </div>

            <div className="mb-10">
              <h2 id="deliverables" className="font-display text-2xl text-foreground mb-4">
                Manpower Scope Delivered
              </h2>
              <ul className="space-y-2.5 bg-card p-6 rounded-2xl border border-border list-none pl-6">
                {study.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-foreground/85">
                    <CheckCircle className="w-4 h-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {study.images && study.images.length > 0 && (
              <div className="mt-10">
                <h2 id="deployment-photos" className="font-display text-2xl text-foreground mb-6">
                  On-Ground Deployment Gallery
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {study.images.map((imgId, idx) => (
                    <div key={imgId} className="aspect-[3/2] rounded-xl overflow-hidden border border-border bg-muted">
                      <img
                        src={cloudinaryUrl(imgId, { width: 600, height: 400 })}
                        srcSet={cloudinarySrcSet(imgId, [400, 600, 900], { aspectRatio: 3 / 2 })}
                        sizes="(max-width: 640px) 100vw, 50vw"
                        alt={`${study.eventType} deployment photo ${idx + 1} in ${study.location}`}
                        width={600}
                        height={400}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* Sidebar CTA */}
          <div className="lg:sticky lg:top-28 bg-card p-8 rounded-2xl border border-border shadow-md">
            <h2 className="font-display text-2xl mb-3 text-foreground">Need a similar team?</h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Whether you are organizing a royal wedding, JECC summit, or live concert, Evenza deploys verified manpower with dedicated supervisors within 2 hours of enquiry response.
            </p>
            <div className="space-y-3">
              <Link to="/contact" className="w-full btn-primary justify-center text-sm">
                Request a Proposal
              </Link>
              <Link to="/portfolio" className="w-full btn-secondary justify-center text-sm">
                View Full Gallery
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
