import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Calendar, Clock, User, ChevronRight, Sparkles, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blog-data";
import { SITE_CONFIG } from "@/lib/siteConfig";

export function BlogIndex() {
  const url = `${SITE_CONFIG.url}/blog`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${url}#blog`,
        "url": url,
        "name": "Evenza Event Management & Manpower Blog",
        "description": "Expert guides, cost breakdowns, and staffing strategies for event planners, wedding hosts, and organizers in Jaipur, Rajasthan, and India.",
        "publisher": { "@id": `${SITE_CONFIG.url}/#organization` },
        "blogPost": BLOG_POSTS.map((post) => ({
          "@type": "BlogPosting",
          "@id": `${SITE_CONFIG.url}/blog/${post.slug}#post`,
          "headline": post.title,
          "url": `${SITE_CONFIG.url}/blog/${post.slug}`,
          "datePublished": post.datePublished,
          "dateModified": post.dateModified,
          "author": {
            "@type": "Person",
            "name": post.author.name,
            "url": post.author.url,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_CONFIG.url}/` },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": url },
        ],
      },
    ],
  };

  return (
    <main id="main-content" className="pt-24 min-h-screen-dvh">
      <Helmet>
        <title>Event Staffing &amp; 2027 Manpower Guides | Evenza Blog</title>
        <meta
          name="description"
          content="Read 2027 event staffing guides on manpower vendor pricing, wedding hospitality ratios & event volunteering across Jaipur, Rajasthan, and India."
        />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <link rel="canonical" href={url} />
        <meta property="og:title" content="Event Staffing &amp; 2027 Manpower Guides | Evenza Blog" />
        <meta
          property="og:description"
          content="Practical 2027 guides on event manpower vendor selection, pricing cards, wedding ratios, and hospitality teams across India."
        />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:image" content={`${SITE_CONFIG.url}/og-image.jpg`} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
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
            <Link to="/blog" aria-current="page" className="text-gold font-semibold py-1 inline-block">
              Blog
            </Link>
          </li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="py-12 md:py-16 text-center max-w-4xl mx-auto px-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-card text-gold text-xs tracking-widest uppercase mb-6 font-medium">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> Event Insights &amp; Staffing Guides
        </div>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mb-6 leading-tight">
          Evenza Event Staffing &amp; Management Blog
        </h1>
        <p className="answer-lead text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Practical budgeting guides, hospitality ratio tables, and operational standards for booking vetted manpower across Jaipur, Rajasthan, and pan-India.
        </p>
      </section>

      {/* Editorial Quick-Start Benchmarks */}
      <section className="pb-12 max-w-6xl mx-auto px-6">
        <div className="bg-card/80 border border-border rounded-2xl p-6 md:p-8">
          <h2 className="font-display text-2xl text-foreground mb-3">
            What do Evenza&apos;s 2027 event staffing guides cover?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
            Whether shortlisting an event manpower agency for a 2027 Jaipur palace wedding or budgeting temporary staff for a 2,000-delegate JECC Sitapura conference, organizers need clear benchmarks before locking contracts. Across our editorial playbooks, operations leads Shlok Aggarwal and Stuti Shukla break down verified 2026–2027 shift rates (₹800 to ₹4,500 per day), wedding shadow-to-guest ratios (20 to 35 trained crew per 500 guests), complimentary supervisor thresholds (included free at 8+ staff), 100% GST invoicing workflows, and student volunteering standards without upfront agency fees. Use these guides alongside our{" "}
            <Link to="/event-staff-pricing-jaipur" className="text-gold font-medium underline underline-offset-4">
              Jaipur rate card
            </Link>{" "}
            to prepare accurate tenders and receive proposals within 2 hours.
          </p>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Every guide reflects real deployments handled across heritage properties (Rambagh Palace, Fairmont Jaipur, City Palace) and convention hubs nationwide, covering Aadhaar identity checks, formal groom codes, emergency replacement buffers, and multi-day outstation crew logistics across 30+ Indian cities.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="pb-24 max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="bg-card rounded-2xl border border-border hover:border-gold/50 transition-colors duration-200 flex flex-col overflow-hidden group shadow-sm"
            >
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                  <span className="px-2.5 py-1 rounded-full bg-gold/10 text-gold font-semibold border border-gold/25">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" /> {post.readingTime}
                  </span>
                </div>

                <h2 className="font-display text-xl text-foreground mb-3 group-hover:text-gold transition-colors leading-snug">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className="text-sm text-muted-foreground line-clamp-3 mb-6 leading-relaxed flex-1">
                  {post.metaDescription}
                </p>

                <div className="border-t border-border pt-4 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-gold" aria-hidden="true" /> {post.author.name}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <time dateTime={post.datePublished}>{post.datePublished}</time>
                  </span>
                </div>

                <div className="mt-4 pt-2">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:underline py-2"
                  >
                    Read Full Guide <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
export default BlogIndex;
