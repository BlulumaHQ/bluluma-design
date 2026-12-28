import SiteFinalCTA from "@/components/SiteFinalCTA";
import { useEffect, useState } from "react";
import { Link, Navigate, NavLink, useParams } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import FeedPortfolioCard from "@/components/FeedPortfolioCard";
import WorkTabs from "@/components/WorkTabs";
import AppTile from "@/components/AppTile";
import { APPS, APPS_HUB, appsCopy } from "@/lib/apps";
import { useLang } from "@/lib/i18n";
import { PORTFOLIO_CATEGORIES } from "@/lib/portfolioCategories";
import { feedCategories, itemInCategory, usePortfolioFeed } from "@/lib/portfolioFeed";

// Desktop: 8 rows × 4 = 32 projects per page. Mobile/tablet keeps 20.
const PER_PAGE_MOBILE = 20;
const PER_PAGE_DESKTOP = 32;
const DESKTOP_QUERY = "(min-width: 1024px)";

const usePerPage = () => {
  const get = () =>
    typeof window !== "undefined" && window.matchMedia?.(DESKTOP_QUERY).matches ? PER_PAGE_DESKTOP : PER_PAGE_MOBILE;
  const [perPage, setPerPage] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia?.(DESKTOP_QUERY);
    if (!mq) return;
    const onChange = () => setPerPage(get());
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return perPage;
};

