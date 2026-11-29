import { Link } from "react-router-dom";
import { IconReceptionist as PhoneCall, IconSales as Users, IconMarketing as Megaphone, IconAssistant as FileText, IconManager as LayoutDashboard, IconArrow as ArrowRight, IconCheck as Check, IconGlobe as Globe, IconBrand as Fingerprint, IconBag as ShoppingBag, IconFound as Search, IconClick as MousePointerClick, IconVideo as Clapperboard } from "@/components/BrandIcons";
import { useLang } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { IndustryReveal as Reveal } from "@/components/IndustryReveal";

const TEAM = [PhoneCall, Users, Megaphone, FileText, LayoutDashboard];

const GROW = [
  { key: "seo", icon: Search, to: "/services/seo-aeo" },
  { key: "ads", icon: MousePointerClick, to: "/services/ads-lead-funnels" },
  { key: "social", icon: Clapperboard, to: "/services/social-media-video" },
];

const STORE = [
  { title: "svc.web-design.title", desc: "svc.web-design.desc", icon: Globe, to: "/services/web-design" },
  { title: "svc.brand.title", desc: "svc.brand.desc", icon: Fingerprint, to: "/services/branding-design" },
  { title: "svc.ecom.title", desc: "svc.ecom.desc", icon: ShoppingBag, to: "/services/ecommerce-websites" },
];

const Services = () => {
  const { t } = useLang();
  return (
    <div className="home-page industry-theme ait-page sv-page">
      <section className="ait-hero site-dark sv-hero sv-hero-compact">
        <div className="site-container">
          <h1>{t("sv.ov.h1a")}<br /><span>{t("sv.ov.h1b")}</span></h1>
          <p className="sv-hero-sub">{t("sv.ov.sub")}</p>
        </div>
      </section>

      <section className="home-section"><div className="site-container">
        <Reveal>
          <Link to="/services/ai-automation" className="sv-core">
            <div className="sv-core-copy">
              <span className="site-eyebrow">{t("sv.ov.core.label")}</span>
              <h2 className="home-h2">{t("sv.ov.core.title")}</h2>
              <p>{t("sv.ov.core.body")}</p>
              <span className="sv-core-cta">{t("sv.ov.core.cta")} <ArrowRight size={16} /></span>
            </div>
            <ul className="sv-core-team">
              {TEAM.map((Icon, i) => (
                <li key={i}><span className="sv-inc-icon"><Icon size={26} /></span><div><strong>{t(`sv.ai.inc.${i + 1}.title`)}</strong><small>{t(`sv.ai.inc.${i + 1}.body`)}</small></div><Check size={16} className="ait-dash-check" /></li>
              ))}
            </ul>
          </Link>
        </Reveal>
      </div></section>

      <section className="home-section home-soft"><div className="site-container">
        <Reveal><h2 className="home-h2">{t("sv.ov.grow.title")}</h2><p className="home-section-description">{t("sv.ov.grow.body")}</p></Reveal>
        <div className="home-grid-three">
          {GROW.map((s, i) => (
            <Reveal key={s.key} delay={i * 60}>
              <Link to={s.to} className="home-card sv-related-card"><span className="ait-big-icon"><s.icon size={42} /></span><h3>{t(`sv.card.${s.key}.title`)}</h3><p>{t(`sv.card.${s.key}.body`)}</p><span className="home-text-link">{t("sv.learn")}</span></Link>
            </Reveal>
          ))}
        </div>
      </div></section>

      <section className="home-section"><div className="site-container">
        <Reveal><h2 className="home-h2">{t("sv.ov.store.title")}</h2><p className="home-section-description">{t("sv.ov.store.body")}</p></Reveal>
        <div className="home-grid-three">
          {STORE.map((s, i) => (
            <Reveal key={s.to} delay={i * 60}>
              <Link to={s.to} className="home-card sv-related-card"><span className="ait-big-icon"><s.icon size={42} /></span><h3>{t(s.title)}</h3><p>{t(s.desc)}</p><span className="home-text-link">{t("sv.learn")}</span></Link>
            </Reveal>
          ))}
        </div>
      </div></section>

      <section className="home-final-section"><div className="site-container"><Reveal><div className="home-final site-dark"><h2>{t("sv.final.title")}</h2><p>{t("sv.final.body")}</p><Button asChild variant="siteLight"><Link to="/consultation">{t("sv.cta.consult")}</Link></Button></div></Reveal></div></section>
    </div>
  );
};

export default Services;
