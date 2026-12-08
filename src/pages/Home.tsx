import SiteBrowserFrame from '@/components/SiteBrowserFrame';
import { Link } from 'react-router-dom';
import { IconReceptionist as PhoneCall, IconSales as Users, IconMarketing as Megaphone, IconAssistant as FileText, IconManager as LayoutDashboard, IconArrow as ArrowRight, IconCheck as Check, IconFound as Search, IconWin as UserCheck, IconServe as HeartHandshake, IconOffice as BarChart3, IconCheck as CheckIcon } from '@/components/BrandIcons';
import { useLang } from '@/lib/i18n';
import HomeTestimonials from '@/components/HomeTestimonials';
import { useMemo, useState } from 'react';
import FeedPortfolioCard from '@/components/FeedPortfolioCard';
import { usePortfolioFeed } from '@/lib/portfolioFeed';
import { selectHomepageProjects } from '@/lib/homepagePortfolio';
import { BrandCard } from '@/pages/Branding';
import CostCalculator from '@/components/CostCalculator';
import { SONY_PHOTO } from '@/components/MeetSony';
import { IndustryReveal as Reveal } from '@/components/IndustryReveal';
import { Button } from '@/components/ui/button';
import HomeMarquee from '@/components/HomeMarquee';
import { useHomeMotion } from '@/hooks/useHomeMotion';
import '@/styles/home-motion.css';

const TIMEBACK = ['one-person-business-owner-leaving-studio-early', 'small-business-owner-client-meeting-cafe', 'business-owner-weekend-with-kids-seawall'];

const TEAM = [
  { icon: PhoneCall, tone: 'blue' },
  { icon: Users, tone: 'mint' },
  { icon: Megaphone, tone: 'gold' },
  { icon: FileText, tone: 'violet' },
  { icon: LayoutDashboard, tone: 'ink' },
] as const;

const JOURNEY = [Search, UserCheck, HeartHandshake, BarChart3];

/** Hero "I am…" selector: swaps hero copy, dashboard stats and the second CTA per visitor type. */
const ROLES = ['solo', 'owner', 'clinic', 'realtor', 'presale'] as const;
type Role = typeof ROLES[number];
const ROLE_LINK: Record<Role, string> = { solo: '#ai-team', owner: '#ai-team', clinic: '/healthcare', realtor: '/real-estate', presale: '/presale' };
const ROLE_CONSULT: Record<Role, string> = { solo: '/consultation', owner: '/consultation?team=owner', clinic: '/consultation?team=owner', realtor: '/consultation', presale: '/consultation?team=owner' };

function TeamDashboard({ role }: { role: Role }) {
  const { t } = useLang();
  return (
    <div className="ait-dash" role="img" aria-label={t('ait.dash.aria')}>
      <div className="ait-dash-bar"><i /><i /><i /><span>{t('ait.dash.title')}</span><em><b />{t('ait.dash.live')}</em></div>
      <ul className="ait-dash-rows">
        {TEAM.map((m, i) => (
          <li key={`${role}-${i}`} className={`ait-tone-${m.tone}`} style={{ animationDelay: `${0.15 + i * 0.12}s` }}>
            <span className="ait-dash-avatar"><m.icon size={26} /></span>
            <span className="ait-dash-text"><strong>{t(`ait.dash.r${i + 1}.role`)}</strong><small>{t(role === 'solo' ? `ait.dash.r${i + 1}.stat` : `role.${role}.r${i + 1}`)}</small></span>
            <Check size={16} className="ait-dash-check" />
          </li>
        ))}
      </ul>
      <div className="ait-dash-report">
        <div><small>{t('ait.dash.report.time')}</small><strong>{t('ait.dash.report.body')}</strong></div>
        <span className="ait-dash-approve">{t('ait.dash.report.btn')}</span>
      </div>
    </div>
  );
}