const setMeta = (name: string, content: string, attr: "name" | "property" = "name") => {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const Work = ({ category: categoryProp }: { category?: string }) => {
  const { lang } = useLang();
  const tt = (en: string, zh: string) => (lang === "zh" ? zh : en);
  const catName = (c: { name: string; slug: string; nameZh?: string }) =>
    lang === "zh" ? c.nameZh ?? PORTFOLIO_CATEGORIES.find((d) => d.slug === c.slug)?.nameZh ?? c.name : c.name;
  const params = useParams<{ category?: string; page?: string }>();
  const activeSlug = categoryProp ?? params.category;
  const { items: all, loading, error } = usePortfolioFeed();
  const cats = feedCategories(all);
  const activeCat = activeSlug ? cats.find((c) => c.slug === activeSlug) : undefined;
  const items = activeSlug ? all.filter((i) => itemInCategory(i, activeSlug)) : all;

  const PER_PAGE = usePerPage();
  const page = Math.max(1, parseInt(params.page ?? "1", 10) || 1);
  const totalPages = Math.max(1, Math.ceil(items.length / PER_PAGE));
  const pageItems = items.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const baseUrl = activeSlug ? `/portfolio/${activeSlug}` : "/portfolio";
  const canonicalPath = page > 1 ? `${baseUrl}/page/${page}` : baseUrl;

  const heading = activeCat
    ? `${catName(activeCat)} ${tt("Portfolio", "作品集")}`
    : tt("All Portfolio Projects", "全部作品集");
  const description = tt(
    "Browse by industry: client websites, products we built and run ourselves, and a few design concepts.",
    "依產業瀏覽：客戶網站、我們自己開發經營的產品，以及幾個概念設計。",
  );

  useEffect(() => {
    const name = activeCat ? catName(activeCat) : "";
    const pageSuffix = page > 1 ? tt(` — Page ${page}`, `（第 ${page} 頁）`) : "";
    const title = activeCat
      ? tt(`${name} Website Design Portfolio${pageSuffix} | Bluluma`, `${name}網站設計作品${pageSuffix}｜Bluluma`)
      : tt(`Portfolio${pageSuffix} | Bluluma`, `作品集${pageSuffix}｜Bluluma`);
    const desc = activeCat
      ? tt(`Browse ${activeCat.count} ${name} websites designed and built by Bluluma.`, `瀏覽 Bluluma 為${name}產業打造的 ${activeCat.count} 個網站作品。`)
      : description;
    document.title = title;
    setMeta("description", desc);
    setMeta("og:title", title, "property");
    setMeta("og:description", desc, "property");
    setMeta("og:type", "website", "property");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCat?.name, activeCat?.count, page, description, canonicalPath, lang]);

  if (!loading && !error && activeSlug && !activeCat) return <Navigate to="/portfolio" replace />;
  if (!loading && !error && page > totalPages)
    return <Navigate to={totalPages > 1 ? `${baseUrl}/page/${totalPages}` : baseUrl} replace />;

  const pageLink = (n: number) => (n === 1 ? baseUrl : `${baseUrl}/page/${n}`);
  const rowCls = (isActive: boolean) =>
    `group flex items-center justify-between gap-3 border-l-2 py-2.5 pl-4 pr-3 text-sm transition-colors ${
      isActive
        ? "border-primary bg-primary/5 text-primary font-semibold"
        : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"
    }`;

  return (
    <div className="site-page site-page-work">
      <section className="site-page-hero section-dark section-border">
        <div className="section-container py-14 md:py-20">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-muted-foreground">
            <Link to="/" className="hover:text-foreground">{tt("Home", "首頁")}</Link>
            <ChevronRight size={12} className="opacity-50" />
            {activeCat ? (
              <>
                <Link to="/portfolio" className="hover:text-foreground">{tt("Portfolio", "作品集")}</Link>
                <ChevronRight size={12} className="opacity-50" />
                <span className="text-foreground">{catName(activeCat)}</span>
              </>
            ) : (
              <span className="text-foreground">{tt("Portfolio", "作品集")}</span>
            )}
          </nav>
          <h1 className="text-4xl font-bold md:text-5xl">{heading}</h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">{description}</p>
          <WorkTabs />
        </div>
      </section>

      <section className="isolate section-border section-subtle-bg relative overflow-hidden">
        <div className="mx-auto w-full max-w-[1880px] px-5 py-12 sm:px-8 md:py-16 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-[280px,1fr] lg:gap-10 xl:gap-12">
            <aside className="site-portfolio-sidebar lg:sticky lg:top-[110px] lg:self-start">
              <nav aria-label={tt("Portfolio categories", "作品分類")} className="text-sm">
                <p className="mb-4 pl-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  {tt("Portfolio", "作品集")}
                </p>
                <ul className="flex flex-col">
                  <li>
                    <NavLink to="/portfolio" end className={() => rowCls(!activeSlug)}>
                      <span>{tt("All Projects", "全部作品")}</span>
                      <span className="tabular-nums text-xs text-muted-foreground">{all.length || ""}</span>
                    </NavLink>
                  </li>
                  {cats.map((c) => (
                    <li key={c.slug}>
                      <NavLink to={`/portfolio/${c.slug}`} className={() => rowCls(activeSlug === c.slug)}>
                        <span className="leading-snug">{catName(c)}</span>
                        <span className="tabular-nums text-xs text-muted-foreground">{c.count}</span>
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <div>
              {loading && <p className="py-12 text-center text-sm text-muted-foreground">{tt("Loading portfolio…", "正在載入作品…")}</p>}
              {!loading && error && <p className="py-12 text-center text-sm text-destructive">{tt("Unable to load portfolio projects.", "無法載入作品資料。")}</p>}
              {!loading && !error && items.length === 0 && (
                <p className="py-12 text-center text-sm text-muted-foreground">{tt("No portfolio projects in this category yet.", "此分類目前沒有作品。")}</p>
              )}
              {pageItems.length > 0 && (
                <>
                  <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                    {pageItems.map((item) => (
                      <FeedPortfolioCard key={item.id} item={item} />
                    ))}
                  </div>
                  {totalPages > 1 && (
                    <nav aria-label="Pagination" className="mt-12 flex items-center justify-between gap-3 border-t border-border pt-6">
                      {page > 1 ? (
                        <Link to={pageLink(page - 1)} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                          <ChevronLeft size={14} /> {tt("Previous", "上一頁")}
                        </Link>
                      ) : <span />}
                      <div className="flex items-center gap-1.5 text-sm">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                          <Link key={n} to={pageLink(n)} className={`min-w-8 rounded-md px-2.5 py-1.5 text-center tabular-nums transition-colors ${n === page ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"}`}>
                            {n}
                          </Link>
                        ))}
                      </div>
                      {page < totalPages ? (
                        <Link to={pageLink(page + 1)} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                          {tt("Next", "下一頁")} <ChevronRight size={14} />
                        </Link>
                      ) : <span />}
                    </nav>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      {!activeSlug && page === 1 && (
        <section className="app-band section-border" aria-labelledby="portfolio-apps">
          <div className="section-container py-16 md:py-24">
            <div className="app-band-head">
              <h2 id="portfolio-apps" className="app-h2">{tt(appsCopy.section.en, appsCopy.section.zh)}</h2>
              <p>{tt(appsCopy.sectionBody.en, appsCopy.sectionBody.zh)}</p>
            </div>
            <div className="app-grid">{APPS.map((a) => <AppTile key={a.slug} app={a} />)}</div>
            <p className="app-foot">
              <span>{tt(appsCopy.sample.en, appsCopy.sample.zh)}</span>
              <a className="app-link" href={APPS_HUB} target="_blank" rel="noopener">{tt(appsCopy.hub.en, appsCopy.hub.zh)} →</a>
            </p>
          </div>
        </section>
      )}
      <SiteFinalCTA />
    </div>
  );
};

export default Work;
