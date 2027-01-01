// Build-time pre-render: after `vite build`, write a static HTML file for every
// indexable route in English, Traditional Chinese (/zh/...) and Simplified Chinese
// (/zh-cn/..., the Traditional text converted with OpenCC "twp" at build time), each with
// its own <title>, description, canonical, hreflang alternates and (for articles) the full
// article text, plus a sitemap.xml. The SPA still boots on top of it.
import fs from "node:fs";
import path from "node:path";
import type { Plugin, ResolvedConfig } from "vite";
import { seoRoutes } from "../src/lib/seoRoutes";
import { aiTeamTranslations } from "../src/lib/aiTeamTranslations";
import { articles, localizeArticle } from "../src/lib/articles";
import { HREFLANG, variantPrefix, type Lang, type Variant } from "../src/lib/locale";
import { Converter } from "opencc-js/t2cn";

// Traditional (Taiwan wording) -> Simplified, same dictionary the browser uses on /zh-cn/.
const hansConvert = Converter({ from: "twp", to: "cn" });
const toHans = (s: string) => hansConvert(s);
const SITE = "https://bluluma.com";
const DEFAULT_IMAGE = `${SITE}/og/bluluma-og.jpg`;
const CMS_URL = "https://uzdjwpkgldzhnoxjeyrw.supabase.co";
const CMS_KEY = "sb_publishable_ifsg2zxajGqu19GsJ2X4RQ_KHBHGIvi"; // public, read-only (RLS)

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const localPath = (p: string, v: Variant) => {
  const prefix = variantPrefix(v);
  return prefix ? (p === "/" ? prefix : `${prefix}${p}`) : p;
};
const abs = (p: string, v: Variant) => `${SITE}${localPath(p, v)}`;

interface Page {
  path: string; // language-neutral path, e.g. /insights/foo
  lang: Variant;
  title: string;
  description: string;
  body: string; // HTML placed inside #root until React mounts
  image?: string; // absolute URL for og:image / twitter:image
  images?: string[]; // extra photos on the page, for the image sitemap
  jsonLd?: object[];
  priority?: number;
  lastmod?: string;
  enOnly?: boolean; // no Chinese twin: no zh hreflang
  ssr?: boolean; // render the React page into the static HTML
}

const setTag = (html: string, re: RegExp, tag: string) =>
  re.test(html) ? html.replace(re, tag) : html.replace("</head>", `  ${tag}\n</head>`);

/** Chinese pages load their own Chinese fonts. English pages load none: the few 中文 labels use system fonts. */
const zhFonts = (lang: Variant) => {
  if (lang === "en") return "";
  const r = lang === "zh-cn" ? "SC" : "TC";
  const href = `https://fonts.googleapis.com/css2?family=Noto+Sans+${r}:wght@400;500;600;700;800&family=Noto+Serif+${r}:wght@700&display=swap`;
  return `<link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="${href}" media="print" onload="this.media='all'" />
    <noscript><link rel="stylesheet" href="${href}" /></noscript>`;
};

