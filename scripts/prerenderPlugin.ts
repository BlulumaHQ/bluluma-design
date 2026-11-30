// Build-time pre-render: after `vite build`, write a static HTML file for every
// indexable route in English and Traditional Chinese (/zh/...), each with its own
// <title>, description, canonical, hreflang alternates and (for articles) the full
// article text, plus a bilingual sitemap.xml. The SPA still boots on top of it.
import fs from "node:fs";
import path from "node:path";
import type { Plugin, ResolvedConfig } from "vite";
import { seoRoutes } from "../src/lib/seoRoutes";
import { articles, localizeArticle } from "../src/lib/articles";
import { projects } from "../src/lib/projects";
import { localizeProject, INDUSTRY_ZH } from "../src/lib/projectsZh";

type Lang = "en" | "zh";
const SITE = "https://bluluma.com";
const DEFAULT_IMAGE = `${SITE}/og/bluluma-og.jpg`;
const CMS_URL = "https://uzdjwpkgldzhnoxjeyrw.supabase.co";
const CMS_KEY = "sb_publishable_ifsg2zxajGqu19GsJ2X4RQ_KHBHGIvi"; // public, read-only (RLS)
const HREFLANG: Record<Lang, string> = { en: "en", zh: "zh-Hant" };

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const localPath = (p: string, lang: Lang) => (lang === "zh" ? (p === "/" ? "/zh" : `/zh${p}`) : p);
const abs = (p: string, lang: Lang) => `${SITE}${localPath(p, lang)}`;

interface Page {
  path: string; // language-neutral path, e.g. /insights/foo
  lang: Lang;
  title: string;
  description: string;
  body: string; // HTML placed inside #root until React mounts
  image?: string; // absolute URL for og:image / twitter:image
  images?: string[]; // extra photos on the page, for the image sitemap
  jsonLd?: object[];
  priority?: number;
  lastmod?: string;
}

const setTag = (html: string, re: RegExp, tag: string) =>
  re.test(html) ? html.replace(re, tag) : html.replace("</head>", `  ${tag}\n</head>`);

function renderPage(template: string, p: Page) {
  const t = esc(p.title);
  const d = esc(p.description);
  let html = template.replace(/<html lang="[^"]*">/, `<html lang="${p.lang === "zh" ? "zh-Hant" : "en"}">`);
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
    `<link rel="alternate" hreflang="${HREFLANG.zh}" href="${abs(p.path, "zh")}" />`,
    `<link rel="alternate" hreflang="x-default" href="${abs(p.path, "en")}" />`,
    `<meta property="og:locale" content="${p.lang === "zh" ? "zh_TW" : "en_CA"}" />`,
  ].join("\n    ");
  html = html.replace("</head>", `    ${alternates}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${p.body}</div>`);
  return html;
}

function articleBody(content: string) {
  return content
    .split(/\n{2,}/)
    .map((para) => {
      const lines = para.trim().split("\n");
      if (lines.every((l) => l.trim().startsWith("-"))) {
        return `<ul>${lines.map((l) => `<li>${esc(l.replace(/^\s*-\s*/, ""))}</li>`).join("")}</ul>`;
      }
      return `<p>${esc(para.trim())}</p>`;
    })
    .join("");
}

const crumbs = (lang: Lang, items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path, lang) })),
});

function collectPages(assetImage: (slug: string) => string | undefined): Page[] {
  const pages: Page[] = [];
  for (const lang of ["en", "zh"] as Lang[]) {
    for (const r of seoRoutes) {
      const m = r[lang];
      pages.push({ path: r.path, lang, title: m.title, description: m.description, body: "", lastmod: r.updated });
    }
    for (const raw of articles) {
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
          crumbs(lang, [
            { name: lang === "zh" ? "首頁" : "Home", path: "/" },
            { name: lang === "zh" ? "文章" : "Insights", path: "/insights" },
            { name: a.title, path },
          ]),
        ],
        body: `<main><article><h1>${esc(a.title)}</h1><p>${esc(a.excerpt)}</p>${articleBody(a.content)}</article></main>`,
      });
    }
    pages.push(...caseStudyPages(lang as "en" | "zh"));
  }
  return pages;
}

