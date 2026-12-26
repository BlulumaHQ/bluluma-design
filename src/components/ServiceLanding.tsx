import { Link } from 'react-router-dom';
import { IconReceptionist as PhoneCall, IconSales as Users, IconMarketing as Megaphone, IconAssistant as FileText, IconManager as LayoutDashboard, IconArrow as ArrowRight, IconFound as Search, IconPin as MapPin, IconSpark as Sparkles, IconReport as LineChart, IconClick as MousePointerClick, IconWin as Target, IconFunnel as Filter, IconOffice as BarChart3, IconServe as CalendarDays, IconPalette as Palette, IconVideo as Clapperboard, IconMessage as MessageCircle } from '@/components/BrandIcons';
import type { ElementType } from 'react';
import { useLang } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { IndustryReveal as Reveal } from '@/components/IndustryReveal';
import { FinalBand, IndexList, Steps } from '@/components/InnerParts';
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

/** A small example of the job being done, one per service. Always labelled as an example. */
function HeroDemo({ slug }: { slug: LandingSlug }) {
  const { lang } = useLang();
  const tt = (en: string, zh: string) => (lang === 'zh' ? zh : en);
  if (slug === 'ai') return (
    <div className="in-demo"><small>{tt('Example: a call you missed at 10:12', '示範：10:12 漏接的一通電話')}</small>
      <div className="in-sms">
        <p className="me">{tt("Sorry we missed you. Is this about a new booking?", '不好意思剛剛沒接到，請問是要預約嗎？')}</p>
        <p>{tt('Yes, anything on Thursday afternoon?', '對，星期四下午還有時間嗎？')}</p>
        <p className="me">{tt('2:30 or 4:00 are open. Which one suits you?', '2:30 和 4:00 都可以，你要哪一個？')}</p>
        <p>2:30</p>
        <p className="ok">{tt('Booked for Thursday, 2:30. You were with a client.', '已約好星期四 2:30。這段時間你在見客人。')}</p>
      </div></div>
  );
  if (slug === 'seo') return (
    <div className="in-demo"><small>{tt('Example: someone asks AI', '示範：有人問 AI')}</small>
      <p className="in-ask">{tt('Who can fix a leaking tap in Richmond today?', '列治文今天誰可以修水龍頭漏水？')}</p>
      <ul className="in-answers"><li><strong>{tt('Your business', '你的公司')}</strong>{tt('Same-day visits, clear prices, recent reviews', '當天到府、價格清楚、有近期評價')}</li><li>{tt('Another company', '另一家公司')}</li><li>{tt('Another company', '另一家公司')}</li></ul></div>
  );
  if (slug === 'ads') return (
    <div className="in-demo"><small>{tt('Example: one click, followed through', '示範：一次點擊，一路跟到底')}</small>
      <ol className="in-path"><li><time>9:14</time>{tt('Sees your ad and taps it', '看到廣告，點進來')}</li><li><time>9:15</time>{tt('Lands on a page about that one offer', '看到專為這個方案做的頁面')}</li><li><time>9:17</time>{tt('Leaves a name and number', '留下姓名和電話')}</li><li><time>9:17</time>{tt('Gets a reply from you', '馬上收到你的回覆')}</li><li><time>9:32</time>{tt('Books a visit', '約好時間')}</li></ol></div>
  );
  return (
    <div className="in-demo"><small>{tt('Example: one week, planned ahead', '示範：排好的一週')}</small>
      <ul className="in-week"><li>{tt('Mon', '週一')}<b>{tt('Before and after photos', '施工前後對照照')}</b></li><li>{tt('Tue', '週二')}</li><li>{tt('Wed', '週三')}<b className="v">{tt('30-second video', '30 秒短影片')}</b></li><li>{tt('Thu', '週四')}</li><li>{tt('Fri', '週五')}<b>{tt('A customer question, answered', '回答一個客人常問的問題')}</b></li><li>{tt('Sat', '週六')}<b className="v">{tt('Behind the scenes', '幕後花絮')}</b></li><li>{tt('Sun', '週日')}</li></ul></div>
  );
}

