import { PassThrough } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { ThemeProvider } from "./components/theme-provider";
import { AppContent } from "./App";
import { SEO_PAGE_PATHS } from "./lib/seo-routes";
import { BLOG_POSTS } from "./lib/blog-data";
import { CASE_STUDIES } from "./lib/case-studies";
import { SITE_CONFIG } from "./lib/siteConfig";

export { SEO_PAGE_PATHS, BLOG_POSTS, CASE_STUDIES, SITE_CONFIG };

export interface RenderResult {
  html: string;
  helmet: HelmetServerState;
}

export function render(url: string): Promise<RenderResult> {
  return new Promise((resolve, reject) => {
    const helmetContext: { helmet?: HelmetServerState } = {};
    const chunks: Buffer[] = [];
    const stream = new PassThrough();

    stream.on("data", (chunk: Buffer) => chunks.push(chunk));
    stream.on("end", () => {
      if (!helmetContext.helmet) {
        reject(new Error(`Helmet context not populated for route ${url}`));
        return;
      }
      resolve({
        html: Buffer.concat(chunks).toString("utf8"),
        helmet: helmetContext.helmet,
      });
    });
    stream.on("error", reject);

    const { pipe, abort } = renderToPipeableStream(
      <HelmetProvider context={helmetContext}>
        <ThemeProvider defaultTheme="light" storageKey="evenza-theme">
          <StaticRouter location={url}>
            <AppContent />
          </StaticRouter>
        </ThemeProvider>
      </HelmetProvider>,
      {
        onAllReady() {
          pipe(stream);
        },
        onShellError(err) {
          reject(err);
        },
        onError(err) {
          // Non-fatal warnings logged only if unexpected
          console.error(`SSR warning on ${url}:`, err);
        },
      }
    );

    // Safety timeout
    setTimeout(() => abort(), 15000).unref();
  });
}
