import { useEffect, useMemo, useRef, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IconReceptionist, IconSales, IconMarketing, IconAssistant, IconManager, IconArrow as ArrowRight } from '@/components/BrandIcons';
import { useLang } from '@/lib/i18n';
import HomeTestimonials from '@/components/HomeTestimonials';
import FeedPortfolioCard from '@/components/FeedPortfolioCard';
import { usePortfolioFeed } from '@/lib/portfolioFeed';
import { selectHomepageProjects } from '@/lib/homepagePortfolio';
import { BrandCard } from '@/pages/Branding';
import CostCalculator from '@/components/CostCalculator';
import { SONY_PHOTO } from '@/components/MeetSony';
import { prefersReducedMotion, useCustomCursor, useMagnetic, useSmoothScroll } from '@/hooks/useMotionKit';
import '@/styles/motion-home.css';

gsap.registerPlugin(ScrollTrigger);

/** Static, SEO-named screenshots of shipped sites (public/images/hero) for the hero stack. */
const STACK = [
  ['tsai-orthodontics-vancouver-website-design', 'Tsai Orthodontics'],
  ['eric-kim-realty-vancouver-realtor-website', 'Eric Kim Realty'],
  ['one-park-richmond-presale-website', 'One Park Richmond'],
  ['ttop-chicken-richmond-restaurant-website', 'TTOP Chicken'],
  ['friendly-dental-centre-richmond-website-design', 'Friendly Dental Centre'],
  ['k-chen-construction-vancouver-website', 'K. Chen Construction'],
  ['shootingstar-travel-website-design', 'Shooting Star Travel'],
  ['elevate-international-education-website-design', 'Elevate International Education'],
] as const;

const TEAM = [IconReceptionist, IconSales, IconMarketing, IconAssistant, IconManager];
const TIMEBACK = ['one-person-business-owner-leaving-studio-early', 'small-business-owner-client-meeting-cafe', 'business-owner-weekend-with-kids-seawall'];

/** Wraps each line in a mask so it can slide up from below. */
const Lines = ({ lines, className = '' }: { lines: string[]; className?: string }) => (
  <>{lines.map((l, i) => <span key={i} className={`mh-line ${className}`}><span className="mh-line-in">{l}</span></span>)}</>
);

