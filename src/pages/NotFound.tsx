import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation } from "react-router-dom";
import { Home, ArrowRight } from "lucide-react";

export default function NotFound() {
  const { pathname } = useLocation();
  const [clientPath, setClientPath] = useState<string | null>(null);
  const SITE = "https://evenzaa-sable.vercel.app";

  useEffect(() => {
    setClientPath(pathname);
  }, [pathname]);

  return (
    <main id="main-content" className="min-h-screen-dvh flex items-center justify-center bg-background px-6 pt-24">
      <Helmet>
        <title>404 Page Not Found | Evenza Hospitality Services</title>
        <meta name="description" content="The requested page could not be found on Evenza Hospitality Services. Explore event manpower, wedding hospitality, and staffing services in Jaipur and India." />
        <meta name="robots" content="noindex, nofollow" />
        <meta property="og:title" content="404 Page Not Found | Evenza Hospitality Services" />
        <meta property="og:description" content="Requested page not found on Evenza Hospitality Services." />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="text-center max-w-lg">
        <div className="font-display text-[10rem] leading-none text-gold/10 select-none font-bold">
          404
        </div>
        <h1 className="font-display text-3xl md:text-4xl text-foreground mb-4 -mt-8">
          Page Not Found
        </h1>
        <p className="text-muted-foreground mb-3 leading-relaxed">
          {clientPath ? (
            <>
              The page{" "}
              <code className="text-xs bg-card px-2 py-0.5 rounded border border-border">
                {clientPath}
              </code>{" "}
              doesn&apos;t exist or may have been moved.
            </>
          ) : (
            "The page you requested doesn't exist or may have been moved."
          )}
        </p>
        <p className="text-muted-foreground/60 text-sm mb-10">
          Looking for event manpower or hospitality staff? Head back to the homepage. +91 91617 10849
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/" className="btn-primary justify-center">
            <Home className="w-4 h-4 mr-2" /> Back to Home
          </Link>
          <Link to="/event-manpower-jaipur" className="btn-secondary justify-center">
            Event Manpower Jaipur <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    </main>
  );
}
