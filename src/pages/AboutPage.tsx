import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ShieldCheck, Users, Award, MapPin, Phone, Mail, Linkedin, Instagram, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export function AboutPage() {
  const url = `${siteConfig.SITE_URL}/about`;

  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${url}#webpage`,
        "url": url,
        "name": "About Evenza Hospitality Services — Jaipur's Event Manpower Company",
        "description": "Evenza Hospitality Services, a brand of Shree Ji Company Pvt. Ltd., founded by Shlok Aggarwal and Stuti Shukla. Providing trained event manpower, hospitality staff, and event crew across Jaipur, Rajasthan, and India.",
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
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${siteConfig.SITE_URL}/` },
          { "@type": "ListItem", "position": 2, "name": "About Us", "item": url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Who runs Evenza Hospitality Services?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Evenza Hospitality Services is a brand of Shree Ji Company Pvt. Ltd., founded in Jaipur by Shlok Aggarwal (Founder & Director) and Stuti Shukla (Co-Founder & Operations Lead).",
            },
          },
          {
            "@type": "Question",
            "name": "Does Evenza deploy its own trained manpower or subcontract to brokers?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Evenza recruits, verifies IDs, grooms, briefs, and supervises its own roster directly without casual labour brokers, providing on-site supervisors for every team of 5 or more.",
            },
          },
          {
            "@type": "Question",
            "name": "Can we book Evenza as an event manpower vendor for 2027 weddings and summits?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Evenza accepts advance 2027 bookings across Jaipur, Udaipur, Jodhpur, Delhi NCR, Mumbai, and 30+ Indian cities with GST billing under Shree Ji Company Pvt. Ltd.",
            },
          },
        ],
      },
    ],
  };

  return (
    <main id="main-content" className="pt-24 min-h-screen-dvh bg-background">
      <Helmet>
        <title>About Evenza — Event Manpower Company in Jaipur | Shree Ji</title>
        <meta
          name="description"
          content="Meet Shlok Aggarwal & Stuti Shukla, founders of Evenza Hospitality Services (Shree Ji Company Pvt. Ltd.) — Jaipur's trusted event manpower agency for 2027."
        />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="date" content="2024-01-15" />
        <meta name="last-modified" content="2026-11-30" />
        <link rel="canonical" href={url} />
        <meta property="og:title" content="About Evenza | Event Manpower Agency Jaipur" />
        <meta property="og:description" content="Discover the faces behind Evenza — professional event manpower, hospitality staff, and volunteer management across India." />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(aboutJsonLd)}</script>
      </Helmet>

      {/* Semantic Breadcrumb Navigation */}
      <nav aria-label="Breadcrumbs" className="breadcrumb-trail max-w-5xl mx-auto px-6 pt-4 pb-2">
        <ol className="flex flex-wrap items-center text-xs text-muted-foreground list-none p-0 m-0">
          <li>
            <Link to="/" className="hover:text-gold underline-offset-4 hover:underline py-1 inline-block">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" aria-current="page" className="text-gold font-semibold py-1 inline-block">
              About Us
            </Link>
          </li>
        </ol>
      </nav>

      {/* Hero Section — Immediately Visible in SSR */}
      <section className="py-12 md:py-18 border-b border-border">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold mb-3 block">
              Our Story &amp; Leadership
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-foreground mb-6 leading-tight">
              About <span className="text-gold italic">Evenza Hospitality</span>
            </h1>
            <p className="text-xs text-muted-foreground mb-4">
              <time dateTime="2026-11-30">Updated 30 November 2026</time> · Shree Ji Company Pvt. Ltd.
            </p>
            <p className="answer-lead text-lg text-muted-foreground leading-relaxed">
              Evenza Hospitality Services is a venture of <strong className="text-foreground">Shree Ji Company Pvt. Ltd.</strong>,
              headquartered at Choti Chaupad, Jaipur, Rajasthan. Born from the reality that event planners and families struggled with
              unreliable temporary labor, Evenza delivers background-verified hospitality and event manpower backed by founder accountability.
            </p>
          </div>
        </div>
      </section>

      {/* Core Mission & Philosophy */}
      <section className="py-16 md:py-20 bg-card/30">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-3xl text-foreground mb-6">
              We Don&apos;t Outsource. <span className="text-gold italic">We Train, Deploy &amp; Supervise.</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-sm sm:text-base">
              <p>
                In the event industry, temporary manpower is often treated as an afterthought — brokered through casual labor contractors with zero grooming, background checks, or role clarity.
              </p>
              <p>
                At Evenza, every deployment operates on a fundamentally different standard. Our staff are vetted, identity-verified, and put through rigorous grooming protocols before they step foot on an event floor.
              </p>
              <p>
                Whether managing a 1,000-guest royal wedding at Rambagh Palace or handling digital QR registrations for 2,000 delegates at JECC, an Evenza supervisor is always stationed on site to coordinate show flow and maintain accountability.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="card p-5">
              <ShieldCheck className="w-8 h-8 text-gold mb-3" />
              <h3 className="font-display text-lg text-foreground mb-1">Vetted &amp; Verified</h3>
              <p className="text-xs text-muted-foreground">Comprehensive ID verification and background checks for complete peace of mind.</p>
            </div>
            <div className="card p-5">
              <Users className="w-8 h-8 text-gold mb-3" />
              <h3 className="font-display text-lg text-foreground mb-1">Dedicated Supervisors</h3>
              <p className="text-xs text-muted-foreground">Every deployment of 8+ staff includes a seasoned team leader on site.</p>
            </div>
            <div className="card p-5">
              <Award className="w-8 h-8 text-gold mb-3" />
              <h3 className="font-display text-lg text-foreground mb-1">Professional Grooming</h3>
              <p className="text-xs text-muted-foreground">Crisp formal uniforms, grooming standards, and polite etiquette training.</p>
            </div>
            <div className="card p-5">
              <MapPin className="w-8 h-8 text-gold mb-3" />
              <h3 className="font-display text-lg text-foreground mb-1">Pan-India Reach</h3>
              <p className="text-xs text-muted-foreground">Jaipur based with proven deployment capacity across Rajasthan and 30+ Indian cities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-widest text-gold font-semibold mb-2 block">
              Founders &amp; Leadership
            </span>
            <h2 className="font-display text-3xl md:text-4xl text-foreground">
              Spearheaded by Industry Veterans
            </h2>
            <p className="text-muted-foreground text-sm mt-3">
              Direct founder accountability on every event. You have a direct line to our executive team.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Shlok Aggarwal — TODO_OWNER: replace monogram with public/shlok-aggarwal.webp headshot */}
            <article id="shlok" className="card p-6 text-center">
              <div className="w-24 h-24 rounded-full bg-gold/10 mx-auto mb-4 border-2 border-gold/40 flex items-center justify-center font-display text-3xl text-gold">
                SA
              </div>
              <h3 className="font-display text-xl text-foreground">{siteConfig.founders[0].name}</h3>
              <p className="text-xs text-gold uppercase tracking-wider mt-0.5 mb-3">{siteConfig.founders[0].jobTitle}</p>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                {siteConfig.founders[0].bio}
              </p>
              <div className="flex flex-wrap justify-center gap-1.5 mb-4">
                {siteConfig.founders[0].expertise.map((item) => (
                  <span key={item} className="text-[10px] px-2.5 py-0.5 rounded-full bg-gold/10 text-gold border border-gold/20">
                    {item}
                  </span>
                ))}
              </div>
              <a
                href={siteConfig.founders[0].profileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-gold hover:underline"
              >
                <Linkedin className="w-3.5 h-3.5" /> LinkedIn Profile
              </a>
            </article>

            {/* Stuti Shukla — TODO_OWNER: replace monogram with public/stuti-shukla.webp headshot */}
            <article id="stuti" className="card p-6 text-center">
              <div className="w-24 h-24 rounded-full bg-gold/10 mx-auto mb-4 border-2 border-gold/40 flex items-center justify-center font-display text-3xl text-gold">
                SS
              </div>
              <h3 className="font-display text-xl text-foreground">{siteConfig.founders[1].name}</h3>
              <p className="text-xs text-gold uppercase tracking-wider mt-0.5 mb-3">{siteConfig.founders[1].jobTitle}</p>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                {siteConfig.founders[1].bio}
              </p>
              <div className="flex flex-wrap justify-center gap-1.5 mb-4">
                {siteConfig.founders[1].expertise.map((item) => (
                  <span key={item} className="text-[10px] px-2.5 py-0.5 rounded-full bg-gold/10 text-gold border border-gold/20">
                    {item}
                  </span>
                ))}
              </div>
              <a
                href={siteConfig.founders[1].profileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-gold hover:underline"
              >
                <Instagram className="w-3.5 h-3.5" /> Instagram Channel
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* About FAQs */}
      <section className="py-12 border-t border-border bg-card/30">
        <div className="max-w-3xl mx-auto px-6">
          <h2 id="about-faqs" className="font-display text-2xl text-foreground text-center mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div className="card p-5">
              <h3 className="font-semibold text-foreground text-sm mb-1.5">Who runs Evenza Hospitality Services?</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">Evenza Hospitality Services is a brand of Shree Ji Company Pvt. Ltd., founded in Jaipur by Shlok Aggarwal (Founder &amp; Director) and Stuti Shukla (Co-Founder &amp; Operations Lead).</p>
            </div>
            <div className="card p-5">
              <h3 className="font-semibold text-foreground text-sm mb-1.5">Does Evenza deploy its own trained manpower or subcontract to brokers?</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">Evenza recruits, verifies IDs, grooms, briefs, and supervises its own roster directly without casual labour brokers, providing on-site supervisors for bookings of 8 or more crew.</p>
            </div>
            <div className="card p-5">
              <h3 className="font-semibold text-foreground text-sm mb-1.5">Can we book Evenza as an event manpower vendor for 2027 weddings and summits?</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">Yes. Evenza accepts advance 2027 bookings across Jaipur, Udaipur, Jodhpur, Delhi NCR, Mumbai, and 30+ Indian cities with GST billing under Shree Ji Company Pvt. Ltd.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Registration & Contact Block */}
      <section className="py-14 border-t border-border bg-card/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-2xl text-foreground mb-3">Company Details &amp; Registration</h2>
          <p className="text-muted-foreground text-sm mb-6">
            <strong>Evenza Hospitality Services</strong> is a registered brand operating under <strong>Shree Ji Company Pvt. Ltd.</strong>
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-gold" aria-hidden="true" /> Choti Chaupad, Jaipur, Rajasthan 302002</span>
            <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-gold" aria-hidden="true" /> +91 91617 10849</span>
            <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-gold" aria-hidden="true" /> indiaevenza@gmail.com</span>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-primary rounded-full text-xs uppercase tracking-wider font-semibold px-6">
              Request Staffing Quote
            </Link>
            <Link to="/portfolio" className="btn-secondary rounded-full text-xs uppercase tracking-wider font-semibold px-6">
              View Event Portfolio
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
