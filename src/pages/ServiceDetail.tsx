import { useParams, Link } from "react-router-dom";
import { FinalBand, LightHero } from "@/components/InnerParts";
import { insights } from "@/lib/insights";
import { articlesZh } from "@/lib/articlesZh";
import { useLang } from "@/lib/i18n";
import BrandingDesignPage from "@/components/BrandingDesignPage";
import ConversionWebsitesPage from "@/components/ConversionWebsitesPage";
import ServiceLanding from "@/components/ServiceLanding";
import EcommerceShowcase from "@/components/EcommerceShowcase";

interface ServiceData {
  titleKey: string;
  introKey: string;
  metaDescription: string;
  sections: { headingKey: string; bodyKey: string }[];
  relatedInsights: string[];
  relatedServices: { titleKey: string; to: string }[];
}

const serviceData: Record<string, ServiceData> = {
  "web-design": {
    titleKey: "svc.web-design.title",
    introKey: "svc.web-design.intro",
    metaDescription: "Custom website design and development by Bluluma Design Agency. Modern, fast, and conversion-optimized websites for growing businesses.",
    sections: [
      { headingKey: "svc.web-design.s1.h", bodyKey: "svc.web-design.s1.b" },
      { headingKey: "svc.web-design.s2.h", bodyKey: "svc.web-design.s2.b" },
      { headingKey: "svc.web-design.s3.h", bodyKey: "svc.web-design.s3.b" },
      { headingKey: "svc.web-design.s4.h", bodyKey: "svc.web-design.s4.b" },
    ],
    relatedInsights: ["how-ai-is-changing-website-design", "how-to-build-a-website-that-converts", "best-website-design-for-small-businesses"],
    relatedServices: [
      { titleKey: "svc.ecom.title", to: "/services/ecommerce-websites" },
      { titleKey: "sv.card.ads.title", to: "/services/ads-lead-funnels" },
    ],
  },
  "ecommerce-websites": {
    titleKey: "svc.ecom.title",
    introKey: "svc.ecom.intro",
    metaDescription: "Shopify and custom ecommerce website design by Bluluma. Online stores built for product presentation, user experience, and sales conversion.",
    sections: [
      { headingKey: "svc.ecom.s1.h", bodyKey: "svc.ecom.s1.b" },
      { headingKey: "svc.ecom.s2.h", bodyKey: "svc.ecom.s2.b" },
      { headingKey: "svc.ecom.s3.h", bodyKey: "svc.ecom.s3.b" },
      { headingKey: "svc.ecom.s4.h", bodyKey: "svc.ecom.s4.b" },
    ],
    relatedInsights: ["shopify-vs-custom-ecommerce", "how-to-build-a-website-that-converts"],
    relatedServices: [
      { titleKey: "svc.web-design.title", to: "/services/web-design" },
      { titleKey: "svc.brand.title", to: "/services/branding-design" },
    ],
  },
  "branding-design": {
    titleKey: "svc.brand.title",
    introKey: "svc.brand.intro",
    metaDescription: "Professional branding and identity design by Bluluma. Logo design, visual systems, and brand guidelines for businesses that want to stand out.",
    sections: [
      { headingKey: "svc.brand.s1.h", bodyKey: "svc.brand.s1.b" },
      { headingKey: "svc.brand.s2.h", bodyKey: "svc.brand.s2.b" },
      { headingKey: "svc.brand.s3.h", bodyKey: "svc.brand.s3.b" },
      { headingKey: "svc.brand.s4.h", bodyKey: "svc.brand.s4.b" },
    ],
    relatedInsights: ["branding-mistakes-startups-make", "best-website-design-for-small-businesses"],
    relatedServices: [
      { titleKey: "svc.web-design.title", to: "/services/web-design" },
      { titleKey: "sv.card.ads.title", to: "/services/ads-lead-funnels" },
    ],
  },
  "ai-automation": {
    titleKey: "svc.ai.title",
    introKey: "svc.ai.intro",
    metaDescription: "AI-powered business automation by Bluluma. Chatbots, workflow automation, and intelligent tools that streamline operations for modern businesses.",
    sections: [
      { headingKey: "svc.ai.s1.h", bodyKey: "svc.ai.s1.b" },
      { headingKey: "svc.ai.s2.h", bodyKey: "svc.ai.s2.b" },
      { headingKey: "svc.ai.s3.h", bodyKey: "svc.ai.s3.b" },
      { headingKey: "svc.ai.s4.h", bodyKey: "svc.ai.s4.b" },
    ],
    relatedInsights: ["how-ai-is-changing-website-design"],
    relatedServices: [
      { titleKey: "svc.web-design.title", to: "/services/web-design" },
      { titleKey: "sv.card.ads.title", to: "/services/ads-lead-funnels" },
    ],
  },
  "digital-marketing": {
    titleKey: "svc.mkt.title",
    introKey: "svc.mkt.intro",
    metaDescription: "Digital marketing services by Bluluma. SEO, social media marketing, and paid advertising for businesses that want to grow online.",
    sections: [
      { headingKey: "svc.mkt.s1.h", bodyKey: "svc.mkt.s1.b" },
      { headingKey: "svc.mkt.s2.h", bodyKey: "svc.mkt.s2.b" },
      { headingKey: "svc.mkt.s3.h", bodyKey: "svc.mkt.s3.b" },
      { headingKey: "svc.mkt.s4.h", bodyKey: "svc.mkt.s4.b" },
    ],
    relatedInsights: ["how-to-build-a-website-that-converts", "best-website-design-for-small-businesses"],
    relatedServices: [
      { titleKey: "svc.web-design.title", to: "/services/web-design" },
      { titleKey: "svc.ai.title", to: "/services/ai-automation" },
    ],
  },
};

