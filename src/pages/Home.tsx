import SiteBrowserFrame from '@/components/SiteBrowserFrame';
import { Link } from 'react-router-dom';
import { IconReceptionist as PhoneCall, IconSales as Users, IconMarketing as Megaphone, IconAssistant as FileText, IconManager as LayoutDashboard, IconArrow as ArrowRight, IconCheck as Check, IconFound as Search, IconWin as UserCheck, IconServe as HeartHandshake, IconOffice as BarChart3, IconCheck as CheckIcon } from '@/components/BrandIcons';
import { useLang } from '@/lib/i18n';
import HomeTestimonials from '@/components/HomeTestimonials';
import { useMemo, type ReactNode } from 'react';
import { HeroStage, type HeroSlide } from '@/components/hero-stage';
import FeedPortfolioCard from '@/components/FeedPortfolioCard';
import { usePortfolioFeed } from '@/lib/portfolioFeed';
import { selectHomepageProjects } from '@/lib/homepagePortfolio';
import { BrandCard } from '@/pages/Branding';
import CostCalculator from '@/components/CostCalculator';
import { SONY_PHOTO } from '@/components/MeetSony';
import { IndustryReveal as Reveal } from '@/components/IndustryReveal';
import { Button } from '@/components/ui/button';
import IntroFilm from '@/components/IntroFilm';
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

/** TeamDashboard keeps its per-visitor stats; the homepage hero shows the solo-business view. */
const ROLES = ['solo', 'owner', 'clinic', 'realtor', 'presale'] as const;
type Role = typeof ROLES[number];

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

/* ───────── Homepage hero — Hero工廠 H04 Split Screen ─────────
   Slide 1 designed (flow canvas + live AI-team dashboard), slides 2–5 photos.
   Each slide: solid navy panel on the left, image visible on the right.
   Header is sticky (76px) above the hero.
   Sizes (Hero工廠 round 2): phone max(440, min(560, 100svh − 76 − 120)), tablet portrait min(70svh, 640),
   laptop/desktop min(80svh, 750, 100svh − 76 − 64) but never below 460, so the next section peeks. */
const HERO_H = 'h-[max(440px,min(560px,calc(100svh-196px)))] md:h-[min(70svh,640px)] lg:h-[max(460px,min(80svh,750px,calc(100svh-140px)))]';

type Cta = { to: string; label: string };
function CtaLink({ to, children, className }: { to: string; children: ReactNode; className: string }) {
  return to.startsWith('#') ? <a href={to} className={className}>{children}</a> : <Link to={to} className={className}>{children}</Link>;
}

function SplitCopy({ eyebrow, t1, t2, body, primary, secondary, extra, note, main = false, aside }: {
  eyebrow: string; t1: string; t2: string; body: string; primary: Cta; secondary: Cta; extra?: Cta; note?: string; main?: boolean; aside?: ReactNode;
}) {
  const H = main ? 'h1' : 'h2';
  return (
    <div className="relative h-full">
      <div aria-hidden className="bh-panel absolute inset-y-0 left-0 w-full lg:w-[54%]" />
      <div className="site-container relative grid h-full items-center pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div className="max-w-[560px]">
          <span data-hero-in className="site-eyebrow bh-eyebrow">{eyebrow}</span>
          <H data-hero-title className="bh-title">{t1}<br /><em>{t2}</em></H>
          <p data-hero-in className="bh-body">{body}</p>
          <div data-hero-in className="ait-hero-actions !mt-7">
            <Button asChild variant="siteLight"><CtaLink to={primary.to} className="">{primary.label}</CtaLink></Button>
            <CtaLink to={secondary.to} className="ait-hero-link">{secondary.label} <ArrowRight size={16} /></CtaLink>
            {extra && <CtaLink to={extra.to} className="ait-hero-link">{extra.label} <ArrowRight size={16} /></CtaLink>}
          </div>
          {note && <small data-hero-in className="ait-hero-note">{note}</small>}
        </div>
        {aside}
      </div>
    </div>
  );
}

