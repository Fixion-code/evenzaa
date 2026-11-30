import { Helmet } from "react-helmet-async";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Roles } from "@/components/Roles";
import { Events } from "@/components/Events";
import { Gallery } from "@/components/Gallery";
import { Coverage } from "@/components/Coverage";
import { Extras } from "@/components/AdditionalServices";
import { Founders } from "@/components/Team";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { HomeFAQ } from "@/components/HomeFAQ";
import { HomeDefinitions } from "@/components/HomeDefinitions";

const SITE = "https://evenzaa-sable.vercel.app";

export function Home() {
  const homeUrl = SITE + "/";

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${homeUrl}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
    ],
  };

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${homeUrl}#webpage`,
    url: homeUrl,
    name: "Event Manpower Agency Jaipur (2027 Staff Vendor) | Evenza",
    description: "Hire trained event manpower, hospitality teams, and volunteers in Jaipur & India for 2027 weddings, expos, concerts & corporate summits.",
    isPartOf: { "@id": `${SITE}/#website` },
    about: { "@id": `${SITE}/#organization` },
    datePublished: "2024-01-15",
    dateModified: "2026-11-29",
    breadcrumb: { "@id": `${homeUrl}#breadcrumb` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".hero-title", ".answer-lead", "#about", "#faq"],
    },
  };

  return (
    <main id="main-content">
      <Helmet>
        <title>Event Manpower Agency Jaipur (2027 Staff) | Evenza</title>
        <meta
          name="description"
          content="Hire trained event manpower, volunteers & hospitality staff in Jaipur and pan-India for 2027 weddings, corporate summits & expos. Quote in 2 hours."
        />
        <link rel="canonical" href={homeUrl} />
        <meta property="og:title" content="Event Manpower Agency Jaipur (2027 Staff) | Evenza" />
        <meta
          property="og:description"
          content="Hire trained event manpower, volunteers, and hospitality staff in Jaipur and pan-India for 2027 weddings, corporate summits, and expos."
        />
        <meta property="og:url" content={homeUrl} />
        <meta property="og:type" content="website" />
        <meta name="date" content="2024-01-15" />
        <meta name="last-modified" content="2026-11-29" />
        <script type="application/ld+json">{JSON.stringify(breadcrumbJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(webPageJsonLd)}</script>
      </Helmet>
      <Hero />
      <About />
      <Services />
      <Roles />
      <Events />
      <HomeDefinitions />
      <Gallery />
      <Coverage />
      <Extras />
      <Founders />
      <Testimonials />
      <HomeFAQ />
      <Contact />
    </main>
  );
}
