import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { useLang } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { IconArrow as ArrowRight } from '@/components/BrandIcons';
import '@/styles/home-hero.css';

/**
 * Homepage hero. Four 21:9 photos composed for this space (dark left for the copy, subject complete on the
 * right), so nothing is cropped or enlarged. Slide 1: the owner at dinner, phone face down, while the three
 * jobs of the evening tick themselves off. Each slide has its own copy, reveal and text entrance.
 */
const SECONDS = 7;
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const PHOTOS = [
  { key: 'solo', src: 'business-owner-family-dinner-phone-face-down-vancouver', x: '97%', to: '#film', cta: 'film.play', team: false },
  { key: 'clinic', src: 'dental-clinic-receptionist-helping-patient-vancouver', x: '100%', to: '/healthcare', cta: 'role.clinic.cta2', team: true },
  { key: 'realtor', src: 'realtor-welcoming-couple-home-showing-vancouver', x: '100%', to: '/real-estate', cta: 'role.realtor.cta2', team: false },
  { key: 'time', src: 'father-daughter-first-bike-ride-vancouver-seawall', x: '94%', to: '#ai-team', cta: 'ait.hero.cta2', team: false },
] as const;

const TABS = ['role.solo', 'role.clinic', 'role.realtor', 'hh.time.tab'];

const Tick = () => <svg viewBox="0 0 20 20" aria-hidden><circle cx="10" cy="10" r="10" /><path d="m5.8 10.3 2.8 2.8 5.6-6" /></svg>;