function HomeHero() {
  const { t } = useLang();
  const consult: Cta = { to: '/consultation', label: t('ait.hero.cta') };
  const ownerConsult: Cta = { to: '/consultation?team=owner', label: t('ait.hero.cta') };
  const slides: HeroSlide[] = [
    {
      kind: 'designed', canvas: 'flow', reveal: 'fade', textFx: 'words',
      content: <SplitCopy main eyebrow={t('ait.hero.eyebrow')} t1={t('ait.hero.title1')} t2={t('ait.hero.title2')} body={t('ait.hero.body')}
        primary={consult} secondary={{ to: '#film', label: t('film.play') }} note={t('ait.hero.note')}
        aside={<div data-hero-in className="bh-dash hidden lg:block"><TeamDashboard role="solo" /></div>} />,
    },
    {
      kind: 'photo', src: '/images/home/small-business-owner-client-meeting-cafe.webp', alt: t('hs.owner.alt'), reveal: 'shutters', textFx: 'chars',
      content: <SplitCopy eyebrow={t('role.owner')} t1={t('hs.owner.t1')} t2={t('hs.owner.t2')} body={t('role.owner.body')}
        primary={ownerConsult} secondary={{ to: '#ai-team', label: t('role.owner.cta2') }} />,
    },
    {
      kind: 'photo', src: '/images/hero/friendly-dental-centre-richmond-website-design.webp', alt: t('hs.clinic.alt'), reveal: 'circle', textFx: 'lines',
      content: <SplitCopy eyebrow={t('role.clinic')} t1={t('hs.clinic.t1')} t2={t('hs.clinic.t2')} body={t('role.clinic.body')}
        primary={ownerConsult} secondary={{ to: '/healthcare', label: t('role.clinic.cta2') }} />,
    },
    {
      kind: 'photo', src: '/images/hero/eric-kim-realty-vancouver-realtor-website.webp', alt: t('hs.realtor.alt'), reveal: 'diagonal', textFx: 'blur',
      content: <SplitCopy eyebrow={t('role.realtor')} t1={t('hs.realtor.t1')} t2={t('hs.realtor.t2')} body={t('role.realtor.body')}
        primary={consult} secondary={{ to: '/real-estate', label: t('role.realtor.cta2') }} extra={{ to: '/presale', label: t('role.presale.cta2') }} />,
    },
    {
      kind: 'photo', src: '/images/home/business-owner-weekend-with-kids-seawall.webp', alt: t('tb.3.alt'), reveal: 'zoom', textFx: 'chars',
      content: <SplitCopy eyebrow={t('role.solo')} t1={t('hs.time.t1')} t2={t('hs.time.t2')} body={t('hs.time.body')}
        primary={consult} secondary={{ to: '#ai-team', label: t('ait.hero.cta2') }} />,
    },
  ];
  return (
    <HeroStage
      slides={slides}
      className={`bh-stage site-dark ${HERO_H}`}
      overlay="rgba(14,19,32,0.12)"
      designedBg="radial-gradient(110% 90% at 80% 45%, #1f2a48 0%, #121828 55%, #0e1320 100%)"
      canvasColor="#7FA2EC"
      accent="#D6EF5F"
    />
  );
}

export default function Home() {
  const { t, lang } = useLang();
  const shotLang = lang === 'zh' ? 'zh' : 'en';
  const { items } = usePortfolioFeed();
  const sites = useMemo(() => selectHomepageProjects(items).slice(0, 3), [items]);
  const root = useHomeMotion(lang);
  return <div ref={root} className="home-page industry-theme ait-page">
    <HomeHero />

    <section className="home-trust"><div className="site-container"><span>{t('home.trust')}</span><p>Tsai Orthodontics <i>·</i> Eric Kim Realty <i>·</i> TTOP Chicken <i>·</i> K. Chen Construction <i>·</i> Bisou Hair Salon</p></div></section>

    <IntroFilm />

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
