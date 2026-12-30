import SiteFinalCTA from "@/components/SiteFinalCTA";
import { LightHero } from "@/components/InnerParts";
import { Link, useParams } from "react-router-dom";
import { projects } from "@/lib/projects";
import { useLang } from "@/lib/i18n";
import { INDUSTRY_LABEL, INDUSTRY_ORDER, PACKAGES, priceText, type IndustryVariant } from "@/lib/packagePricing";

import friendlyDental from "@/assets/projects/friendly-dental-website-design.webp";
import liveAtHeadwater from "@/assets/projects/live-at-headwater-website-design.webp";
import btnRealEstate from "@/assets/projects/btn-real-estate-website-design.webp";
import nueranutra from "@/assets/projects/nuera-nutra-website-design.webp";
import vitaEnvironmental from "@/assets/projects/vita-environmental-website-design.webp";
import spaAlita from "@/assets/projects/spa-alita-website-design.webp";

const projectImages: Record<string, string> = {
  "friendly-dental": friendlyDental,
  "live-at-headwater": liveAtHeadwater,
  "btn-real-estate": btnRealEstate,
  "nuera-nutra": nueranutra,
  "vita-environmental": vitaEnvironmental,
  "spa-alita": spaAlita,
};

interface IndustryData {
  slug: string;
  nameKey: string;
  descKey: string;
  overviewKey: string;
  whatWeBuildKeys: string[];
  projectSlugs: string[];
}

export const industries: IndustryData[] = [
  {
    slug: "healthcare-dental",
    nameKey: "ind.healthcare-dental",
    descKey: "ind.healthcare-dental.desc",
    overviewKey: "ind.healthcare-dental.overview",
    whatWeBuildKeys: ["ind.healthcare-dental.wb.1", "ind.healthcare-dental.wb.2", "ind.healthcare-dental.wb.3", "ind.healthcare-dental.wb.4", "ind.healthcare-dental.wb.5"],
    projectSlugs: ["friendly-dental"],
  },
  {
    slug: "professional-services",
    nameKey: "ind.professional-services",
    descKey: "ind.professional-services.desc",
    overviewKey: "ind.professional-services.overview",
    whatWeBuildKeys: ["ind.professional-services.wb.1", "ind.professional-services.wb.2", "ind.professional-services.wb.3", "ind.professional-services.wb.4", "ind.professional-services.wb.5"],
    projectSlugs: [],
  },
  {
    slug: "real-estate-construction",
    nameKey: "ind.real-estate-construction",
    descKey: "ind.real-estate-construction.desc",
    overviewKey: "ind.real-estate-construction.overview",
    whatWeBuildKeys: ["ind.real-estate-construction.wb.1", "ind.real-estate-construction.wb.2", "ind.real-estate-construction.wb.3", "ind.real-estate-construction.wb.4", "ind.real-estate-construction.wb.5"],
    projectSlugs: ["live-at-headwater", "vita-environmental"],
  },
  {
    slug: "lifestyle-businesses",
    nameKey: "ind.lifestyle-businesses",
    descKey: "ind.lifestyle-businesses.desc",
    overviewKey: "ind.lifestyle-businesses.overview",
    whatWeBuildKeys: ["ind.lifestyle-businesses.wb.1", "ind.lifestyle-businesses.wb.2", "ind.lifestyle-businesses.wb.3", "ind.lifestyle-businesses.wb.4", "ind.lifestyle-businesses.wb.5"],
    projectSlugs: ["spa-alita"],
  },
  {
    slug: "creative-luxury-brands",
    nameKey: "ind.creative-luxury-brands",
    descKey: "ind.creative-luxury-brands.desc",
    overviewKey: "ind.creative-luxury-brands.overview",
    whatWeBuildKeys: ["ind.creative-luxury-brands.wb.1", "ind.creative-luxury-brands.wb.2", "ind.creative-luxury-brands.wb.3", "ind.creative-luxury-brands.wb.4", "ind.creative-luxury-brands.wb.5"],
    projectSlugs: [],
  },
  {
    slug: "home-services",
    nameKey: "ind.home-services",
    descKey: "ind.home-services.desc",
    overviewKey: "ind.home-services.overview",
    whatWeBuildKeys: ["ind.home-services.wb.1", "ind.home-services.wb.2", "ind.home-services.wb.3", "ind.home-services.wb.4", "ind.home-services.wb.5"],
    projectSlugs: [],
  },
  {
    slug: "retail-ecommerce",
    nameKey: "ind.retail-ecommerce",
    descKey: "ind.retail-ecommerce.desc",
    overviewKey: "ind.retail-ecommerce.overview",
    whatWeBuildKeys: ["ind.retail-ecommerce.wb.1", "ind.retail-ecommerce.wb.2", "ind.retail-ecommerce.wb.3", "ind.retail-ecommerce.wb.4", "ind.retail-ecommerce.wb.5"],
    projectSlugs: ["nuera-nutra"],
  },
  {
    slug: "education-training",
    nameKey: "ind.education-training",
    descKey: "ind.education-training.desc",
    overviewKey: "ind.education-training.overview",
    whatWeBuildKeys: ["ind.education-training.wb.1", "ind.education-training.wb.2", "ind.education-training.wb.3", "ind.education-training.wb.4", "ind.education-training.wb.5"],
    projectSlugs: [],
  },
];

