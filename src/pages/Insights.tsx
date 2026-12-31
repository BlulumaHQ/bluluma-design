import { LightHero } from "@/components/InnerParts";
import SiteFinalCTA from "@/components/SiteFinalCTA";
import { Link, useLocation } from "react-router-dom";
import { useState, useMemo, useEffect } from "react";
import {
  articles,
  allCategories,
  allIndustries,
  type Industry,
} from "@/lib/articles";
import { insightImages } from "@/pages/insightImages";
import { localizeArticle } from "@/lib/articles";
import { zhLabel } from "@/lib/articlesZh";
import { useLang } from "@/lib/i18n";
import { useDocumentMeta } from "@/lib/useDocumentMeta";

const formatDate = (iso: string, lang: "en" | "zh" = "en") =>
  new Date(iso).toLocaleDateString(lang === "zh" ? "zh-TW" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

const industryFromPath = (pathname: string): Industry | null => {
  if (pathname.endsWith("/insights/realtor")) return "Realtor";
  if (pathname.endsWith("/insights/dentist")) return "Dentist";
  return null;
};

const Insights = () => {
  const { pathname } = useLocation();
  const { lang } = useLang();
  const zh = lang === "zh";
  const L = (s: string) => (zh ? zhLabel(s) : s);
  const tx = (en: string, z: string) => (zh ? z : en);
  const lockedIndustry = industryFromPath(pathname);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [industry, setIndustry] = useState<Industry | null>(lockedIndustry);

  // Sync when route changes
  useEffect(() => {
    if (lockedIndustry) setIndustry(lockedIndustry);
  }, [lockedIndustry]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles
      .filter((a) => !(zh && a.enOnly))
      .map((a) => localizeArticle(a, lang))
      .filter((a) => (lockedIndustry ? a.industry === lockedIndustry : true))
      .filter((a) => (industry && !lockedIndustry ? a.industry === industry : true))
      .filter((a) => (category ? a.category === category : true))
      .filter((a) =>
        q
          ? a.title.toLowerCase().includes(q) ||
            L(a.category).toLowerCase().includes(q) ||
            a.excerpt.toLowerCase().includes(q) ||
            a.tags.some((t) => L(t).toLowerCase().includes(q))
          : true,
      )
      .slice()
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [search, category, industry, lockedIndustry, lang, zh]);

  const heroTitle = zh
    ? lockedIndustry
      ? `${L(lockedIndustry)}文章`
      : "文章"
    : lockedIndustry
      ? `${lockedIndustry} Insights`
      : "Insights";
  const heroSubtitle = zh
    ? lockedIndustry
      ? `給${L(lockedIndustry)}的網站、品牌與數位策略實用觀點。`
      : "給服務型企業的網站、品牌與數位策略實用觀點。"
    : lockedIndustry
      ? `Practical website, branding, and digital strategy insights for ${lockedIndustry.toLowerCase()}s.`
      : "Practical website, branding, and digital strategy insights for service businesses.";

  useDocumentMeta({
    title: zh ? `${heroTitle}｜Bluluma` : `${heroTitle} | Bluluma`,
    description: heroSubtitle,
  });

  const [lead, ...rest] = filtered;
  const Pic = ({ slug, src, title }: { slug: string; src?: string; title: string }) => {
    const img = insightImages[slug] ?? src;
    return img ? <img src={img} alt={title} loading="lazy" /> : <span className="in-nopic" aria-hidden="true" />;
  };
  const meta = (a: (typeof filtered)[number]) => <small>{L(a.category)}, {formatDate(a.date, lang)}</small>;
  const chip = (on: boolean, label: string, onClick: () => void) => <button key={label} type="button" aria-pressed={on} onClick={onClick}>{label}</button>;

  return (
    <div className="home-page industry-theme in-page">
      <LightHero title={heroTitle} sub={heroSubtitle} crumb={lockedIndustry ? <p className="in-crumb"><Link to="/insights">{tx("← View all Insights", "← 查看所有文章")}</Link></p> : undefined} />
      <section className="in-filter"><div className="site-container">
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} aria-label={tx("Search insights", "搜尋文章")} placeholder={tx("Search insights…", "搜尋文章…")} />
        <div role="group" aria-label={tx("Category", "分類")}>
          {chip(category === null, tx("All", "全部"), () => setCategory(null))}
          {allCategories.filter((c) => articles.some((a) => a.category === c && !(zh && a.enOnly))).map((c) => chip(category === c, L(c), () => setCategory(category === c ? null : c)))}
        </div>
        {!lockedIndustry && (
          <select value={industry ?? ""} onChange={(e) => setIndustry((e.target.value || null) as Industry | null)} aria-label={tx("Industry", "產業")}>
            <option value="">{tx("Every industry", "所有產業")}</option>
            {allIndustries.map((x) => <option key={x} value={x}>{L(x)}</option>)}
          </select>
        )}
      </div></section>
      <section className="in-articles"><div className="site-container">
        {!lead ? <p className="in-none">{tx("No articles match your filters.", "沒有符合條件的文章。")}</p> : <>
          <Link to={`/insights/${lead.slug}`} className="in-lead-article">
            <Pic slug={lead.slug} src={lead.featuredImage} title={lead.title} />
            <div>{meta(lead)}<h2>{lead.title}</h2><p>{lead.excerpt}</p></div>
          </Link>
          <ul>{rest.map((a) => (
            <li key={a.slug}><Link to={`/insights/${a.slug}`}><Pic slug={a.slug} src={a.featuredImage} title="" /><div><h3>{a.title}</h3><p>{a.excerpt}</p></div>{meta(a)}</Link></li>
          ))}</ul>
        </>}
      </div></section>
      <SiteFinalCTA />
    </div>
  );
};

export default Insights;
