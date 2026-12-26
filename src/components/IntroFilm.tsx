import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import '@/styles/intro-film.css';

const V = '/video/bluluma-ai-business-systems-intro';
/** The mark's hexagon, pointy top — same shape as the logo and the film's transitions. */
const HEX = 'M50 2 92 26v48L50 98 8 74V26z';

type State = 'idle' | 'playing' | 'ended';

/**
 * Homepage intro film. Nothing but the poster loads until it is needed: a short silent
 * loop on wide screens once the section is in view, and the full film (with sound) on click.
 */
export default function IntroFilm() {
  const { t } = useLang();
  const stage = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState<State>('idle');
  const [loop, setLoop] = useState(false);

  useEffect(() => {
    const el = stage.current;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!el || saveData || !window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)').matches) return;
    const io = new IntersectionObserver(([e]) => setLoop(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Pause when the visitor scrolls well past it, so sound never plays off screen.
  useEffect(() => {
    const el = stage.current;
    if (!el || state !== 'playing') return;
    let seen = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) seen = true;
      else if (seen && !document.fullscreenElement) film.current?.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [state]);

  const play = () => {
    const v = film.current;
    if (!v) return;
    if (!v.src) v.src = `${V}-${window.innerWidth < 768 ? '720' : '1080'}.mp4`;
    v.currentTime = 0;
    setState('playing');
    void v.play().catch(() => undefined);
    v.focus({ preventScroll: true });
    (window as Window & { gtag?: (...a: unknown[]) => void }).gtag?.('event', 'video_start', { video_title: 'Bluluma intro film', video_provider: 'self' });
  };

  // The hero's "Watch the film" link brings the frame into view and starts it in one click.
  const playRef = useRef(play);
  playRef.current = play;
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element | null)?.closest?.('a[href="#film"]')) return;
      e.preventDefault();
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      stage.current?.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
      playRef.current();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    const b = button.current;
    if (!b || e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    b.style.setProperty('--fx', `${(e.clientX - r.left - r.width / 2) * 0.08}px`);
    b.style.setProperty('--fy', `${(e.clientY - r.bottom) * 0.05}px`);
  };
  const settle = () => { button.current?.style.setProperty('--fx', '0px'); button.current?.style.setProperty('--fy', '0px'); };

  return (
    <section className="film site-dark" id="film" aria-labelledby="film-title">
      <svg className="film-hex" viewBox="0 0 100 100" aria-hidden><path d={HEX} /><path d="M50 2v96M8 26l84 48M92 26 8 74" /></svg>
      <div className="site-container film-head">
        <h2 className="home-h2 ait-lines" id="film-title">{t('film.title')}</h2>
        <p>{t('film.body')}</p>
      </div>
      <div className="film-wrap" onPointerMove={follow} onPointerLeave={settle}>
        <div ref={stage} className="film-stage" data-state={state} onClick={state === 'idle' ? play : undefined}>
          <video ref={film} className="film-video" preload="none" poster={state === 'playing' ? `${V}-poster.webp` : undefined} playsInline controls={state === 'playing'} tabIndex={state === 'playing' ? 0 : -1}
            aria-label={t('film.alt')} onEnded={() => { if (document.fullscreenElement) void document.exitFullscreen(); setState('ended'); }} />
          {state === 'idle' && <>
            <img className="film-poster" src={`${V}-poster.webp`} srcSet={`${V}-poster-sm.webp 800w, ${V}-poster.webp 1600w`} sizes="(max-width: 1248px) 100vw, 1200px"
              width={1600} height={900} loading="lazy" decoding="async" alt={t('film.alt')} />
            {loop && <video className="film-loop" src={`${V}-loop.mp4`} autoPlay muted loop playsInline aria-hidden tabIndex={-1} onPlaying={e => e.currentTarget.classList.add('is-on')} />}
          </>}
          {state === 'ended' && <div className="film-end">
            <p>{t('film.end')}</p>
            <div><Button asChild variant="siteLight"><Link to="/consultation">{t('ait.hero.cta')}</Link></Button>
              <button type="button" className="film-replay" onClick={play}>{t('film.replay')}</button></div>
          </div>}
        </div>
        {state === 'idle' && <button ref={button} type="button" className="film-play" onClick={play}>
          <svg viewBox="0 0 100 100" aria-hidden><path className="film-play-hex" d={HEX} /><path className="film-play-tri" d="M41 33v34l29-17z" /></svg>
          {t('film.play')}
        </button>}
      </div>
    </section>
  );
}