export default function Home() {
  const { t, lang } = useLang();
  const [role, setRole] = useState<Role>('solo');
  const shotLang = lang === 'zh' ? 'zh' : 'en';
  const { items } = usePortfolioFeed();
  const sites = useMemo(() => selectHomepageProjects(items).slice(0, 3), [items]);
  const root = useHomeMotion(lang);
  return <div ref={root} className="home-page industry-theme ait-page">
    <section className="ait-hero site-dark">
      <div className="site-container ait-hero-grid">
        <div className="ait-hero-copy">
          <span className="site-eyebrow">{t('ait.hero.eyebrow')}</span>
          <div className="ait-roles" role="group" aria-label={t('role.label')}>
            <span className="ait-roles-label">{t('role.label')}</span>
            {ROLES.map(r => <button key={r} type="button" className="ait-role" aria-pressed={role === r} onClick={() => setRole(r)}>{t(`role.${r}`)}</button>)}
          </div>
          <h1>{t('ait.hero.title1')}<br /><span>{t('ait.hero.title2')}</span></h1>
          <p key={role} className="ait-role-body">{t(role === 'solo' ? 'ait.hero.body' : `role.${role}.body`)}</p>
          <div className="ait-hero-actions">
            <Button asChild variant="siteLight"><Link to={ROLE_CONSULT[role]}>{t('ait.hero.cta')}</Link></Button>
            {ROLE_LINK[role].startsWith('#')
              ? <a href={ROLE_LINK[role]} className="ait-hero-link">{t(role === 'solo' ? 'ait.hero.cta2' : `role.${role}.cta2`)} <ArrowRight size={16} /></a>
              : <Link to={ROLE_LINK[role]} className="ait-hero-link">{t(`role.${role}.cta2`)} <ArrowRight size={16} /></Link>}
          </div>
          <small className="ait-hero-note">{t('ait.hero.note')}</small>
        </div>
        <TeamDashboard role={role} />
      </div>
    </section>

    <section className="home-trust"><div className="site-container"><span>{t('home.trust')}</span><p>Tsai Orthodontics <i>·</i> Eric Kim Realty <i>·</i> TTOP Chicken <i>·</i> K. Chen Construction <i>·</i> Bisou Hair Salon</p></div></section>

    <HomeMarquee />

    <section className="home-section" id="work-with-sony"><div className="site-container ait-proof">
      <Reveal className="ait-proof-photo"><img src={SONY_PHOTO} alt={t('sony.alt')} width={800} height={800} loading="lazy" decoding="async" /></Reveal>
      <Reveal delay={100}>
        <h2 className="home-h2">{t('ait.proof.title')}</h2>
        <p className="home-section-description">{t('ait.proof.body')}</p>
        <dl className="ait-proof-stats">
          <div><dt>500+</dt><dd>{t('ait.proof.s1')}</dd></div>
          <div><dt>20+</dt><dd>{t('ait.proof.s2')}</dd></div>
          <div><dt>1</dt><dd>{t('ait.proof.s3')}</dd></div>
          <div><dt>10+</dt><dd>{t('ait.proof.s4')}</dd></div>
        </dl>
        <Button asChild variant="link" className="home-text-link"><Link to="/agency">{t('ait.proof.link')}</Link></Button>
      </Reveal>
    </div></section>

    <section className="home-section" id="cost"><div className="site-container">
      <Reveal><h2 className="home-h2 ait-lines">{t('calc.title')}</h2><p className="home-section-description">{t('calc.body')}</p></Reveal>
      <Reveal delay={100}><CostCalculator /></Reveal>
    </div></section>

    <section className="home-section home-soft hm-team" id="ai-team">
      <div className="site-container"><h2 className="home-h2">{t('ait.team.title')}</h2><p className="home-section-description">{t('ait.team.body')}</p></div>
      <div className="hm-team-track">{TEAM.map((m, i) => <article key={i} className={`home-card ait-team-card hm-team-card ait-tone-${m.tone}`}><span className="hm-team-num">0{i + 1}</span><span className="ait-big-icon"><m.icon size={42} /></span><h3>{t(`ait.team.${i + 1}.title`)}</h3><p>{t(`ait.team.${i + 1}.body`)}</p></article>)}</div>
    </section>

    <section className="home-section home-soft hm-team-shot">
    <div className="site-container">
      <Reveal>
        <figure className="ait-proof-shot">
          <SiteBrowserFrame>
            <img src={`/images/home/bluluma-ai-team-office-dashboard-${shotLang}.webp`}
              srcSet={`/images/home/bluluma-ai-team-office-dashboard-${shotLang}-sm.webp 800w, /images/home/bluluma-ai-team-office-dashboard-${shotLang}.webp 1600w`}
              sizes="(max-width: 1200px) 100vw, 1200px" width={1600} height={938}
              alt={t('ait.proof.shot.alt')} loading="lazy" decoding="async" />
          </SiteBrowserFrame>
          <figcaption>{t('ait.proof.shot.caption')}</figcaption>
        </figure>
      </Reveal>
    </div>
    </section>

    <section className="home-section" id="time-back"><div className="site-container">
      <Reveal><h2 className="home-h2 ait-lines">{t('tb.title')}</h2><p className="home-section-description">{t('tb.body')}</p></Reveal>
      <div className="tb-grid">
        {TIMEBACK.map((slug, i) => (
          <Reveal key={slug}><figure className="tb-card">
            <div className="tb-photo">
              <img src={`/images/home/${slug}-sm.webp`} srcSet={`/images/home/${slug}-sm.webp 900w, /images/home/${slug}.webp 1536w`} sizes="(max-width: 760px) 100vw, 33vw" width={900} height={600} loading="lazy" decoding="async" alt={t(`tb.${i + 1}.alt`)} />
              <span className="tb-chip"><CheckIcon size={14} />{t(`tb.${i + 1}.chip`)}</span>
            </div>
            <figcaption><h3>{t(`tb.${i + 1}.title`)}</h3><p>{t(`tb.${i + 1}.body`)}</p></figcaption>
          </figure></Reveal>
        ))}
      </div>
    </div></section>

    <section className="home-section"><div className="site-container">
      <Reveal><h2 className="home-h2 ait-lines">{t('journey.title')}</h2><p className="home-section-description">{t('journey.body')}</p></Reveal>
      <ol className="journey">{JOURNEY.map((Icon, i) => <Reveal key={i} delay={i * 80}><li className="journey-step"><span className="journey-num">{i + 1}</span><Icon size={40} className="journey-icon" /><h3>{t(`journey.${i + 1}.title`)}</h3><p>{t(`journey.${i + 1}.body`)}</p><ul>{t(`journey.${i + 1}.items`).split('|').map(x => <li key={x}>{x}</li>)}</ul></li></Reveal>)}</ol>
      <Reveal><Button asChild variant="link" className="home-text-link journey-link"><Link to="/services">{t('journey.link')}</Link></Button></Reveal>
    </div></section>

    <section className="home-section home-soft" id="work"><div className="site-container">
      <Reveal><h2 className="home-h2">{t('work.home.title')}</h2><p className="home-section-description">{t('work.home.body')}</p></Reveal>
      <div className="home-work-grid">
        {sites.map((item, i) => <Reveal key={item.id} delay={i * 50}><FeedPortfolioCard item={item} autoScrollOnHover /></Reveal>)}
        {['friendly-dental', 'kchen-construction', 'secret-builders-society'].map((slug, i) => <Reveal key={slug} delay={(i + 3) * 50}><BrandCard slug={slug} /></Reveal>)}
      </div>
      <div className="ait-addon-links"><Button asChild variant="link" className="home-text-link"><Link to="/portfolio">{t('work.home.allSites')}</Link></Button><Button asChild variant="link" className="home-text-link"><Link to="/branding">{t('work.home.allBrands')}</Link></Button></div>
    </div></section>

    <section className="home-section home-soft"><div className="site-container">
      <Reveal><h2 className="home-h2">{t('ait.process.title')}</h2></Reveal>
      <div className="home-grid-four">{[1, 2, 3, 4].map(i => <Reveal key={i} delay={i * 80}><article className="home-card"><span className="home-step-number">{i}</span><h3>{t(`ait.process.${i}.title`)}</h3><p>{t(`ait.process.${i}.body`)}</p></article></Reveal>)}</div>
    </div></section>

    <section className="home-section site-dark ait-pricing"><div className="site-container">
      <Reveal><h2 className="home-h2">{t('ait.pricing.title')}</h2><p className="home-section-description">{t('ait.pricing.body')}</p></Reveal>
      <div className="ait-pricing-grid">
        {(['solo', 'owner'] as const).map((k, i) => <Reveal key={k} delay={i * 100}><div className="ait-pricing-card"><h3>{t(`ait.pricing.${k}.title`)}</h3><p>{t(`ait.pricing.${k}.body`)}</p><Button asChild variant={k === 'solo' ? 'siteLight' : 'siteOutline'}><Link to={k === 'owner' ? '/consultation?team=owner' : '/consultation'}>{t('ait.pricing.cta')}</Link></Button></div></Reveal>)}
      </div>
    </div></section>

    <section className="home-section home-soft"><div className="site-container"><Reveal><h2 className="home-h2">{t('home.testimonials.heading')}</h2></Reveal><HomeTestimonials /></div></section>

    <section className="home-final-section"><div className="site-container"><Reveal><div className="home-final site-dark"><h2>{t('ait.final.title')}</h2><p>{t('ait.final.body')}</p><Button asChild variant="siteLight"><Link to="/consultation">{t('ait.hero.cta')}</Link></Button></div></Reveal></div></section>
  </div>;
}
