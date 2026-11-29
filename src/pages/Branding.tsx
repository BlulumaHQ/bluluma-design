import { Link } from 'react-router-dom';
import { useLang } from '@/lib/i18n';
import { BRANDING, boardImage } from '@/lib/brandingProjects';
import WorkTabs from '@/components/WorkTabs';
import SiteFinalCTA from '@/components/SiteFinalCTA';
import { IndustryReveal as Reveal } from '@/components/IndustryReveal';

export const BrandCard = ({ slug }: { slug: string }) => {
  const { lang } = useLang();
  const b = BRANDING.find(x => x.slug === slug)!;
  const zh = lang === 'zh';
  return (
    <Link to={`/branding/${b.slug}`} className="brand-card">
      <span className="brand-card-img"><img src={boardImage(b.slug, true)} width={540} height={675} loading="lazy" decoding="async" alt={zh ? `${b.name} 品牌識別設計` : `${b.name} brand identity design`} /></span>
      <span className="brand-card-meta"><strong>{b.name}</strong><small>{zh ? b.industry.zh : b.industry.en} · {zh ? b.tag.zh : b.tag.en}</small></span>
    </Link>
  );
};

export default function Branding() {
  const { t } = useLang();
  return (
    <div className="site-page site-page-work">
      <section className="site-page-hero section-dark section-border">
        <div className="section-container py-14 md:py-20">
          <h1 className="text-4xl font-bold md:text-5xl">{t('branding.title')}</h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">{t('branding.body')}</p>
          <WorkTabs />
        </div>
      </section>
      <section className="section-border section-subtle-bg">
        <div className="section-container py-12 md:py-16">
          <div className="brand-grid">{BRANDING.map((b, i) => <Reveal key={b.slug} delay={i * 50}><BrandCard slug={b.slug} /></Reveal>)}</div>
        </div>
      </section>
      <SiteFinalCTA />
    </div>
  );
}