function renderPage(template: string, p: Page) {
  const t = esc(p.title);
  const d = esc(p.description);
  let html = template.replace(/<html lang="[^"]*">/, `<html lang="${HREFLANG[p.lang]}">`);
  html = html.replace("<!-- zh-fonts -->", zhFonts(p.lang));
  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${t}</title>`);
  html = setTag(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${d}">`);
  html = setTag(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${t}">`);
  html = setTag(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${d}">`);
  html = setTag(html, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${t}">`);
  html = setTag(html, /<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${d}">`);
  html = setTag(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${abs(p.path, p.lang)}" />`);
  html = setTag(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${abs(p.path, p.lang)}" />`);
  const img = esc(p.image ?? DEFAULT_IMAGE);
  html = setTag(html, /<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${img}">`);
  html = setTag(html, /<meta name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${img}">`);
  if (p.jsonLd?.length) {
    const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": p.jsonLd }).replace(/</g, "\\u003c");
    html = html.replace("</head>", `    <script type="application/ld+json">${ld}</script>\n  </head>`);
  }
  const alternates = [
    `<link rel="alternate" hreflang="${HREFLANG.en}" href="${abs(p.path, "en")}" />`,
    ...(p.enOnly ? [] : [
      `<link rel="alternate" hreflang="${HREFLANG.zh}" href="${abs(p.path, "zh")}" />`,
      `<link rel="alternate" hreflang="${HREFLANG["zh-cn"]}" href="${abs(p.path, "zh-cn")}" />`,
    ]),
    `<link rel="alternate" hreflang="x-default" href="${abs(p.path, "en")}" />`,
    `<meta property="og:locale" content="${p.lang === "zh-cn" ? "zh_CN" : p.lang === "zh" ? "zh_TW" : "en_CA"}" />`,
  ].join("\n    ");
  html = html.replace("</head>", `    ${alternates}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${p.body}</div>`);
  return html;
}

/** [anchor](/path) in article text -> a real link in the fallback HTML. */
const linkify = (escaped: string) => escaped.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a href="$2">$1</a>');

function articleBody(content: string) {
  return content
    .replace(/\*\*/g, "")
    .split(/\n{2,}/)
    .map((para) => {
      const lines = para.trim().split("\n");
      if (lines.every((l) => l.trim().startsWith("-"))) {
        return `<ul>${lines.map((l) => `<li>${linkify(esc(l.replace(/^\s*-\s*/, "")))}</li>`).join("")}</ul>`;
      }
      return `<p>${linkify(esc(para.trim()))}</p>`;
    })
    .join("");
}

const crumbs = (lang: Variant, items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path, lang) })),
});

/** Homepage intro film (src/components/IntroFilm.tsx). */
const introFilm = (lang: Lang) => ({
  "@type": "VideoObject",
  name: lang === "zh" ? "Bluluma：你專心做生意，其他交給我們" : "Bluluma: you run the business, we run the rest",
  description: lang === "zh" ? "49 秒看懂 Bluluma 怎麼用 AI 團隊幫小公司接電話、排預約、寄發票、跟進客人。" : "In 49 seconds: how Bluluma's AI team answers calls, books clients, sends invoices and follows up for small businesses.",
  thumbnailUrl: [`${SITE}/video/bluluma-ai-business-systems-intro-poster.webp`],
  contentUrl: `${SITE}/video/bluluma-ai-business-systems-intro-1080.mp4`,
  uploadDate: "2026-12-19T12:00:00-08:00",
  duration: "PT49S",
  inLanguage: "en",
  publisher: { "@id": `${SITE}/#organization` },
});

function collectPages(assetImage: (slug: string) => string | undefined): Page[] {
  const pages: Page[] = [];
  for (const lang of ["en", "zh"] as Lang[]) {
    for (const r of seoRoutes) {
      const m = r[lang];
      pages.push({ path: r.path, lang, title: m.title, description: m.description, body: "", lastmod: r.updated, ...(r.path === "/" ? { jsonLd: [introFilm(lang)] } : {}) });
    }
    for (const raw of articles) {
      if (lang === "zh" && raw.enOnly) continue;
      const a = localizeArticle(raw, lang);
      const path = `/insights/${a.slug}`;
      const image = assetImage(a.slug);
      pages.push({
        path,
        lang,
        title: a.seoTitle,
        description: a.metaDescription,
        image,
        lastmod: a.date,
        enOnly: a.enOnly,
        jsonLd: [
          {
            "@type": "BlogPosting",
            headline: a.title,
            description: a.metaDescription,
            datePublished: a.date,
            dateModified: a.date,
            inLanguage: HREFLANG[lang],
            mainEntityOfPage: abs(path, lang),
            ...(image ? { image } : {}),
            author: { "@id": `${SITE}/#organization` },
            publisher: { "@id": `${SITE}/#organization` },
          },
          ...(a.video ? [{
            "@type": "VideoObject",
            name: a.video.label,
            description: a.metaDescription,
            thumbnailUrl: [`${SITE}${a.video.src}-poster.webp`],
            contentUrl: `${SITE}${a.video.src}-1080.mp4`,
            uploadDate: a.video.uploadDate,
            duration: a.video.duration,
            inLanguage: "en",
            publisher: { "@id": `${SITE}/#organization` },
          }] : []),
          crumbs(lang, [
            { name: lang === "zh" ? "首頁" : "Home", path: "/" },
            { name: lang === "zh" ? "文章" : "Insights", path: "/insights" },
            { name: a.title, path },
          ]),
        ],
        body: `<main><article><h1>${esc(a.title)}</h1><p>${esc(a.excerpt)}</p>${articleBody(a.content)}</article></main>`,
      });
    }
  }
  return pages;
}

/** Convert Traditional page text to Simplified; keeps the language switcher's own labels. */
const hansHtml = (html: string) => toHans(html).replace('aria-label="繁体中文"', 'aria-label="繁體中文"');

/** /zh-cn/ twin of every Traditional page: same text run through OpenCC, own URL, own canonical. */
function hansPages(pages: Page[]): Page[] {
  const toCn = (s: string) => s.replace(/https:\/\/bluluma\.com\/zh(?![-\w])/g, `${SITE}/zh-cn`);
  return pages
    .filter((p) => p.lang === "zh")
    .map((p) => ({
      ...p,
      lang: "zh-cn" as Variant,
      title: toHans(p.title),
      description: toHans(p.description),
      body: p.body ? hansHtml(p.body).replace(/href="\/zh(?=[\/"#?])/g, 'href="/zh-cn') : "",
      jsonLd: p.jsonLd && JSON.parse(toCn(toHans(JSON.stringify(p.jsonLd))).replace(/"zh-Hant"/g, '"zh-Hans"')),
    }));
}

/** Hand-built static pages in public/ (static-pages/ holds their builders). English + Traditional Chinese only. */
const STATIC_PAGES = ["/trades/", "/trades/architects/", "/trades/plumbing/", "/trades/electrical/", "/trades/kitchen-cabinets/", "/trades/hvac/", "/solo-compare/"];
const staticUrls = () =>
  STATIC_PAGES.flatMap((p) =>
    ["", "/zh"].map(
      (v) => `  <url>\n    <loc>${SITE}${v}${p}</loc>\n    <xhtml:link rel="alternate" hreflang="en" href="${SITE}${p}"/>\n    <xhtml:link rel="alternate" hreflang="zh-Hant" href="${SITE}/zh${p}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${p}"/>\n    <priority>0.6</priority>\n  </url>`,
    ),
  );

function sitemap(pages: Page[]) {
  const prio = new Map(seoRoutes.map((r) => [r.path, r.priority]));
  const urls = pages.map((p) => {
    const lastmod = p.lastmod;
    const priority = p.priority ?? prio.get(p.path) ?? 0.6;
    return [
      "  <url>",
      `    <loc>${abs(p.path, p.lang)}</loc>`,
      `    <xhtml:link rel="alternate" hreflang="${HREFLANG.en}" href="${abs(p.path, "en")}"/>`,
      p.enOnly ? "" : `    <xhtml:link rel="alternate" hreflang="${HREFLANG.zh}" href="${abs(p.path, "zh")}"/>`,
      p.enOnly ? "" : `    <xhtml:link rel="alternate" hreflang="${HREFLANG["zh-cn"]}" href="${abs(p.path, "zh-cn")}"/>`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(p.path, "en")}"/>`,
      lastmod ? `    <lastmod>${lastmod}</lastmod>` : "",
      `    <priority>${priority.toFixed(1)}</priority>`,
      ...[...new Set([p.image, ...(p.images ?? [])].filter((x): x is string => !!x && /^https?:/.test(x)))].map(
        (src) => `    <image:image><image:loc>${esc(src)}</image:loc></image:image>`,
      ),
      "  </url>",
    ].filter(Boolean).join("\n");
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${[...urls, ...staticUrls()].join("\n")}\n</urlset>\n`;
}

/* ---------------- Portfolio (from the central CMS at build time) ---------------- */

interface FeedRow {
  title: string;
  slug: string;
  excerpt: string | null;
  featured_image_url: string | null;
  homepage_full_url: string | null;
  services: string[] | null;
  categories: string[] | null;
  categories_zh: string[] | null;
  publish_date: string | null;
  live_url: string | null;
}

const SERVICE_ZH: Record<string, string> = {
  "Website Design": "網站設計",
  "Logo Design": "Logo 設計",
  Branding: "品牌設計",
  "Marketing Materials": "行銷物料",
};
const catSlug = (name: string) =>
  name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

async function fetchPortfolio(): Promise<FeedRow[]> {
  // Local testing hook: PRERENDER_PORTFOLIO_FILE=rows.json npm run build
  const file = process.env.PRERENDER_PORTFOLIO_FILE;
  if (file) return JSON.parse(fs.readFileSync(file, "utf8")) as FeedRow[];
  const cols = "title,slug,excerpt,featured_image_url,homepage_full_url,services,categories,categories_zh,publish_date,live_url";
  const url = `${CMS_URL}/rest/v1/portfolio_feed?select=${cols}&show_on=cs.%7Bbluluma%7D&order=sort_order.asc.nullslast,publish_date.desc.nullslast`;
  const res = await fetch(url, { headers: { apikey: CMS_KEY, Authorization: `Bearer ${CMS_KEY}` }, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`portfolio_feed ${res.status}`);
  return (await res.json()) as FeedRow[];
}

/** Smallest page size in src/pages/Work.tsx (phones), so every page number any screen links to exists. */
const PORTFOLIO_PER_PAGE = 20;

/** /portfolio/page/N and /portfolio/<category>/page/N, from page 2. Titles match src/pages/Work.tsx. */
function paginationPages(lang: Lang, base: string, rows: FeedRow[], name?: string): Page[] {
  const zh = lang === "zh";
  const pages: Page[] = [];
  for (let n = 2; n <= Math.ceil(rows.length / PORTFOLIO_PER_PAGE); n++) {
    const suffix = zh ? `（第 ${n} 頁）` : ` — Page ${n}`;
    const title = name
      ? zh ? `${name}網站設計作品${suffix}｜Bluluma` : `${name} Website Design Portfolio${suffix} | Bluluma`
      : zh ? `作品集${suffix}｜Bluluma` : `Portfolio${suffix} | Bluluma`;
    const description = name
      ? zh ? `瀏覽 Bluluma 為${name}產業打造的 ${rows.length} 個網站作品。` : `Browse ${rows.length} ${name} websites designed and built by Bluluma.`
      : zh ? "依產業瀏覽：客戶網站、我們自己開發經營的產品，以及幾個概念設計。" : "Browse by industry: client websites, products we built and run ourselves, and a few design concepts.";
    const heading = `${name ? `${name} ${zh ? "作品集" : "Portfolio"}` : zh ? "全部作品集" : "All Portfolio Projects"}${suffix}`;
    const links = rows
      .slice((n - 1) * PORTFOLIO_PER_PAGE, n * PORTFOLIO_PER_PAGE)
      .map((r) => `<li><a href="${localPath(`/portfolio/${r.slug}`, lang)}">${esc(r.title)}</a></li>`)
      .join("");
    const chrome = portfolioChrome(lang, heading);
    pages.push({
      path: `${base}/page/${n}`,
      lang,
      title,
      description,
      priority: 0.4,
      body: `<main>${chrome.crumbs}<h1>${esc(heading)}</h1><p>${esc(description)}</p><ul>${links}</ul>${chrome.cta}</main>`,
    });
  }
  return pages;
}

/** Breadcrumb and closing band (src/components/SiteFinalCTA.tsx) that portfolio pages show on screen. */
const portfolioChrome = (lang: Lang, name: string) => {
  const zh = lang === "zh";
  const t = (key: string) => esc(aiTeamTranslations[key][lang]);
  return {
    crumbs: `<nav><a href="${localPath("/", lang)}">${zh ? "首頁" : "Home"}</a> <a href="${localPath("/portfolio", lang)}">${zh ? "作品集" : "Portfolio"}</a> <span>${esc(name)}</span></nav>`,
    cta: `<section><h2>${t("ait.final.title")}</h2><p>${t("ait.final.body")}</p><a href="${localPath("/consultation", lang)}">${t("ait.hero.cta")}</a></section>`,
  };
};

function portfolioPages(rows: FeedRow[]): Page[] {
  const pages: Page[] = [];
  const cats = new Map<string, { en: string; zh: string; items: FeedRow[] }>();
  for (const r of rows) {
    (r.categories ?? []).forEach((name, i) => {
      const slug = catSlug(name);
      const c = cats.get(slug) ?? { en: name, zh: r.categories_zh?.[i] || name, items: [] };
      c.items.push(r);
      cats.set(slug, c);
    });
  }
  for (const lang of ["en", "zh"] as Lang[]) {
    const zh = lang === "zh";
    for (const r of rows) {
      if (!r.slug) continue;
      const path = `/portfolio/${r.slug}`;
      const services = (r.services ?? []).map((s) => (zh ? SERVICE_ZH[s] ?? s : s));
      const cat = zh ? r.categories_zh?.[0] ?? r.categories?.[0] : r.categories?.[0];
      // Same naming as src/lib/displayTitle.ts: "Client - A" → "Client (Version A)".
      const ver = r.title.match(/\s[-–]\s*([A-Z])$/i)?.[1]?.toUpperCase();
      const base = r.title.replace(/\s*[-–]\s*[A-Z0-9]$/i, "").trim();
      const shown = ver ? (zh ? `${base}（版本 ${ver}）` : `${base} (Version ${ver})`) : base;
      const title = zh ? `${shown}｜網站設計作品｜Bluluma` : `${shown} — Website Design | Bluluma Portfolio`;
      const description = zh
        ? `Bluluma 為 ${shown} 打造的網站作品${cat ? `（${cat}）` : ""}。服務內容：${services.join("、") || "網站設計"}。`
        : r.excerpt?.trim() ||
          `${shown} website designed and built by Bluluma${cat ? ` (${cat})` : ""}. Services: ${services.join(", ") || "Website Design"}.`;
      const image = r.featured_image_url ?? r.homepage_full_url ?? undefined;
      pages.push({
        path,
        lang,
        title,
        description,
        image,
        priority: 0.5,
        lastmod: r.publish_date?.slice(0, 10),
        body: `<main>${portfolioChrome(lang, base).crumbs}<h1>${esc(r.title)}</h1><p>${esc(description)}</p><ul>${services.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>${r.live_url ? `<a href="${esc(r.live_url)}">${zh ? "瀏覽網站" : "Visit Website"}</a>` : ""}${portfolioChrome(lang, base).cta}</main>`,
        jsonLd: [
          {
            "@type": "CreativeWork",
            name: r.title,
            description,
            inLanguage: HREFLANG[lang],
            url: abs(path, lang),
            ...(image ? { image } : {}),
            creator: { "@id": `${SITE}/#organization` },
            ...(r.live_url && !/workers\.dev|designpreview\.dev|netlify\.app|lovable\.app|pages\.dev/.test(r.live_url) ? { sameAs: r.live_url } : {}),
          },
          crumbs(lang, [
            { name: zh ? "首頁" : "Home", path: "/" },
            { name: zh ? "作品集" : "Portfolio", path: "/portfolio" },
            { name: r.title, path },
          ]),
        ],
      });
    }
    pages.push(...paginationPages(lang, "/portfolio", rows));
    for (const [slug, c] of cats) {
      pages.push(...paginationPages(lang, `/portfolio/${slug}`, c.items, zh ? c.zh : c.en));
      const path = `/portfolio/${slug}`;
      const name = zh ? c.zh : c.en;
      const title = zh ? `${name}網站設計作品｜Bluluma` : `${name} Website Design Portfolio | Bluluma`;
      const description = zh
        ? `瀏覽 Bluluma 為${name}產業打造的 ${c.items.length} 個網站作品。`
        : `Browse ${c.items.length} ${name} websites designed and built by Bluluma.`;
      const links = c.items
        .map((r) => `<li><a href="${localPath(`/portfolio/${r.slug}`, lang)}">${esc(r.title)}</a></li>`)
        .join("");
      pages.push({
        path,
        lang,
        title,
        description,
        priority: 0.6,
        body: `<main>${portfolioChrome(lang, name).crumbs}<h1>${esc(title)}</h1><p>${esc(description)}</p><ul>${links}</ul>${portfolioChrome(lang, name).cta}</main>`,
        jsonLd: [
          crumbs(lang, [
            { name: zh ? "首頁" : "Home", path: "/" },
            { name: zh ? "作品集" : "Portfolio", path: "/portfolio" },
            { name, path },
          ]),
        ],
      });
    }
  }
  return pages;
}


