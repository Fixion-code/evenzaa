import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const DIST_DIR = path.resolve("dist");
const SSR_ENTRY = path.resolve("dist-ssr/entry-server.js");

if (!fs.existsSync(SSR_ENTRY)) {
  throw new Error(`Missing SSR bundle at ${SSR_ENTRY}. Run vite build --ssr first.`);
}

const template = fs.readFileSync(path.join(DIST_DIR, "index.html"), "utf8");
const ssr = await import(pathToFileURL(SSR_ENTRY).href);
const { render, SEO_PAGE_PATHS, BLOG_POSTS, CASE_STUDIES } = ssr;

const STATIC_ROUTES = [
  "/",
  "/about",
  "/contact",
  "/faq",
  "/portfolio",
  "/case-studies",
  "/blog",
  "/volunteers",
  "/join-our-team",
  "/links",
  "/privacy-policy",
  "/terms",
];

const routes = [
  ...new Set([
    ...STATIC_ROUTES,
    ...CASE_STUDIES.map((c) => `/case-studies/${c.slug}`),
    ...BLOG_POSTS.map((b) => `/blog/${b.slug}`),
    ...SEO_PAGE_PATHS,
    "/404",
  ]),
];

// Remove pre-existing data-rh="true" tags inside template <head> so Helmet output replaces them 1:1
function stripHelmetPlaceholders(htmlTemplate) {
  return htmlTemplate
    .replace(/<title[^>]*data-rh="true"[^>]*>[\s\S]*?<\/title>\s*/gi, "")
    .replace(/<(?:meta|link)\b[^>]*data-rh="true"[^>]*\/?>\s*/gi, "");
}

const cleanTemplate = stripHelmetPlaceholders(template);

let errors = 0;
let count = 0;

for (const route of routes) {
  const { html: appHtml, helmet } = await render(route);

  const headTags = [
    helmet.title.toString(),
    helmet.meta.toString(),
    helmet.link.toString(),
    helmet.script.toString(),
  ]
    .filter(Boolean)
    .join("\n  ");

  // Basic SSR sanity validation
  const h1Count = (appHtml.match(/<h1\b/gi) || []).length;
  if (h1Count !== 1) {
    console.error(`ERROR: Route ${route} rendered ${h1Count} <h1> elements!`);
    errors++;
  }
  if (!headTags.includes("<title")) {
    console.error(`ERROR: Route ${route} missing <title>!`);
    errors++;
  }
  if (route !== "/404" && !headTags.includes('rel="canonical"')) {
    console.error(`ERROR: Route ${route} missing canonical <link>!`);
    errors++;
  }
  if (appHtml.includes('id="home-h1"') && appHtml.includes("0+ Events")) {
    console.error("ERROR: Homepage stats hydrated to 0 in SSR HTML!");
    errors++;
  }

  let outHtml = cleanTemplate.replace(
    "</head>",
    () => `  ${headTags}\n</head>`
  );

  // Replace pre-rendered container using explicit comment markers
  if (!/<!-- SSR_ROOT_START -->[\s\S]*?<!-- SSR_ROOT_END -->/.test(outHtml)) {
    throw new Error("Could not locate SSR_ROOT_START / SSR_ROOT_END markers in dist/index.html");
  }
  outHtml = outHtml.replace(
    /<!-- SSR_ROOT_START -->[\s\S]*?<!-- SSR_ROOT_END -->/,
    () => `<div id="root" data-prerendered="true">${appHtml}</div>`
  );

  let outPath;
  if (route === "/") {
    outPath = path.join(DIST_DIR, "index.html");
  } else if (route === "/404") {
    outPath = path.join(DIST_DIR, "404.html");
  } else {
    const cleanSlug = route.replace(/^\/+/, "");
    outPath = path.join(DIST_DIR, `${cleanSlug}.html`);
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, outHtml, "utf8");
  count++;
}

// Clean up temporary SSR bundle output
fs.rmSync(path.resolve("dist-ssr"), { recursive: true, force: true });

if (errors > 0) {
  console.error(`Prerendering completed with ${errors} validation error(s).`);
  process.exit(1);
}

console.log(`Successfully pre-rendered ${count} routes into static HTML inside dist/`);