// Case studies: full text in the static HTML (so AI search can read and quote it)
// plus Article / FAQPage / Breadcrumb structured data.
function caseStudyPages(lang: "en" | "zh"): Page[] {
  const zh = lang === "zh";
  return projects
    .filter((p) => p.caseStudy && p.sections?.length)
    .map((raw) => {
      const p = localizeProject(raw, lang);
      const path = `/case-studies/${p.slug}`;
      const description = p.summary || p.description;
      const image = /^\//.test(p.image) ? `${SITE}${p.image}` : undefined;
      const industry = zh ? INDUSTRY_ZH[p.industry] ?? p.industry : p.industry;
      const jsonLd: object[] = [
        {
          "@type": "Article",
          headline: zh ? `${p.name} 案例研究` : `${p.name} Case Study`,
          description,
          ...(p.updated ? { datePublished: p.updated, dateModified: p.updated } : {}),
          inLanguage: HREFLANG[lang],
          mainEntityOfPage: abs(path, lang),
          ...(image ? { image } : {}),
          about: [industry, p.location].filter(Boolean).join(", "),
          author: { "@id": `${SITE}/#organization` },
          publisher: { "@id": `${SITE}/#organization` },
        },
        crumbs(lang, [
          { name: zh ? "首頁" : "Home", path: "/" },
          { name: zh ? "案例研究" : "Case Studies", path: "/case-studies" },
          { name: p.name, path },
        ]),
      ];
      if (p.faqs?.length) {
        jsonLd.push({
          "@type": "FAQPage",
          mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        });
      }
      const body = [
        `<main><article><h1>${esc(p.name)}</h1>`,
        `<p>${esc([industry, p.location].filter(Boolean).join(" · "))}</p>`,
        `<p>${esc(p.description)}</p>`,
        `<h2>${zh ? "背景" : "Context"}</h2><p>${esc(p.challenge ?? "")}</p>`,
        `<h2>${zh ? "做法" : "Approach"}</h2><p>${esc(p.strategy ?? "")}</p>`,
        p.scope?.length ? `<h2>${zh ? "我們完成的項目" : "What we delivered"}</h2><ul>${p.scope.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "",
        p.tools?.length ? `<p>${zh ? "使用平台：" : "Platforms: "}${esc(p.tools.join(", "))}</p>` : "",
        (p.sections ?? []).map((sec) => `<h2>${esc(sec.title)}</h2><p>${esc(sec.content)}</p>`).join(""),
        `<h2>${zh ? "成果" : "Result"}</h2><p>${esc(p.outcome ?? "")}</p>`,
        p.faqs?.length ? `<h2>${zh ? "常見問題" : "Frequently asked questions"}</h2>${p.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}` : "",
        `</article></main>`,
      ].join("");
      return {
        path,
        lang,
        title: zh ? `${p.name} 案例研究｜Bluluma` : `${p.name} Case Study | Bluluma`,
        description,
        body,
        image,
        lastmod: p.updated,
        priority: 0.7,
        jsonLd,
      } as Page;
    });
}

function sitemap(pages: Page[]) {
  const prio = new Map(seoRoutes.map((r) => [r.path, r.priority]));
  const urls = pages.map((p) => {
    const lastmod = p.lastmod;
    const priority = p.priority ?? prio.get(p.path) ?? 0.6;
    return [
      "  <url>",
      `    <loc>${abs(p.path, p.lang)}</loc>`,
      `    <xhtml:link rel="alternate" hreflang="${HREFLANG.en}" href="${abs(p.path, "en")}"/>`,
      `    <xhtml:link rel="alternate" hreflang="${HREFLANG.zh}" href="${abs(p.path, "zh")}"/>`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(p.path, "en")}"/>`,
      lastmod ? `    <lastmod>${lastmod}</lastmod>` : "",
      `    <priority>${priority.toFixed(1)}</priority>`,
      ...[...new Set([p.image, ...(p.images ?? [])].filter((x): x is string => !!x && /^https?:/.test(x)))].map(
        (src) => `    <image:image><image:loc>${esc(src)}</image:loc></image:image>`,
      ),
      "  </url>",
    ].filter(Boolean).join("\n");
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join("\n")}\n</urlset>\n`;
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
        body: `<main><h1>${esc(r.title)}</h1><p>${esc(description)}</p></main>`,
        jsonLd: [
          {
            "@type": "CreativeWork",
            name: r.title,
            description,
            inLanguage: HREFLANG[lang],
            url: abs(path, lang),
            ...(image ? { image } : {}),
            creator: { "@id": `${SITE}/#organization` },
            ...(r.live_url && !/workers\.dev|lovable\.app|pages\.dev/.test(r.live_url) ? { sameAs: r.live_url } : {}),
          },
          crumbs(lang, [
            { name: zh ? "首頁" : "Home", path: "/" },
            { name: zh ? "作品集" : "Portfolio", path: "/portfolio" },
            { name: r.title, path },
          ]),
        ],
      });
    }
    for (const [slug, c] of cats) {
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
        body: `<main><h1>${esc(title)}</h1><p>${esc(description)}</p><ul>${links}</ul></main>`,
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


/* ---------------- Full-page SSR for static routes ---------------- */
// Renders each seoRoutes page with React (src/entry-server.tsx) so the static HTML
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
  const mod = (await server.ssrLoadModule("/src/entry-server.tsx")) as { render: (p: string, l: Lang) => string };
  return {
    render: mod.render,
    close: async () => {
      await server.close();
      process.env.NODE_ENV = prevEnv;
    },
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
      try {
        const ssr = await createSsrRenderer(config.root);
        let rendered = 0;
        for (const p of pages) {
          if (p.body || !seoRoutes.some((r) => r.path === p.path)) continue;
          try {
            p.body = cleanSsrHtml(ssr.render(p.path, p.lang));
            rendered++;
          } catch (e) {
            config.logger.warn(`bluluma-prerender: SSR failed for ${localPath(p.path, p.lang)} (${(e as Error).message})`);
          }
        }
        await ssr.close();
        config.logger.info(`bluluma-prerender: server-rendered ${rendered} static pages`);
      } catch (e) {
        config.logger.warn(`bluluma-prerender: SSR unavailable (${(e as Error).message})`);
      }
      for (const p of pages) {
        const rel = localPath(p.path, p.lang);
        // /healthcare -> healthcare.html: served at /healthcare on Netlify without a trailing-slash redirect.
        const file = rel === "/" ? indexFile : path.join(outDir, `${rel.slice(1)}.html`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, renderPage(template, p));
      }
      fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemap(pages));
      config.logger.info(`bluluma-prerender: wrote ${pages.length} pages + sitemap.xml`);
    },
  };
}
