import { Link } from "react-router-dom";
import { displayTitle } from "@/lib/displayTitle";
import { Check } from "lucide-react";
import type { ReactNode } from "react";
import IndustryInsights from "@/components/IndustryInsights";
import IndustryHeader from "@/components/IndustryHeader";
import { BrowserChrome } from "@/components/HealthcareHeroCollage";
import IndustryLandingHero from "@/components/IndustryLandingHero";
import VersionBadge from "@/components/VersionBadge";
import PortfolioScreenshotViewport from "@/components/PortfolioScreenshotViewport";
import IndustryPlans, { IndustryFAQ } from "@/components/IndustryPlans";
import Footer from "@/components/Footer";
import FreeConceptForm from "@/components/FreeConceptForm";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useHealthcareProjects } from "@/lib/healthcarePortfolio";
import { getLatestByIndustry } from "@/lib/articles";
import { useLang } from "@/lib/i18n";
import { serviceLabel } from "@/lib/serviceLabels";

const Reveal = ({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) => {
  const ref = useScrollReveal({ delay });
  return <div ref={ref} className={`hc-reveal ${className}`}>{children}</div>;
};
const hostname = (url: string | null) => {
  try { return url ? new URL(url).hostname : ""; } catch { return ""; }
};

const Dentist = () => {
  const { lang, t } = useLang();
  const { items, loading, error } = useHealthcareProjects();
  const insights = getLatestByIndustry("Dentist", 3);
  const heading = (label: string, title: string) => <><span className="hc-eyebrow">{t(label)}</span><h2 className="hc-h2">{t(title)}</h2></>;
  const concept = (className = "hc-button") => <Button asChild className={className}><a href="#free-concept">{t("fc.cta")}</a></Button>;
  const offer = { href: "#free-concept", cta: t("fc.cta"), label: t("fc.offer.label"), value: t("fc.offer.value"), sub: t("fc.offer.sub"), note: t("fc.offer.note"), items: [1, 2, 3, 4].map((n) => t(`fc.get.${n}`)) };
  return (
    <div className="healthcare-theme hc-page" id="top">
      <IndustryHeader dotColor="var(--hc-mint)" cta={{ href: "#free-concept", label: t("fc.cta") }} anchors={[{ id: "build", label: t("hc.nav.build") }, { id: "ai", label: lang === "zh" ? "詢問系統" : "Inquiry system" }, { id: "work", label: t("hc.nav.work") }, { id: "pricing", label: lang === "zh" ? "方案" : "Plans" }, { id: "process", label: t("hc.nav.process") }]} />
      <main className="hc-main">
        <IndustryLandingHero variant="healthcare" title={t("fc.hero.title")} accent={t("fc.hero.accent")} description={t("fc.hero.desc")} offer={offer} secondaryLabel={t("hc.seeClinics")} testimonial={{ quote: t("lp.hc.quote"), name: "Patrick Wu", company: "Friendly Dental Centre" }} />
        <section className="hc-client-strip"><div className="hc-container"><span>{t("hc.clients")}</span><div>Tsai Orthodontics <i>·</i> Friendly Dental Centre <i>·</i> Little Mountain Dental <i>·</i> Dr. Patrick Wu <i>·</i> Yang's Health Clinic</div></div></section>
        <section className="hc-section hc-soft"><div className="hc-container">
          <Reveal>{heading("hc.problem.label", "hc.problem.title")}</Reveal>
          <div className="hc-grid hc-grid-three">{[1, 2, 3].map((n) => <Reveal delay={n * 70} key={n}><article className="hc-card hc-problem-card"><span className="hc-number">0{n}</span><h3>{t(`hc.problem.${n}.title`)}</h3><p>{t(`hc.problem.${n}.body`)}</p></article></Reveal>)}</div>
        </div></section>
        <section id="build" className="hc-section"><div className="hc-container hc-build-grid"><Reveal>{heading("hc.build.label", "hc.build.title")}<p className="hc-section-description">{t("hc.build.body")}</p></Reveal>
          <div className="hc-build-list">{Array.from({ length: 8 }, (_, i) => <div key={i} className="hc-build-row"><span><Check size={16} /></span>{t(`hc.build.${i + 1}`)}</div>)}</div>
        </div></section>
        <section id="ai" className="hc-section hc-dark"><div className="hc-container hc-two-columns">
          <Reveal>{heading("hc.ai.label", "hc.ai.title")}<p className="hc-section-description">{t("hc.ai.body")}</p><ul className="hc-ai-list">{[1, 2, 3].map((n) => <li key={n}><span className="hc-dot" />{t(`hc.ai.${n}`)}</li>)}</ul></Reveal>
          <div className="hc-transcript"><p className="hc-transcript-caption">{t("hc.transcript.caption")}</p><Reveal delay={0}><p className="hc-bubble">{t("hc.transcript.patient1")}</p></Reveal><Reveal delay={200}><p className="hc-bubble hc-bubble-ai">{t("hc.transcript.ai")}</p></Reveal><Reveal delay={400}><p className="hc-bubble">{t("hc.transcript.patient2")}</p></Reveal><Reveal delay={600}><div className="hc-confirmation"><Check size={18} />{t("hc.transcript.confirmed")}</div></Reveal></div>
        </div></section>
        <section id="process" className="hc-section hc-soft"><div className="hc-container"><Reveal>{heading("hc.process.label", "hc.process.title")}</Reveal><div className="hc-grid hc-grid-four">{[1, 2, 3, 4].map((n) => <Reveal key={n} delay={n * 80}><article className="hc-card"><span className="hc-step-number">{n}</span><h3>{t(n === 1 ? "fc.process.1.title" : `hc.process.${n}.title`)}</h3><p>{t(n === 1 ? "fc.process.1.body" : `hc.process.${n}.body`)}</p></article></Reveal>)}</div></div></section>
        <section id="work" className="hc-section"><div className="hc-container">
          <div className="hc-section-heading"><Reveal>{heading("hc.work.label", "hc.work.title")}</Reveal><Button variant="link" asChild className="hc-text-link"><Link to="/portfolio/dental-healthcare">{t("hc.work.all")} →</Link></Button></div>
          {error ? <p role="status">{t("hc.work.error")}</p> : <div className="hc-grid hc-grid-work" aria-busy={loading}>
            {loading ? Array.from({ length: 6 }, (_, i) => <div key={i} className="hc-work-skeleton hc-skeleton" />) : items.map((item) => <Link key={item.id} to={`/portfolio/${item.slug}`} className="feed-portfolio-card hc-work-card"><div className="hc-work-browser"><BrowserChrome domain={hostname(item.live_url)} /><PortfolioScreenshotViewport src={item.homepage_full_url || item.featured_image_url} alt={`${displayTitle(item.title)} ${t("hc.homepage")}`} /></div><h3><span>{displayTitle(item.title)} <VersionBadge title={item.title} /></span><span className="feed-portfolio-arrow" aria-hidden="true">→</span></h3>{item.services?.length ? <p>{item.services.map((s) => serviceLabel(s, lang)).join(" · ")}</p> : null}</Link>)}
          </div>}
          {!loading && !error && items.length === 0 && <p>{t("hc.work.empty")}</p>}
        </div></section>
        <FreeConceptForm />
        <IndustryPlans variant="healthcare" ctaHref="#free-concept" />
        <IndustryFAQ variant="healthcare" />
        <IndustryInsights heading={<Reveal>{heading("hc.insights.label", "hc.insights.title")}</Reveal>} moreHref="/insights/dentist" moreLabel={t("hc.insights.more")} articles={insights} />
        <section id="cta" className="hc-final-section"><div className="hc-container"><div className="hc-final hc-dark"><h2 className="hc-h2">{t("fc.final.title")}</h2><p>{t("fc.final.body")}</p>{concept("hc-button hc-button-light")}</div></div></section>
      </main>
      <Footer />
    </div>
  );
};
export default Dentist;