const ServiceDetail = () => {
  const { slug } = useParams();
  const { t, lang } = useLang();
  const zh = lang === "zh";
  const service = slug ? serviceData[slug] : undefined;

  if (slug === "branding-design") return <BrandingDesignPage />;
  if (slug === "web-design") return <ConversionWebsitesPage />;
  if (slug === "ai-automation") return <ServiceLanding slug="ai" />;
  if (slug === "seo-aeo") return <ServiceLanding slug="seo" />;
  if (slug === "ads-lead-funnels") return <ServiceLanding slug="ads" />;
  if (slug === "social-media-video") return <ServiceLanding slug="social" />;

  if (!service) {
    return (
      <div className="section-container section-padding">
        <h1 className="text-2xl font-bold">{t("services.not-found")}</h1>
        <Link to="/services" className="text-primary mt-4 inline-block text-sm">{t("services.back")}</Link>
      </div>
    );
  }

  const relatedArticles = service.relatedInsights
    .map((s) => insights.find((i) => i.slug === s))
    .filter(Boolean);

  return (
    <div className="home-page industry-theme in-page">
      <LightHero title={t(service.titleKey)} sub={t(service.introKey)} crumb={<p className="in-crumb"><Link to="/services">{t("sv.crumb")}</Link> / {t(service.titleKey)}</p>} />
      {slug === "ecommerce-websites" && <EcommerceShowcase />}
      <section className="home-section"><div className="site-container in-open">
        {service.sections.map((x) => <div key={x.headingKey}><h3>{t(x.headingKey)}</h3><p>{t(x.bodyKey)}</p></div>)}
      </div></section>
      {relatedArticles.length > 0 && (
        <section className="home-section home-soft"><div className="site-container in-split">
          <h2 className="home-h2">{t("services.related-insights")}</h2>
          <ul className="in-list">{relatedArticles.map((article) => (
            <li key={article!.slug}><Link to={`/insights/${article!.slug}`}><strong>{zh ? articlesZh[article!.slug]?.title ?? article!.title : article!.title}</strong><span>{zh ? articlesZh[article!.slug]?.excerpt ?? article!.summary : article!.summary}</span></Link></li>
          ))}
          {service.relatedServices.map((rs) => <li key={rs.to}><Link to={rs.to}><strong>{t(rs.titleKey)}</strong><span>{t(rs.titleKey.replace(".title", ".desc"))}</span></Link></li>)}</ul>
        </div></section>
      )}
      <FinalBand title={t("services.detail.cta.title")} body={t("services.detail.cta.text")} to="/proposal" label={t("services.cta.start")} />
    </div>
  );
};

export default ServiceDetail;
