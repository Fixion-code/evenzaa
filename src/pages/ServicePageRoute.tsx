import { useParams } from "react-router-dom";
import { SEO_PAGES } from "@/lib/seo-pages";
import { ServicePageTemplate } from "./ServicePageTemplate";
import NotFound from "./NotFound";

export function ServicePageRoute({ routePath }: { routePath?: string }) {
  const params = useParams();
  const targetPath = routePath || `/${params.slug ?? ""}`;
  const page = SEO_PAGES.find((p) => p.path === targetPath);

  if (!page) {
    return <NotFound />;
  }

  return <ServicePageTemplate {...page} />;
}

export default ServicePageRoute;
