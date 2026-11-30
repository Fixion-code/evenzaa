import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Toaster } from "@/components/ui/sonner";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { FloatingContact } from "./components/FloatingContact";
import { Home } from "./pages/Home";
import NotFound from "./pages/NotFound";
import { ThemeProvider } from "./components/theme-provider";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { SEO_PAGE_PATHS } from "./lib/seo-routes";
import { SITE_CONFIG } from "./lib/siteConfig";

const AboutPage = lazy(() => import("./pages/AboutPage").then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import("./pages/ContactPage").then((m) => ({ default: m.ContactPage })));
const FAQPage = lazy(() => import("./pages/FAQPage").then((m) => ({ default: m.FAQPage })));
const JoinOurTeam = lazy(() => import("./pages/JoinOurTeam").then((m) => ({ default: m.JoinOurTeam })));
const BlogIndex = lazy(() => import("./pages/BlogIndex").then((m) => ({ default: m.BlogIndex })));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage").then((m) => ({ default: m.BlogPostPage })));
const Volunteers = lazy(() => import("./pages/Volunteers").then((m) => ({ default: m.Volunteers })));
const Portfolio = lazy(() => import("./pages/Portfolio").then((m) => ({ default: m.Portfolio })));
const CaseStudies = lazy(() => import("./pages/CaseStudies").then((m) => ({ default: m.CaseStudies })));
const CaseStudyTemplate = lazy(() => import("./pages/CaseStudyTemplate").then((m) => ({ default: m.CaseStudyTemplate })));
const Links = lazy(() => import("./pages/Links").then((m) => ({ default: m.Links })));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy").then((m) => ({ default: m.PrivacyPolicy })));
const Terms = lazy(() => import("./pages/Terms").then((m) => ({ default: m.Terms })));
const ServicePageRoute = lazy(() => import("./pages/ServicePageRoute"));

function RouteFallback() {
  return <div className="min-h-screen-dvh pt-24 bg-background" aria-hidden="true" />;
}

/** Handles both cross-page /#section hash scrolling and scroll-to-top on SPA navigation. */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const attemptScroll = (tries = 0) => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        if (tries < 6) {
          setTimeout(() => attemptScroll(tries + 1), 80);
        }
      };
      attemptScroll();
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export function AppContent() {
  const location = useLocation();
  const isLinksPage = location.pathname === "/links" || location.pathname === "/links/";

  return (
    <div className="min-h-screen-dvh bg-background text-foreground">
      <ScrollManager />
      <Helmet>
        <meta property="og:locale" content="en_IN" />
        <meta property="og:site_name" content="Evenza" />
        <meta property="og:image" content={`${SITE_CONFIG.url}/og-image.jpg`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Evenza — India's event manpower and hospitality staffing company" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@evenzaevent" />
        <meta name="twitter:image" content={`${SITE_CONFIG.url}/og-image.jpg`} />
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
      </Helmet>
      <Toaster position="top-center" />
      {!isLinksPage && <FloatingContact />}
      {!isLinksPage && <Nav />}
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/join-our-team" element={<JoinOurTeam />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/volunteers" element={<Volunteers />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/case-studies/:slug" element={<CaseStudyTemplate />} />
          <Route path="/links" element={<Links />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          {SEO_PAGE_PATHS.map((routePath) => (
            <Route
              key={routePath}
              path={routePath}
              element={<ServicePageRoute routePath={routePath} />}
            />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      {!isLinksPage && <Footer />}
    </div>
  );
}

function ClientTelemetry() {
  const [enableVercel, setEnableVercel] = useState(false);

  useEffect(() => {
    const host = window.location.hostname;
    // Avoid /_vercel/* 404 console noise when previewing locally outside Vercel edge
    if (
      host.endsWith(".vercel.app") ||
      import.meta.env.VITE_ENABLE_VERCEL_TELEMETRY === "true"
    ) {
      setEnableVercel(true);
    }
  }, []);

  if (!enableVercel) return null;
  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="evenza-theme">
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AppContent />
        <ClientTelemetry />
      </BrowserRouter>
    </ThemeProvider>
  );
}
