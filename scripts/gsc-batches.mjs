import fs from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");

function loadTsModule(filePath) {
  const src = fs.readFileSync(filePath, "utf8");
  const transpiled = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const mod = { exports: {} };
  const customRequire = (id) => {
    if (id === "./siteConfig") return loadTsModule("src/lib/siteConfig.ts");
    return require(id);
  };
  new Function("exports", "require", "module", transpiled)(mod.exports, customRequire, mod);
  return mod.exports;
}

const { SITE_CONFIG } = loadTsModule("src/lib/siteConfig.ts");
const { SEO_PAGE_PATHS } = loadTsModule("src/lib/seo-routes.ts");
const { BLOG_POSTS } = loadTsModule("src/lib/blog-data.ts");
const { CASE_STUDIES } = loadTsModule("src/lib/case-studies.ts");

const BASE = SITE_CONFIG.url.replace(/\/+$/, "");

const INDEXABLE_STATIC = [
  "/",
  "/about",
  "/contact",
  "/faq",
  "/portfolio",
  "/case-studies",
  "/blog",
  "/volunteers",
  "/join-our-team",
  "/privacy-policy",
  "/terms",
];

const allUrls = [
  ...new Set([
    ...INDEXABLE_STATIC.map((p) => (p === "/" ? `${BASE}/` : `${BASE}${p}`)),
    ...CASE_STUDIES.map((c) => `${BASE}/case-studies/${c.slug}`),
    ...BLOG_POSTS.map((b) => `${BASE}/blog/${b.slug}`),
    ...SEO_PAGE_PATHS.map((p) => `${BASE}${p}`),
  ]),
];

// mcp-gsc inspect_url_batch accepts up to 10 URLs per batch cleanly without rate spikes
const BATCH_SIZE = 10;
const batches = [];
for (let i = 0; i < allUrls.length; i += BATCH_SIZE) {
  batches.push({
    batchNumber: batches.length + 1,
    siteUrl: `${BASE}/`,
    urls: allUrls.slice(i, i + BATCH_SIZE),
  });
}

const args = process.argv.slice(2);
const keyIdx = args.indexOf("--indexnow-key");

if (keyIdx !== -1) {
  const key = args[keyIdx + 1];
  if (!key) {
    console.error("Missing value after --indexnow-key");
    process.exit(1);
  }
  const payload = {
    host: new URL(BASE).host,
    key,
    keyLocation: `${BASE}/${key}.txt`,
    urlList: allUrls,
  };
  console.log(JSON.stringify(payload, null, 2));
} else if (args.includes("--json")) {
  console.log(
    JSON.stringify(
      {
        siteUrl: `${BASE}/`,
        totalUrls: allUrls.length,
        batchSize: BATCH_SIZE,
        totalBatches: batches.length,
        cannibalizationAuditRegex:
          "(jaipur|hospitality|wedding|corporate|volunteer|2027|vendor|manpower)",
        batches,
      },
      null,
      2
    )
  );
} else {
  console.log(`Evenza GSC URL Inspection Batches (${allUrls.length} URLs in ${batches.length} batches):`);
  for (const b of batches) {
    console.log(`\n[Batch ${b.batchNumber}/${batches.length}] (${b.urls.length} URLs)`);
    for (const u of b.urls) console.log(`  ${u}`);
  }
}