const serviceKeyMap: Record<string, string> = {
  "Brand Identity": "svc.brand-identity",
  "Website Platform": "svc.website-platform",
  "Marketing Collateral": "svc.marketing-collateral",
  "Website Design": "svc.website-design",
  "Ecommerce Experiences": "svc.ecommerce-experiences",
  "AI Business Automation": "svc.ai-business-automation",
  "Conversion Optimization": "svc.conversion-optimization",
};

const ProjectThumbnail = ({ slug }: { slug: string }) => {
  const project = projects.find((p) => p.slug === slug);
  const { t } = useLang();
  if (!project) return null;
  const img = projectImages[slug];

  const card = (
    <>
      {img && <img src={img} alt={`${project.name} website designed by Bluluma`} loading="lazy" />}
      <strong>{project.name}</strong>
      <span>{project.services.map((x) => serviceKeyMap[x] ? t(serviceKeyMap[x]) : x).join(" · ")}</span>
    </>
  );

  if (project.liveUrl) {
    return (
      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="block">
        {card}
      </a>
    );
  }
  return <Link to={`/work/${slug}`} className="block">{card}</Link>;
};

const PANEL: Record<IndustryVariant, { img: string; w: number; h: number; pos: string }> = {
  healthcare: { img: "/images/hero/dental-clinic-receptionist-helping-patient-vancouver.webp", w: 1914, h: 822, pos: "88% 50%" },
  realtor: { img: "/images/hero/realtor-welcoming-couple-home-showing-vancouver.webp", w: 1914, h: 822, pos: "80% 50%" },
  presale: { img: "/images/hero/one-park-richmond-presale-website.webp", w: 1554, h: 739, pos: "50% 50%" },
};

export const IndustriesList = () => {
  const { t, lang } = useLang();
  const zh = lang === "zh";
  return (
    <div className="home-page industry-theme in-page">
      <LightHero title={t("industries.title")} sub={t("industries.intro")} />
      <section className="in-panels"><div className="site-container">
        {INDUSTRY_ORDER.map((v) => (
          <Link key={v} to={PACKAGES[v].href}>
            <img src={PANEL[v].img} width={PANEL[v].w} height={PANEL[v].h} style={{ objectPosition: PANEL[v].pos }} alt="" />
            <span><strong>{zh ? INDUSTRY_LABEL[v].zh : INDUSTRY_LABEL[v].en}</strong><small>{priceText(v, zh)}</small></span>
          </Link>
        ))}
      </div></section>
      <section className="home-section home-soft"><div className="site-container in-split">
        <h2 className="home-h2">{t("industries.other")}</h2>
        <ul className="in-list">{industries.map((ind) => (
          <li key={ind.slug}><Link to={`/industries/${ind.slug}`}><strong>{t(ind.nameKey)}</strong><span>{t(ind.descKey)}</span></Link></li>
        ))}</ul>
      </div></section>
      <SiteFinalCTA />
    </div>
  );
};

export const IndustryDetail = () => {
  const { slug } = useParams();
  const { t } = useLang();
  const industry = industries.find((i) => i.slug === slug);

  if (!industry) {
    return (
      <div className="section-container section-padding text-center">
        <h1 className="text-2xl font-bold">{t("industries.not-found")}</h1>
        <Link to="/industries" className="text-primary mt-4 inline-block">{t("industries.back")}</Link>
      </div>
    );
  }

  return (
    <div className="home-page industry-theme in-page">
      <LightHero title={t(industry.nameKey)} crumb={<p className="in-crumb"><Link to="/industries">{t("industries.back")}</Link></p>} />
      <section className="in-overview"><div className="site-container in-split">
        <p className="in-lead">{t(industry.overviewKey)}</p>
        <div><h2>{t("industries.what-we-build")}</h2><ul className="in-lines">{industry.whatWeBuildKeys.map((key) => <li key={key}>{t(key)}</li>)}</ul></div>
      </div></section>
      {industry.projectSlugs.length > 0 && (
        <section className="home-section home-soft"><div className="site-container">
          <h2 className="home-h2">{t("industries.featured")}</h2>
          <div className="in-shots">{industry.projectSlugs.map((s) => <ProjectThumbnail key={s} slug={s} />)}</div>
        </div></section>
      )}
      <SiteFinalCTA />
    </div>
  );
};
