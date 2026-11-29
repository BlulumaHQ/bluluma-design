import { Link } from 'react-router-dom';
import { IconReceptionist as PhoneCall, IconSales as Users, IconMarketing as Megaphone, IconAssistant as FileText, IconManager as LayoutDashboard, IconArrow as ArrowRight, IconCheck as Check, IconFound as Search, IconPin as MapPin, IconSpark as Sparkles, IconReport as LineChart, IconClick as MousePointerClick, IconWin as Target, IconFunnel as Filter, IconOffice as BarChart3, IconServe as CalendarDays, IconPalette as Palette, IconVideo as Clapperboard, IconMessage as MessageCircle } from '@/components/BrandIcons';
import type { ElementType } from 'react';
import { useLang } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { IndustryReveal as Reveal } from '@/components/IndustryReveal';
import { Faq } from '@/components/ConversionWebsitesPage';
import CostCalculator from '@/components/CostCalculator';

export type LandingSlug = 'ai' | 'seo' | 'ads' | 'social';

interface LandingConfig {
  path: string;
  icons: ElementType[];
  faq: number;
  tools?: boolean;
  calculator?: boolean;
  related: LandingSlug[];
}

export const LANDINGS: Record<LandingSlug, LandingConfig> = {
  ai: { path: '/services/ai-automation', icons: [PhoneCall, Users, Megaphone, FileText, LayoutDashboard], faq: 5, tools: true, calculator: true, related: ['seo', 'ads', 'social'] },
  seo: { path: '/services/seo-aeo', icons: [Search, MapPin, Sparkles, LineChart], faq: 4, related: ['ai', 'ads', 'social'] },
  ads: { path: '/services/ads-lead-funnels', icons: [MousePointerClick, Target, Filter, BarChart3], faq: 4, related: ['ai', 'seo', 'social'] },
  social: { path: '/services/social-media-video', icons: [CalendarDays, Palette, Clapperboard, MessageCircle], faq: 4, related: ['ai', 'ads', 'seo'] },
};

const TITLE: Record<LandingSlug, string> = { ai: 'svc.ai.title', seo: 'sv.card.seo.title', ads: 'sv.card.ads.title', social: 'sv.card.social.title' };
const BLURB: Record<LandingSlug, string> = { ai: 'sv.ov.core.body', seo: 'sv.card.seo.body', ads: 'sv.card.ads.body', social: 'sv.card.social.body' };

/** Shared outcome-led service page: hero, before/after, what's included, process, connections, FAQ, CTA. */
export default function ServiceLanding({ slug }: { slug: LandingSlug }) {
  const { t } = useLang();
  const c = LANDINGS[slug];
  const k = (s: string) => `sv.${slug}.${s}`;
  const ba = Array.from({ length: Number(t(k('ba.count'))) || 0 }, (_, i) => t(k(`ba.${i + 1}`)).split('|'));
  return (
    <div className="home-page industry-theme ait-page sv-page">
      <section className="ait-hero site-dark sv-hero">
        <div className="site-container ait-hero-grid">
          <div className="ait-hero-copy">
            <p className="sv-crumb"><Link to="/services">{t('sv.crumb')}</Link> <span aria-hidden="true">/</span> <span aria-current="page">{t(TITLE[slug])}</span></p>
            <h1>{t(k('h1a'))}<br /><span>{t(k('h1b'))}</span></h1>
            <p>{t(k('sub'))}</p>
            <div className="ait-hero-actions">
              <Button asChild variant="siteLight"><Link to="/consultation">{t('sv.cta.consult')}</Link></Button>
              <a href="#included" className="ait-hero-link">{t('sv.included')} <ArrowRight size={16} /></a>
            </div>
          </div>
          <ul className="sv-outcomes">{t(k('out')).split('|').map(o => <li key={o}><Check size={18} />{o}</li>)}</ul>
        </div>
      </section>

      <section className="home-section"><div className="site-container">
        <Reveal><div className="sv-ba">
          <div className="sv-ba-head"><span>{t('sv.before')}</span><span>{t('sv.after')}</span></div>
          {ba.map(([before, after], i) => <div key={i} className="sv-ba-row"><p className="sv-ba-before">{before}</p><ArrowRight size={18} className="sv-ba-arrow" /><p className="sv-ba-after"><Check size={16} />{after}</p></div>)}
        </div></Reveal>
      </div></section>

      <section className="home-section home-soft" id="included"><div className="site-container">
        <Reveal><h2 className="home-h2">{t('sv.included')}</h2></Reveal>
        <div className={`sv-inc sv-inc-${c.icons.length}`}>{c.icons.map((Icon, i) => <Reveal key={i} delay={i * 60}><article className="home-card sv-inc-card"><span className="ait-big-icon"><Icon size={42} /></span><h3>{t(k(`inc.${i + 1}.title`))}</h3><p>{t(k(`inc.${i + 1}.body`))}</p><ul>{t(k(`inc.${i + 1}.items`)).split('|').map(x => <li key={x}><Check size={14} />{x}</li>)}</ul></article></Reveal>)}</div>
        {c.tools && <Reveal><div className="sv-tools"><h3>{t('sv.tools')}</h3><ul>{t(k('tools')).split('|').map(x => <li key={x}>{x}</li>)}</ul></div></Reveal>}
      </div></section>

      {c.calculator && <section className="home-section"><div className="site-container">
        <Reveal><h2 className="home-h2 ait-lines">{t('calc.title')}</h2><p className="home-section-description">{t('calc.body')}</p></Reveal>
        <Reveal delay={100}><CostCalculator /></Reveal>
      </div></section>}

      <section className={`home-section ${c.calculator ? 'home-soft' : ''}`}><div className="site-container">
        <Reveal><h2 className="home-h2">{t('sv.how')}</h2></Reveal>
        <div className="home-grid-four">{[1, 2, 3, 4].map(i => <Reveal key={i} delay={i * 80}><article className="home-card"><span className="home-step-number">{i}</span><h3>{t(`ait.process.${i}.title`)}</h3><p>{t(`ait.process.${i}.body`)}</p></article></Reveal>)}</div>
      </div></section>

      <section className={`home-section ${c.calculator ? '' : 'home-soft'}`}><div className="site-container">
        <Reveal><h2 className="home-h2">{t('sv.connects')}</h2><p className="home-section-description">{t('sv.connectsBody')}</p></Reveal>
        <div className="home-grid-three sv-related">{c.related.map((r, i) => <Reveal key={r} delay={i * 60}><Link to={LANDINGS[r].path} className="home-card sv-related-card"><h3>{t(TITLE[r])}</h3><p>{t(BLURB[r])}</p><span className="home-text-link">{t('sv.learn')}</span></Link></Reveal>)}</div>
      </div></section>

      <section className="home-section"><div className="site-container sv-faq-wrap">
        <Reveal><h2 className="home-h2">{t('sv.faq')}</h2></Reveal>
        <Reveal delay={100}><Faq prefix={`sv.${slug}.faq`} count={c.faq} /></Reveal>
      </div></section>

      <section className="home-final-section"><div className="site-container"><Reveal><div className="home-final site-dark"><h2>{t('sv.final.title')}</h2><p>{t('sv.final.body')}</p><Button asChild variant="siteLight"><Link to="/consultation">{t('sv.cta.consult')}</Link></Button></div></Reveal></div></section>
    </div>
  );
}
