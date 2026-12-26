import { Link } from "react-router-dom";
import { IconArrow as ArrowRight } from "@/components/BrandIcons";
import { useLang } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { IndustryReveal as Reveal } from "@/components/IndustryReveal";
import "@/styles/services.css";

/** The example day: which AI team member (sv.ai.inc.N) did the job at what time. */
const DAY = [
  { n: 1, time: "07:00", who: 5 },
  { n: 2, time: "10:12", who: 1 },
  { n: 3, time: "13:40", who: 2 },
  { n: 4, time: "16:05", who: 3 },
  { n: 5, time: "18:00", who: 4 },
];

const GROW = [
  { key: "seo", to: "/services/seo-aeo" },
  { key: "ads", to: "/services/ads-lead-funnels" },
  { key: "social", to: "/services/social-media-video" },
];

/** Industry pages and case studies, linked under the website work. */
const INDUSTRY_LINKS = [
  ["/healthcare", "link.healthcare"],
  ["/real-estate", "link.realEstate"],
  ["/presale", "link.presale"],
  ["/case-studies", "link.caseStudies"],
] as const;

const HERO = "/images/home/one-person-business-owner-leaving-studio-early";

const Services = () => {
  const { t } = useLang();
  return (
    <div className="home-page industry-theme ait-page svx">
      <section className="svx-hero site-dark">
        <img className="svx-hero-photo" src={`${HERO}.webp`} srcSet={`${HERO}-sm.webp 900w, ${HERO}.webp 1536w`} sizes="(max-width: 900px) 100vw, 56vw" width={1536} height={1024} alt={t("sv.ov.hero.alt")} {...{ fetchpriority: "high" }} />
        <div className="site-container ait-hero">
          <div className="svx-hero-copy">
            <h1>{t("sv.ov.h1a")}<br /><span>{t("sv.ov.h1b")}</span></h1>
            <p>{t("sv.ov.sub")}</p>
            <Button asChild variant="siteLight"><Link to="/consultation">{t("sv.cta.consult")}</Link></Button>
          </div>
        </div>
      </section>

      <section className="home-section"><div className="site-container svx-day">
        <div className="svx-day-copy">
          <h2 className="home-h2">{t("sv.ov.day.title")}</h2>
          <p>{t("sv.ov.day.body")}</p>
          <Link to="/services/ai-automation" className="svx-link">{t("sv.ov.core.cta")} <ArrowRight size={18} /></Link>
        </div>
        <div>
          <ol className="svx-log">
            {DAY.map((d) => (
              <li key={d.n}>
                <time>{d.time}</time>
                <div><strong>{t(`sv.ov.day.${d.n}`)}</strong><span>{t(`sv.ai.inc.${d.who}.title`)}</span></div>
              </li>
            ))}
          </ol>
          <p className="svx-note">{t("sv.ov.day.note")}</p>
        </div>
      </div></section>

      <section className="home-section home-soft svx-grow"><div className="site-container">
        <h2 className="home-h2">{t("sv.ov.grow.title")}</h2>
        <p className="home-section-description">{t("sv.ov.grow.body")}</p>
      </div>
        <ul className="svx-index">
          {GROW.map((s) => (
            <li key={s.key}><Link to={s.to}><span className="site-container"><strong>{t(`sv.card.${s.key}.title`)}</strong><span>{t(`sv.card.${s.key}.body`)}</span><ArrowRight size={30} /></span></Link></li>
          ))}
        </ul>
      </section>

      <section className="home-section"><div className="site-container">
        <h2 className="home-h2">{t("sv.ov.store.title")}</h2>
        <p className="home-section-description">{t("sv.ov.store.body")}</p>
        <div className="svx-work">
          <Reveal className="svx-web">
            <Link to="/services/web-design">
              <img src="/images/hero/eric-kim-realty-vancouver-realtor-website.webp" width={1554} height={739} loading="lazy" alt={t("sv.ov.web.alt")} />
              <h3>{t("svc.web-design.title")} <ArrowRight size={20} /></h3><p>{t("sv.ov.web.body")}</p>
            </Link>
          </Reveal>
          <Reveal className="svx-brand" delay={80}>
            <Link to="/services/branding-design">
              <img src="/images/branding/kchen-construction-brand-identity-board.webp" width={1080} height={1350} loading="lazy" alt={t("sv.ov.brand.alt")} />
              <h3>{t("svc.brand.title")} <ArrowRight size={20} /></h3><p>{t("sv.ov.brand.body")}</p>
            </Link>
          </Reveal>
          <Reveal className="svx-shop">
            <Link to="/services/ecommerce-websites">
              <span className="svx-shop-shot"><img src="/images/hero/secret-builders-society-vancouver-toy-store-website.webp" width={1250} height={622} loading="lazy" alt={t("sv.ov.shop.alt")} /></span>
              <div className="svx-shop-copy"><h3>{t("svc.ecom.title")} <ArrowRight size={20} /></h3><p>{t("sv.ov.shop.body")}</p></div>
            </Link>
          </Reveal>
        </div>
        <div className="ait-addon-links">
          {INDUSTRY_LINKS.map(([to, key]) => <Button key={to} asChild variant="link" className="home-text-link"><Link to={to}>{t(key)}</Link></Button>)}
        </div>
      </div></section>

      <section className="svx-final site-dark"><div className="site-container">
        <h2>{t("sv.final.title").split(/(?<=\.) /).map((line) => <span key={line}>{line} </span>)}</h2>
        <div><p>{t("sv.final.body")}</p><Button asChild variant="siteLight"><Link to="/consultation">{t("sv.cta.consult")}</Link></Button></div>
      </div></section>
    </div>
  );
};

export default Services;