export default function HomeHero() {
  const { t, lang } = useLang();
  const root = useRef<HTMLElement>(null);
  const prev = useRef(0);
  const [cur, setCur] = useState(0);
  const [held, setHeld] = useState(false);
  // The later slides' photos wait until the first screen is ready, so they never compete with it on slow phones.
  const [photos, setPhotos] = useState(false);
  const go = useCallback((n: number) => setCur((n + TABS.length) % TABS.length), []);

  useEffect(() => {
    if (cur > 0) setPhotos(true);
    const id = setTimeout(() => setPhotos(true), 2500);
    return () => clearTimeout(id);
  }, [cur]);

  useEffect(() => {
    const el = root.current;
    if (!el || reduced()) return;
    gsap.registerPlugin(SplitText);
    const from = prev.current;
    const first = from === cur;
    prev.current = cur;
    const slides = el.querySelectorAll<HTMLElement>('.hh-slide');
    const now = slides[cur];
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      slides.forEach((s, i) => gsap.set(s, { zIndex: i === cur ? 2 : i === from ? 1 : 0, autoAlpha: i === cur || i === from ? 1 : 0 }));
      const art = now.querySelector('.hh-art');
      // the old copy leaves first, so two headlines never overlap
      if (!first) tl.to(slides[from].querySelectorAll('.hh-copy, .hh-notes'), { autoAlpha: 0, duration: .22, ease: 'power2.in' }, 0);
      const hex = (r: number) => `polygon(${[[0, -1], [.866, -.5], [.866, .5], [0, 1], [-.866, .5], [-.866, -.5]].map(([x, y]) => `calc(76% + ${x * r}vmax) calc(50% + ${y * r}vmax)`).join(',')})`;
      if (!first && art) {
        if (cur === 0) tl.fromTo(art, { yPercent: 100 }, { yPercent: 0, duration: .9, ease: 'power4.inOut' }, 0);
        if (cur === 1) tl.fromTo(art, { clipPath: hex(0) }, { clipPath: hex(130), duration: 1.2, ease: 'power3.inOut', clearProps: 'clipPath' }, 0);
        if (cur === 2) tl.fromTo(art, { clipPath: 'polygon(100% 0,100% 0,140% 100%,140% 100%)' }, { clipPath: 'polygon(-40% 0,100% 0,140% 100%,0% 100%)', duration: 1, ease: 'power4.inOut', clearProps: 'clipPath' }, 0);
        if (cur === 3) tl.fromTo(art, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1, ease: 'power4.inOut', clearProps: 'clipPath' }, 0);
      }
      const at = first ? 0 : .5;
      const title = now.querySelector('.hh-title');
      if (title && !first) {
        const kind = ['lines', 'words', 'chars', 'lines'][cur];
        const split = SplitText.create(title, kind === 'lines' ? { type: 'lines', mask: 'lines' } : { type: kind === 'chars' ? 'chars,words' : 'words' });
        const parts = kind === 'lines' ? split.lines : kind === 'chars' ? split.chars : split.words;
        tl.from(parts, kind === 'lines' ? { yPercent: 105, duration: .7, ease: 'expo.out', stagger: .08 }
          : kind === 'chars' ? { yPercent: 60, autoAlpha: 0, duration: .6, ease: 'expo.out', stagger: .02 }
          : { autoAlpha: 0, filter: 'blur(12px)', duration: .7, ease: 'power3.out', stagger: .07 }, at);
        tl.from(now.querySelectorAll('.hh-in'), { autoAlpha: 0, y: 16, duration: .5, ease: 'power3.out', stagger: .07 }, at + .2);
      }
      tl.from(now.querySelectorAll('.hh-chip'), { scale: .6, autoAlpha: 0, duration: .45, ease: 'back.out(2)', stagger: .4 }, at + .9);
    }, el);
    return () => ctx.revert();
  }, [cur, lang]);

  // The current photo drifts against the cursor and the ticks drift with it, so the scene has depth.
  useEffect(() => {
    const el = root.current;
    if (!el || reduced() || !window.matchMedia('(hover: hover) and (min-width: 1024px)').matches) return;
    const near = (sel: string, d: number) => [...el.querySelectorAll<HTMLElement>(sel)].map(n => ({
      x: gsap.quickTo(n, 'x', { duration: .9, ease: 'power3' }), y: gsap.quickTo(n, 'y', { duration: .9, ease: 'power3' }), d,
    }));
    const layers = [...near('.hh-photo', -18), ...near('.hh-notes', 14)];
    gsap.set(el.querySelectorAll('.hh-photo'), { scale: 1.03 });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      layers.forEach(l => { l.x(px * l.d); l.y(py * l.d * .6); });
    };
    el.addEventListener('pointermove', move);
    return () => el.removeEventListener('pointermove', move);
  }, [photos]);

  const arrow = <ArrowRight size={16} />;
  return (
    <section ref={root} className="hh site-dark" aria-roledescription="carousel" aria-label={t('hh.label')} data-held={held}
      onFocusCapture={e => { if ((e.target as Element).matches(':focus-visible')) setHeld(true); }} onBlurCapture={() => setHeld(false)}>
      {TABS.map((_, i) => {
        const p = PHOTOS[i];
        const H = i ? 'h2' : 'h1';
                const consult = p.team ? '/consultation?team=owner' : '/consultation';
        return (
          <div key={i} className="hh-slide is-photo" aria-hidden={i !== cur} {...(i !== cur ? { inert: '' } : {})}>
            <div className="hh-art">
              {(i === 0 || photos) && <img className="hh-photo" src={`/images/hero/${p.src}.webp`} srcSet={`/images/hero/${p.src}-sm.webp 1100w, /images/hero/${p.src}.webp 1914w`} sizes="(max-width: 767px) 780px, 100vw"
                width={1914} height={822} alt={t(`hs.${p.key}.alt`)} decoding="async" {...(i === 0 ? { fetchpriority: 'high' } : {})} style={{ '--x': p.x } as CSSProperties} />}
              <div className="hh-shade" />
            </div>
            <div className="site-container hh-inner">
              <div className="hh-copy">
                <span className="site-eyebrow hh-in hh-eyebrow">{t(i ? TABS[i] : 'ait.hero.eyebrow')}</span>
                <H className="hh-title">{t(i ? `hs.${p.key}.t1` : 'ait.hero.title1')} <em>{t(i ? `hs.${p.key}.t2` : 'ait.hero.title2')}</em></H>
                <p className="hh-in hh-body">{t(`hh.${p.key}.body`)}</p>
                <div className="hh-in hh-actions">
                  <Button asChild variant="siteLight"><Link to={consult}>{t('ait.hero.cta')}</Link></Button>
                  {p.to.startsWith('#') ? <a href={p.to} className="ait-hero-link">{t(p.cta)} {arrow}</a>
                    : <Link to={p.to} className="ait-hero-link">{t(p.cta)} {arrow}</Link>}
                </div>
              </div>
            </div>
            <div className={`hh-notes is-${p.key}`} aria-hidden>
              {(i ? [`hh.${p.key}.chip`] : ['hh.chip.1', 'hh.chip.2', 'hh.chip.3']).map(c => <span key={c} className="hh-chip"><Tick />{t(c)}</span>)}
            </div>
          </div>
        );
      })}
      <div className="hh-tabs"><div className="site-container">
        {TABS.map((k, i) => (
          <button key={k} type="button" aria-current={i === cur} onClick={() => go(i)} style={{ '--s': `${SECONDS}s` } as CSSProperties}>
            <i key={i === cur ? `on-${cur}` : 'off'} onAnimationEnd={() => i === cur && go(cur + 1)} /><span>{t(k)}</span>
          </button>
        ))}
      </div></div>
    </section>
  );
}
