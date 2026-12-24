import { useLang } from "@/lib/i18n";
import PackagePricing from "@/components/PackagePricing";
import { LightHero } from "@/components/InnerParts";
import SiteFinalCTA from "@/components/SiteFinalCTA";

const Pricing = () => {
  const { t } = useLang();
  return (
    <div className="home-page industry-theme in-page">
      <LightHero title={t("pricing.hero.title")} sub={t("pricing.hero.sub")} />
      <PackagePricing showHeading={false} />
      <section className="home-section"><div className="site-container in-fit">
        <div><h2>{t("pricing.for.title")}</h2><ul>{[1, 2, 3, 4].map((n) => <li key={n}>{t(`pricing.for.${n}`)}</li>)}</ul></div>
        <div className="is-not"><h2>{t("pricing.notfor.title")}</h2><ul>{[1, 2, 3].map((n) => <li key={n}>{t(`pricing.notfor.${n}`)}</li>)}</ul></div>
      </div></section>
      <SiteFinalCTA />
    </div>
  );
};

export default Pricing;