/* ---------------- FAQPage JSON-LD from the visible FAQ ---------------- */
// Every on-page FAQ renders as <details><summary>Q</summary><p>A</p></details>
// (components/ConversionWebsitesPage Faq + IndustryPlans IndustryFAQ). Reading the Q&A back
// from the server-rendered HTML keeps the schema identical to what visitors see.
const decode = (s: string) =>
  s
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
function faqJsonLd(body: string, url: string) {
  const items: { q: string; a: string }[] = [];
  const re = /<details[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>\s*<p[^>]*>([\s\S]*?)<\/p>\s*<\/details>/g;
  for (const m of body.matchAll(re)) {
    const q = decode(m[1].replace(/<span[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/span>/g, ""));
    const a = decode(m[2]);
    if (q && a) items.push({ q, a });
  }
  if (items.length < 2) return null;
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: items.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })),
  };
}

/* ---------------- Full-page SSR for static routes and articles ---------------- */
// Renders each seoRoutes page and insight article with React (src/entry-server.tsx) so the static HTML
// carries the page's real text, not just meta. Browser JS still mounts on top.
async function createSsrRenderer(root: string) {
  // The dev SSR transform emits jsxDEV calls, which need React's development builds.
  const prevEnv = process.env.NODE_ENV;
  process.env.NODE_ENV = "development";
  const { createServer } = await import("vite");
  const react = (await import("@vitejs/plugin-react-swc")).default;
  const server = await createServer({
    root,
    configFile: false,
    logLevel: "error",
    appType: "custom",
    server: { middlewareMode: true, hmr: false, watch: null },
    plugins: [react()],
    resolve: { alias: { "@": path.resolve(root, "src") } },
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  type Meta = { title: string; description: string };
  const mod = (await server.ssrLoadModule("/src/entry-server.tsx")) as {
    render: (p: string, v: Variant) => string;
    ready: () => Promise<unknown>;
    detailPages: () => { path: string; en: Meta; zh: Meta }[];
  };
  await mod.ready();
  return {
    render: mod.render,
    detailPages: mod.detailPages,
    close: async () => {
      await server.close();
      process.env.NODE_ENV = prevEnv;
    },
  };
}

/**
 * <link rel="modulepreload"> tags for a page's own chunk, so it downloads together with the main script
 * instead of after it. Reads the lazyPage([...paths], () => import("./pages/X")) lines in src/App.tsx.
 */
function pagePreloads(root: string, outDir: string): (p: string) => string {
  const file = path.join(outDir, ".vite", "manifest.json");
  if (!fs.existsSync(file)) return () => "";
  type Chunk = { file: string; imports?: string[]; isEntry?: boolean };
  const manifest = JSON.parse(fs.readFileSync(file, "utf8")) as Record<string, Chunk>;
  fs.rmSync(path.dirname(file), { recursive: true });
  const app = fs.readFileSync(path.join(root, "src/App.tsx"), "utf8");
  const routes = [...app.matchAll(/lazyPage\(\[([^\]]*)\], \(\) => import\("\.\/pages\/(\w+)"\)/g)].map((m) => ({
    paths: [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]).filter((x) => x !== "*"),
    chunk: `src/pages/${m[2]}.tsx`,
  }));
  if (!routes.length) throw new Error("no lazyPage() routes found in src/App.tsx");
  const files = (key: string, seen = new Set<string>()): string[] => {
    const c = manifest[key];
    if (!c || c.isEntry || seen.has(key)) return [];
    seen.add(key);
    return [c.file, ...(c.imports ?? []).flatMap((i) => files(i, seen))];
  };
  const score = (pattern: string) => (pattern.includes(":") ? 1 : 2);
  return (p) => {
    const hits = routes.flatMap((r) =>
      r.paths.filter((x) => new RegExp(`^${x.replace(/:\w+/g, "[^/]+")}$`).test(p)).map((x) => ({ s: score(x), chunk: r.chunk })),
    );
    const best = hits.sort((a, b) => b.s - a.s)[0];
    return best ? [...new Set(files(best.chunk))].map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`).join("") : "";
  };
}

// Dev-server asset URLs (/src/assets/...) don't exist in the build; drop them so the
// static markup never requests missing files (React re-renders with real URLs).
const cleanSsrHtml = (html: string) =>
  html
    .replace(/\s(src|srcset|srcSet)="\/(src|@fs|node_modules)\/[^"]*"/g, "")
    .replace(/url\(&quot;\/(src|@fs)\/[^)]*\)/g, "none");

export default function prerenderPlugin(): Plugin {
  let config: ResolvedConfig;
  return {
    name: "bluluma-prerender",
    apply: "build",
    configResolved(c) {
      config = c;
    },
    async closeBundle() {
      const outDir = path.resolve(config.root, config.build.outDir);
      const indexFile = path.join(outDir, "index.html");
      if (!fs.existsSync(indexFile)) return;
      const template = fs.readFileSync(indexFile, "utf8");
      const assets = fs.existsSync(path.join(outDir, "assets")) ? fs.readdirSync(path.join(outDir, "assets")) : [];
      const assetImage = (slug: string) => {
        const file = assets.find((f) => f.startsWith(`${slug}-`) && f.endsWith(".webp"));
        return file ? `${SITE}/assets/${file}` : undefined;
      };
      const pages = collectPages(assetImage);
      // Inline article photos (src/assets/insights/inline/<slug>-N.webp) for the image sitemap.
      for (const p of pages) {
        const m = p.path.match(/^\/insights\/([a-z0-9-]+)$/);
        if (!m) continue;
        const re = new RegExp(`^${m[1]}-\\d-[^.]+\\.webp$`);
        p.images = assets.filter((f) => re.test(f)).map((f) => `${SITE}/assets/${f}`);
      }
      try {
        const rows = await fetchPortfolio();
        const extra = portfolioPages(rows);
        pages.push(...extra);
        config.logger.info(`bluluma-prerender: ${rows.length} portfolio projects from CMS`);
      } catch (e) {
        config.logger.warn(`bluluma-prerender: portfolio skipped (${(e as Error).message})`);
      }
      let ssr: Awaited<ReturnType<typeof createSsrRenderer>> | undefined;
      try {
        ssr = await createSsrRenderer(config.root);
        for (const d of ssr.detailPages()) {
          for (const lang of ["en", "zh"] as Lang[]) pages.push({ path: d.path, lang, ...d[lang], body: "", ssr: true });
        }
      } catch (e) {
        config.logger.warn(`bluluma-prerender: SSR unavailable (${(e as Error).message})`);
      }
      pages.push(...hansPages(pages));
      if (ssr) try {
        let rendered = 0;
        for (const p of pages) {
          // Static routes and articles get the whole page as visitors see it; an article
          // keeps its plain h1 + text body if the render fails.
          const isArticle = /^\/insights\/[a-z0-9-]+$/.test(p.path) && articles.some((x) => p.path === `/insights/${x.slug}`);
          if (!isArticle && !p.ssr && (p.body || !seoRoutes.some((r) => r.path === p.path))) continue;
          try {
            const html = cleanSsrHtml(ssr.render(p.path, p.lang));
            p.body = p.lang === "zh-cn" ? hansHtml(html) : html;
            rendered++;
          } catch (e) {
            config.logger.warn(`bluluma-prerender: SSR failed for ${localPath(p.path, p.lang)} (${(e as Error).message})`);
          }
        }
        await ssr.close();
        let faqPages = 0;
        for (const p of pages) {
          if (!p.body) continue;
          const faq = faqJsonLd(p.body, abs(p.path, p.lang));
          if (!faq) continue;
          p.jsonLd = [...(p.jsonLd ?? []), faq];
          faqPages++;
        }
        config.logger.info(`bluluma-prerender: FAQPage schema on ${faqPages} pages`);
        config.logger.info(`bluluma-prerender: server-rendered ${rendered} pages`);
      } catch (e) {
        config.logger.warn(`bluluma-prerender: SSR unavailable (${(e as Error).message})`);
      }
      const preloads = pagePreloads(config.root, outDir);
      for (const p of pages) {
        const rel = localPath(p.path, p.lang);
        // /healthcare -> healthcare.html: served at /healthcare on Netlify without a trailing-slash redirect.
        const file = rel === "/" ? indexFile : path.join(outDir, `${rel.slice(1)}.html`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, renderPage(template, p).replace("</head>", () => `${preloads(p.path)}</head>`));
      }
      fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemap(pages));
      // The site check polls this to know the new deploy is live (Cloudflare Workers Builds; COMMIT_REF on Netlify).
      const sha = process.env.WORKERS_CI_COMMIT_SHA || process.env.COMMIT_REF;
      if (sha) fs.writeFileSync(path.join(outDir, "build-sha.txt"), sha);
      config.logger.info(`bluluma-prerender: wrote ${pages.length} pages + sitemap.xml`);
    },
  };
}
