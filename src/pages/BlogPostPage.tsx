import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Calendar, Clock, User, ChevronRight, MessageCircle, Phone, ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blog-data";
import { SITE_CONFIG } from "@/lib/siteConfig";
import NotFound from "@/pages/NotFound";

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return <NotFound />;
  }

  const url = `${SITE_CONFIG.url}/blog/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#post`,
        "url": url,
        "headline": post.title,
        "name": post.title,
        "description": post.metaDescription,
        "image": {
          "@type": "ImageObject",
          "url": `${SITE_CONFIG.url}/og-image.jpg`,
          "width": 1200,
          "height": 630,
        },
        "datePublished": post.datePublished,
        "dateModified": post.dateModified,
        "inLanguage": "en-IN",
        "isPartOf": { "@id": `${SITE_CONFIG.url}/blog#blog` },
        "author": {
          "@type": "Person",
          "@id": post.author.id,
          "name": post.author.name,
          "jobTitle": post.author.role,
          "description": post.author.bio,
          "url": post.author.url,
          "worksFor": { "@id": `${SITE_CONFIG.url}/#organization` },
        },
        "publisher": {
          "@type": "Organization",
          "@id": `${SITE_CONFIG.url}/#organization`,
          "name": SITE_CONFIG.businessName,
          "url": SITE_CONFIG.url,
          "logo": {
            "@type": "ImageObject",
            "url": `${SITE_CONFIG.url}/evenza-profile.webp`,
          },
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": url,
        },
        "speakable": {
          "@type": "SpeakableSpecification",
          "cssSelector": [".answer-lead", "h1"],
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_CONFIG.url}/` },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${SITE_CONFIG.url}/blog` },
          { "@type": "ListItem", "position": 3, "name": post.title, "item": url },
        ],
      },
      ...(post.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              "mainEntity": post.faqs.map((f) => ({
                "@type": "Question",
                "name": f.q,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": f.a,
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
        <title>{post.seoTitle}</title>
        <meta name="description" content={post.metaDescription} />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={post.seoTitle} />
        <meta property="og:description" content={post.metaDescription} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="article" />
        <meta property="og:locale" content="en_IN" />
        <meta property="article:published_time" content={post.datePublished} />
        <meta property="article:modified_time" content={post.dateModified} />
        <meta property="article:author" content={post.author.name} />
        <meta property="og:image" content={`${SITE_CONFIG.url}/og-image.jpg`} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* Semantic Breadcrumb Navigation */}
      <nav aria-label="Breadcrumbs" className="breadcrumb-trail max-w-4xl mx-auto px-6 pt-4 pb-2">
        <ol className="flex flex-wrap items-center text-xs text-muted-foreground list-none p-0 m-0">
          <li>
            <Link to="/" className="hover:text-gold underline-offset-4 hover:underline py-1 inline-block">
              Home
            </Link>
          </li>
          <li>
            <Link to="/blog" className="hover:text-gold underline-offset-4 hover:underline py-1 inline-block">
              Blog
            </Link>
          </li>
          <li>
            <Link to={`/blog/${post.slug}`} aria-current="page" className="text-gold font-semibold truncate max-w-[200px] sm:max-w-xs py-1 inline-block">
              {post.title}
            </Link>
          </li>
        </ol>
      </nav>

      {/* Article */}
      <article className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-10 pb-8 border-b border-border">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mb-4">
            <span className="px-3 py-1 rounded-full bg-gold/10 text-gold font-semibold border border-gold/25">
              {post.category}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              Published: <time dateTime={post.datePublished}>{post.datePublished}</time>
            </span>
            <span className="flex items-center gap-1">
              Updated: <time dateTime={post.dateModified}>{post.dateModified}</time>
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" /> {post.readingTime}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center font-bold text-gold text-sm" aria-hidden="true">
              {post.author.name.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                <Link to={post.author.url.replace(SITE_CONFIG.url, "")} className="hover:text-gold transition-colors">
                  {post.author.name}
                </Link>
              </p>
              <p className="text-xs text-muted-foreground">{post.author.role}</p>
            </div>
          </div>
        </div>

        {/* Direct Answer Lead Paragraph */}
        <div className="answer-lead p-6 rounded-2xl bg-gold/10 border border-gold/25 mb-10 text-base sm:text-lg text-foreground font-medium leading-relaxed">
          {post.leadParagraph}
        </div>

        {/* Sections */}
        <div className="prose-evenza max-w-none space-y-12">
          {post.sections.map((sec) => (
            <section key={sec.id} aria-labelledby={sec.id}>
              <h2 id={sec.id} className="font-display text-2xl sm:text-3xl text-foreground mb-4 pt-4">
                {sec.heading}
              </h2>
              <p className="text-base text-foreground/85 leading-relaxed mb-6">{sec.content}</p>

              {sec.list && (
                <ul className="space-y-3 mb-6 pl-0 list-none">
                  {sec.list.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-muted-foreground text-sm sm:text-base">
                      <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sec.table && (
                <div className="overflow-x-auto my-8 border border-border rounded-xl bg-card">
                  <table className="w-full text-left text-sm text-foreground/85">
                    <caption className="sr-only">{sec.heading}</caption>
                    <thead className="bg-muted text-xs uppercase tracking-wider text-gold border-b border-border">
                      <tr>
                        {sec.table.headers.map((h, i) => (
                          <th key={i} scope="col" className="px-5 py-3 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-muted/30 transition-colors">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className={`px-5 py-3.5 ${cIdx === 0 ? "font-medium text-foreground" : "text-muted-foreground"}`}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* In-Article FAQs */}
        {post.faqs.length > 0 && (
          <section className="mt-16 pt-10 border-t border-border" aria-label="Frequently Asked Questions">
            <h2 id="faqs" className="font-display text-2xl sm:text-3xl text-foreground mb-6">
              Frequently Asked <span className="text-gold">Questions</span>
            </h2>
            <div className="space-y-4">
              {post.faqs.map((f, i) => (
                <div key={i} className="p-5 rounded-xl bg-card border border-border">
                  <h3 className="font-semibold text-foreground text-base mb-2">{f.q}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Author Bio Box (kept inside main semantic flow so extractors retain full E-E-A-T context) */}
        <section aria-labelledby="author-bio" className="mt-14 p-6 sm:p-7 rounded-2xl bg-card border border-border flex flex-col sm:flex-row gap-5 items-start">
          <div className="w-14 h-14 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center font-display text-xl text-gold shrink-0" aria-hidden="true">
            {post.author.name.split(" ").map((w) => w[0]).join("")}
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-xs uppercase tracking-widest text-gold font-semibold">Written by</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" /> Verified Leadership
              </span>
            </div>
            <h2 id="author-bio" className="font-display text-xl text-foreground mb-0.5">
              <Link to={post.author.url.replace(SITE_CONFIG.url, "")} className="hover:text-gold transition-colors">
                {post.author.name}
              </Link>
            </h2>
            <p className="text-xs text-muted-foreground mb-3">{post.author.role}</p>
            <p className="text-sm text-foreground/85 leading-relaxed mb-3">{post.author.bio}</p>
            <Link to="/about" className="inline-flex items-center gap-1 text-xs font-medium text-gold hover:underline py-1">
              Meet the Evenza Leadership Team →
            </Link>
          </div>
        </section>

        {/* Related Services */}
        {post.relatedServices.length > 0 && (
          <section className="mt-12 pt-8 border-t border-border">
            <h2 id="related-services" className="font-display text-xl text-foreground mb-4">
              Related Event Staffing Services:
            </h2>
            <div className="flex flex-wrap gap-3">
              {post.relatedServices.map((rs) => (
                <Link
                  key={rs.path}
                  to={rs.path}
                  className="px-4 py-2.5 min-h-[44px] inline-flex items-center rounded-full border border-border bg-card hover:border-gold text-foreground hover:text-gold transition-colors text-xs font-medium"
                >
                  {rs.label} →
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* In-Content CTA Box */}
        <section className="mt-16 p-8 rounded-2xl bg-card border border-gold/30 text-center relative overflow-hidden shadow-md">
          <div className="max-w-xl mx-auto">
            <h2 id="cta-hire" className="font-display text-2xl sm:text-3xl text-foreground mb-3">
              Planning an Event in <span className="text-gold">Jaipur or Rajasthan</span>?
            </h2>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Get trained event manpower, hospitality hostesses, and backstage crew backed by dedicated supervisors. Transparent quotes delivered within 2 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
                  `Hi Evenza! I read your guide "${post.title}" and would like to enquire about event manpower.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary justify-center inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp Us Now
              </a>
              <a href={`tel:${SITE_CONFIG.phoneTel}`} className="btn-secondary justify-center inline-flex items-center gap-2">
                <Phone className="w-4 h-4" aria-hidden="true" /> Call {SITE_CONFIG.phone}
              </a>
            </div>
          </div>
        </section>

        <div className="mt-12 text-center">
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-gold transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to All Guides
          </Link>
        </div>
      </article>
    </main>
  );
}
export default BlogPostPage;