/** Shared outcome-led service page: hero with a worked example, today/after, what's included, process, connections, FAQ, CTA. */
export default function ServiceLanding({ slug }: { slug: LandingSlug }) {
  const { t, lang } = useLang();
  const c = LANDINGS[slug];
  const k = (s: string) => `sv.${slug}.${s}`;
  const ba = Array.from({ length: Number(t(k('ba.count'))) || 0 }, (_, i) => t(k(`ba.${i + 1}`)).split('|'));
  const inc = c.icons.map((Icon, i) => ({ Icon, title: t(k(`inc.${i + 1}.title`)), body: t(k(`inc.${i + 1}.body`)), items: t(k(`inc.${i + 1}.items`)).split('|') }));
  return (
    <div className="home-page industry-theme ait-page sv-page in-page">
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
          <HeroDemo slug={slug} />
        </div>
      </section>

      <section className="home-section"><div className="site-container"><div className="in-ba">
        <div className="in-ba-head"><span>{t('sv.before')}</span><span>{t('sv.after')}</span></div>
        {ba.map(([before, after], i) => <div key={i} className="in-ba-row"><p>{before}</p><p>{after}</p></div>)}
      </div></div></section>

      <section className="home-section home-soft" id="included"><div className="site-container">
        <h2 className="home-h2">{t('sv.included')}</h2>
        {slug === 'seo' || slug === 'ads'
          ? <div className="in-open">{inc.map(x => <div key={x.title}><h3>{x.title}</h3><p>{x.body}</p><ul>{x.items.map(y => <li key={y}>{y}</li>)}</ul></div>)}</div>
          : <div className="in-ledger">{inc.map(({ Icon, ...x }) => <div key={x.title}><Icon size={46} /><div><h3>{x.title}</h3><p>{x.body}</p></div><ul>{x.items.map(y => <li key={y}>{y}</li>)}</ul></div>)}</div>}
        {c.tools && <p className="in-tools"><strong>{t('sv.tools')}</strong><br />{t(k('tools')).split('|').join(lang === 'zh' ? '、' : ', ')}</p>}
      </div></section>

      {c.calculator && <section className="home-section"><div className="site-container">
        <h2 className="home-h2 ait-lines">{t('calc.title')}</h2><p className="home-section-description">{t('calc.body')}</p>
        <Reveal delay={100}><CostCalculator /></Reveal>
      </div></section>}

      <section className={`home-section ${c.calculator ? 'home-soft' : ''}`}><div className="site-container">
        <h2 className="home-h2">{t('sv.how')}</h2>
        <Steps items={[1, 2, 3, 4].map(i => ({ h: t(`ait.process.${i}.title`), b: t(`ait.process.${i}.body`) }))} />
      </div></section>

      <section className={`home-section ${c.calculator ? '' : 'home-soft'}`}><div className="site-container in-split">
        <h2 className="home-h2">{t('sv.faq')}</h2>
        <Faq prefix={`sv.${slug}.faq`} count={c.faq} />
      </div></section>

      <section className={`home-section svx-grow ${c.calculator ? 'home-soft' : ''}`}><div className="site-container">
        <h2 className="home-h2">{t('sv.connects')}</h2><p className="home-section-description">{t('sv.connectsBody')}</p>
        <div className="ait-addon-links">{([['/healthcare', 'link.healthcare'], ['/real-estate', 'link.realEstate'], ['/presale', 'link.presale']] as const).map(([to, key]) => <Button key={to} asChild variant="link" className="home-text-link"><Link to={to}>{t(key)}</Link></Button>)}</div>
      </div>
        <IndexList items={c.related.map(r => ({ to: LANDINGS[r].path, title: t(TITLE[r]), body: t(BLURB[r]) }))} />
      </section>

      <FinalBand title={t('sv.final.title')} body={t('sv.final.body')} to="/consultation" label={t('sv.cta.consult')} />
    </div>
  );
}
