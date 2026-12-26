import { Link } from "react-router-dom";
import { useLang } from "@/lib/i18n";
import { IconArrow as ArrowRight } from "@/components/BrandIcons";
import { LightHero } from "@/components/InnerParts";
import SiteFinalCTA from "@/components/SiteFinalCTA";

const ROWS = [
  { k: "ai", to: "/services/ai-automation", img: "/images/home/one-person-business-owner-leaving-studio-early.webp", w: 1536, h: 1024 },
  { k: "cws", to: "/services/web-design", img: "/images/hero/shootingstar-travel-website-design.webp", w: 1554, h: 739 },
  { k: "brand", to: "/services/branding-design", img: "/images/branding/accuqi-wellness-storefront-signage-window-graphics.webp", w: 1536, h: 1024 },
];

const Solutions = () => {
  const { t } = useLang();
  return (
    <div className="home-page industry-theme in-page">
      <LightHero title={t("sol.hero.title")} sub={t("sol.hero.sub")} />
      {ROWS.map((r) => (
        <section key={r.k} className="in-row"><div className="site-container">
          <img src={r.img} width={r.w} height={r.h} loading="lazy" alt={t(`sol.${r.k}.alt`)} />
          <div>
            <h2 className="home-h2">{t(`sol.${r.k}.ask`)}</h2>
            <p>{t(`sol.${r.k}.desc`)}</p>
            <ul>{[1, 2, 3, 4].map((n) => <li key={n}>{t(`sol.${r.k}.f${n}`)}</li>)}</ul>
            <Link to={r.to} className="svx-link">{t(`sol.${r.k}.title`)} <ArrowRight size={18} /></Link>
          </div>
        </div></section>
      ))}
      <SiteFinalCTA />
    </div>
  );
};

export default Solutions;