export default function HomeMotion() {
  const { t, lang } = useLang();
  const root = useRef<HTMLDivElement>(null);
  const { items } = usePortfolioFeed();
  const sites = useMemo(() => selectHomepageProjects(items).slice(0, 6), [items]);
  const zh = lang === 'zh';

  useSmoothScroll();
  useCustomCursor(root);
  useMagnetic(root);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) { el?.classList.add('is-static'); return; }
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Intro: headline lines rise out of their masks, stack cascades in.
      gsap.from('.mh-hero .mh-line-in', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.09, delay: 0.15 });
      gsap.from('.mh-hero-fade', { opacity: 0, y: 20, duration: 1, ease: 'power3.out', delay: 0.6, stagger: 0.08 });
      gsap.from('.mh-card', { opacity: 0, y: 120, rotateX: -25, duration: 1.4, ease: 'expo.out', stagger: { each: 0.06, from: 'end' }, delay: 0.2 });

      mm.add('(min-width: 900px)', () => {
        // Hero: pinned; the cascade opens up and flies off one site at a time.
        const cards = gsap.utils.toArray<HTMLElement>('.mh-card');
        const tl = gsap.timeline({ scrollTrigger: { trigger: '.mh-hero', start: 'top 76px', end: '+=260%', scrub: 0.8, pin: true, invalidateOnRefresh: true } });
        tl.to('.mh-hero-copy', { yPercent: -40, opacity: 0, ease: 'none', duration: 1.2 }, 0)
          .to('.mh-stage', { x: () => { const r = el.querySelector('.mh-stage')!.getBoundingClientRect(); return window.innerWidth / 2 - (r.left + r.width * 0.62); }, ease: 'none', duration: 1.2 }, 0)
          .to('.mh-stack', { rotateY: 0, rotateX: 0, scale: 1.06, ease: 'none', duration: 1.2 }, 0)
          .to('.mh-stack-caption', { opacity: 1, y: 0, duration: 0.4 }, 0.8);
        // Front card leaves first; the last site stays on screen.
        cards.slice(1).reverse().forEach((c, i) => {
          tl.to(c, { yPercent: -170, rotateX: 30, opacity: 0, ease: 'power2.in', duration: 0.7 }, 1.2 + i * 0.42);
        });

        // AI team: horizontal pinned track.
        const track = el.querySelector<HTMLElement>('.mh-team-track');
        if (track) {
          gsap.to(track, {
            x: () => -(track.scrollWidth - window.innerWidth + 80), ease: 'none',
            scrollTrigger: { trigger: '.mh-team', start: 'top top', end: () => `+=${track.scrollWidth - window.innerWidth}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
          });
          gsap.to('.mh-team-progress i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.mh-team', start: 'top top', end: () => `+=${track.scrollWidth - window.innerWidth}`, scrub: true } });
        }

        // Work: columns drift at different speeds.
        gsap.utils.toArray<HTMLElement>('.mh-work-col').forEach((col, i) => {
          gsap.fromTo(col, { y: i === 1 ? 160 : 0 }, { y: i === 1 ? -160 : -60, ease: 'none', scrollTrigger: { trigger: '.mh-work', start: 'top bottom', end: 'bottom top', scrub: true } });
        });
      });

      // Headline reveals for every section title.
      gsap.utils.toArray<HTMLElement>('.mh-reveal').forEach((h) => {
        gsap.from(h.querySelectorAll('.mh-line-in'), { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: h, start: 'top 85%' } });
      });
      gsap.utils.toArray<HTMLElement>('.mh-up').forEach((n) => {
        gsap.from(n, { y: 50, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 88%' } });
      });

      // Marquee: base drift, speeds up and flips with scroll velocity.
      gsap.utils.toArray<HTMLElement>('.mh-marquee-row').forEach((row, i) => {
        const dir = i % 2 ? 1 : -1;
        const loop = gsap.to(row, { xPercent: dir * -50, ease: 'none', duration: 28, repeat: -1 });
        if (dir > 0) loop.progress(0.5);
        ScrollTrigger.create({
          trigger: '.mh-marquee', start: 'top bottom', end: 'bottom top',
          onUpdate: (s) => { gsap.to(loop, { timeScale: (s.direction) * (1 + Math.min(Math.abs(s.getVelocity()) / 400, 4)), duration: 0.3, overwrite: true }); },
        });
      });

      // Parallax photos.
      gsap.utils.toArray<HTMLElement>('.mh-parallax img').forEach((img) => {
        gsap.fromTo(img, { yPercent: -12 }, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });

      // Count-up stats.
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((n) => {
        const to = Number(n.dataset.count);
        const o = { v: 0 };
        gsap.to(o, { v: to, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 90%' }, onUpdate: () => { n.textContent = `${Math.round(o.v)}${n.dataset.suffix ?? ''}`; } });
      });

      // Statement: giant line slides across as you pass.
      gsap.fromTo('.mh-statement-in', { xPercent: 10 }, { xPercent: -45, ease: 'none', scrollTrigger: { trigger: '.mh-statement', start: 'top bottom', end: 'bottom top', scrub: true } });

      // Final: big words scale up into place.
      gsap.fromTo('.mh-final-big', { scale: 0.45, opacity: 0.2 }, { scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.mh-final', start: 'top bottom', end: 'center center', scrub: true } });

      ScrollTrigger.refresh();
      return () => mm.revert();
    }, el);
    return () => ctx.revert();
  }, [lang, sites.length]);

  const heroLines = [t('mh.hero.l1'), t('mh.hero.l2'), t('mh.hero.l3')];
  const marquee = t('mh.marquee').split('|');
  const workCols = [
    [sites[0], 'friendly-dental', sites[3]],
    [sites[1], sites[4], 'kchen-construction'],
    ['secret-builders-society', sites[2], sites[5]],
  ];

  return (
    <div ref={root} className={`mh ${zh ? 'mh-zh' : ''}`}>
      {/* ───── HERO ───── */}
      <section className="mh-hero" aria-labelledby="mh-h1">
        <div className="mh-hero-glow" aria-hidden />
        <div className="mh-hero-copy">
          <p className="mh-kicker mh-hero-fade">{t('mh.hero.kicker')}</p>
          <h1 id="mh-h1" className="mh-h1">
            {heroLines.map((l, i) => (
              <span key={i} className="mh-line"><span className="mh-line-in">
                {l.split(t('mh.hero.accent')).map((part, j, arr) => <span key={j}>{part}{j < arr.length - 1 && <em>{t('mh.hero.accent')}</em>}</span>)}
              </span></span>
            ))}
          </h1>
          <div className="mh-hero-row mh-hero-fade">
            <p className="mh-hero-body">{t('ait.hero.body')}</p>
            <div className="mh-hero-ctas">
              <Link to="/consultation" className="mh-btn" data-magnetic>{t('ait.hero.cta')} <ArrowRight size={16} /></Link>
              <a href="#ai-team" className="mh-link">{t('ait.hero.cta2')}</a>
            </div>
          </div>
          <span className="mh-scroll-cue mh-hero-fade" aria-hidden><i />{t('mh.hero.scroll')}</span>
        </div>

        <div className="mh-stage" aria-hidden>
          <div className="mh-stack">
            {STACK.map(([slug, name], i) => (
              <figure key={slug} className="mh-card" style={{ '--i': i } as CSSProperties}>
                <div className="mh-card-bar"><i /><i /><i /><span>{name}</span></div>
                <img src={`/images/hero/${slug}.webp`} alt="" width={1554} height={739} loading={i > 2 ? 'lazy' : 'eager'} decoding="async" />
              </figure>
            ))}
          </div>
          <p className="mh-stack-caption">{t('mh.hero.stack')}</p>
        </div>
        <p className="sr-only">{t('mh.hero.stack')}: {STACK.map(s => s[1]).join(', ')}</p>
      </section>

      {/* ───── TRUST + MARQUEE ───── */}
      <section className="mh-trust"><p><span>{t('home.trust')}</span> Tsai Orthodontics · Eric Kim Realty · TTOP Chicken · K. Chen Construction · Bisou Hair Salon</p></section>
      <section className="mh-marquee" aria-hidden>
        {[0, 1].map(r => (
          <div key={r} className="mh-marquee-row">
            {[...marquee, ...marquee].map((w, i) => <span key={i} className={i % 2 ? 'is-outline' : ''}>{w}<b>✦</b></span>)}
          </div>
        ))}
      </section>

      {/* ───── COST ───── */}
      <section className="mh-section mh-light" id="cost">
        <div className="mh-wrap">
          <div className="mh-split">
            <h2 className="mh-h2 mh-reveal"><Lines lines={t('calc.title').split('\n')} /></h2>
            <p className="mh-lead mh-up">{t('calc.body')}</p>
          </div>
          <div className="mh-up home-page mh-legacy"><CostCalculator /></div>
        </div>
      </section>

      {/* ───── AI TEAM (horizontal) ───── */}
      <section className="mh-team" id="ai-team">
        <div className="mh-team-head mh-wrap">
          <span className="mh-kicker">{t('mh.team.kicker')}</span>
          <h2 className="mh-h2 mh-reveal"><Lines lines={[t('ait.team.title')]} /></h2>
          <p className="mh-lead">{t('ait.team.body')}</p>
          <div className="mh-team-progress" aria-hidden><i /></div>
        </div>
        <div className="mh-team-track">
          {TEAM.map((Icon, i) => (
            <article key={i} className="mh-dept">
              <span className="mh-dept-num">0{i + 1}</span>
              <Icon size={44} className="mh-dept-icon" />
              <h3>{t(`ait.team.${i + 1}.title`)}</h3>
              <p>{t(`ait.team.${i + 1}.body`)}</p>
              <small>{t(`ait.dash.r${i + 1}.stat`)}</small>
            </article>
          ))}
          <div className="mh-dept mh-dept-cta">
            <h3>{t('ait.final.title')}</h3>
            <Link to="/consultation" className="mh-btn" data-magnetic>{t('ait.hero.cta')} <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* ───── TIME BACK ───── */}
      <section className="mh-section mh-light">
        <div className="mh-wrap">
          <div className="mh-split">
            <h2 className="mh-h2 mh-reveal"><Lines lines={t('tb.title').split('\n')} /></h2>
            <p className="mh-lead mh-up">{t('tb.body')}</p>
          </div>
          <div className="mh-tb">
            {TIMEBACK.map((slug, i) => (
              <figure key={slug} className={`mh-tb-card mh-up mh-tb-${i + 1}`}>
                <div className="mh-parallax">
                  <img src={`/images/home/${slug}.webp`} srcSet={`/images/home/${slug}-sm.webp 900w, /images/home/${slug}.webp 1536w`} sizes="(max-width: 900px) 100vw, 40vw" width={1536} height={1024} loading="lazy" decoding="async" alt={t(`tb.${i + 1}.alt`)} />
                  <span className="mh-chip">{t(`tb.${i + 1}.chip`)}</span>
                </div>
                <figcaption><span>0{i + 1}</span><h3>{t(`tb.${i + 1}.title`)}</h3><p>{t(`tb.${i + 1}.body`)}</p></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ───── STATEMENT ───── */}
      <section className="mh-statement" aria-label={t('mh.statement')}>
        <p className="mh-statement-in" aria-hidden>{t('mh.statement')}</p>
      </section>

      {/* ───── PROOF ───── */}
      <section className="mh-section">
        <div className="mh-wrap mh-proof">
          <div className="mh-proof-photo mh-parallax"><img src={SONY_PHOTO} alt={t('sony.alt')} width={800} height={800} loading="lazy" decoding="async" /></div>
          <div>
            <h2 className="mh-h2 mh-reveal"><Lines lines={t('ait.proof.title').split('​')} /></h2>
            <p className="mh-lead mh-up">{t('ait.proof.body')}</p>
            <dl className="mh-stats">
              {[['10', '+', 's1'], ['1', '', 's2'], ['10', '', 's3'], ['35', '', 's4']].map(([n, suf, k]) => (
                <div key={k}><dt data-count={n} data-suffix={suf}>{n}{suf}</dt><dd>{t(`ait.proof.${k}`)}</dd></div>
              ))}
            </dl>
            <Link to="/agency" className="mh-link">{t('ait.proof.link')}</Link>
          </div>
        </div>
      </section>

      {/* ───── WORK ───── */}
      <section className="mh-section mh-work" id="work">
        <div className="mh-wrap">
          <div className="mh-split">
            <div>
              <span className="mh-kicker">{t('mh.work.kicker')}</span>
              <h2 className="mh-h2 mh-reveal"><Lines lines={[t('work.home.title')]} /></h2>
            </div>
            <p className="mh-lead mh-up">{t('work.home.body')}</p>
          </div>
          <div className="mh-work-grid home-page mh-legacy">
            {workCols.map((col, c) => (
              <div key={c} className="mh-work-col">
                {col.map((it, i) => typeof it === 'string'
                  ? <div key={it} className="mh-work-item" data-cursor={t('mh.work.view')}><BrandCard slug={it} /></div>
                  : it ? <div key={it.id} className="mh-work-item" data-cursor={t('mh.work.view')}><FeedPortfolioCard item={it} autoScrollOnHover /></div> : <div key={`e${i}`} />)}
              </div>
            ))}
          </div>
          <div className="mh-work-links">
            <Link to="/portfolio" className="mh-btn mh-btn-ghost" data-magnetic>{t('work.home.allSites')}</Link>
            <Link to="/branding" className="mh-btn mh-btn-ghost" data-magnetic>{t('work.home.allBrands')}</Link>
          </div>
        </div>
      </section>

      {/* ───── PROCESS ───── */}
      <section className="mh-section mh-light">
        <div className="mh-wrap mh-process">
          <h2 className="mh-h2 mh-reveal mh-sticky"><Lines lines={[t('ait.process.title')]} /></h2>
          <ol>
            {[1, 2, 3, 4].map(i => (
              <li key={i} className="mh-up"><span>0{i}</span><div><h3>{t(`ait.process.${i}.title`)}</h3><p>{t(`ait.process.${i}.body`)}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───── PRICING ───── */}
      <section className="mh-section">
        <div className="mh-wrap">
          <div className="mh-split">
            <h2 className="mh-h2 mh-reveal"><Lines lines={[t('ait.pricing.title')]} /></h2>
            <p className="mh-lead mh-up">{t('ait.pricing.body')}</p>
          </div>
          <div className="mh-pricing">
            {(['solo', 'owner'] as const).map(k => (
              <div key={k} className="mh-price-card mh-up">
                <h3>{t(`ait.pricing.${k}.title`)}</h3>
                <p>{t(`ait.pricing.${k}.body`)}</p>
                <Link to={k === 'owner' ? '/consultation?team=owner' : '/consultation'} className={`mh-btn ${k === 'owner' ? 'mh-btn-ghost' : ''}`} data-magnetic>{t('ait.pricing.cta')} <ArrowRight size={16} /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── TESTIMONIALS ───── */}
      <section className="mh-section mh-light mh-testimonials">
        <div className="mh-wrap">
          <h2 className="mh-h2 mh-reveal"><Lines lines={[t('home.testimonials.heading')]} /></h2>
          <div className="mh-up home-page mh-legacy"><HomeTestimonials /></div>
        </div>
      </section>

      {/* ───── FINAL ───── */}
      <section className="mh-final">
        <p className="mh-final-big" aria-hidden>{t('mh.final.big')}</p>
        <h2 className="mh-final-title">{t('ait.final.title')}</h2>
        <p className="mh-lead">{t('ait.final.body')}</p>
        <Link to="/consultation" className="mh-btn mh-btn-xl" data-magnetic>{t('ait.hero.cta')} <ArrowRight size={18} /></Link>
      </section>
    </div>
  );
}
