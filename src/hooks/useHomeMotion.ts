import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Homepage scroll motion, kept to one place on purpose: the AI team cards
 * slide sideways while the section is pinned (desktop only, respects reduced motion).
 * Native scrolling is left alone so portfolio previews keep their own scroll.
 */
export function useHomeMotion(lang: string) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const section = el.querySelector<HTMLElement>('.hm-team');
        const track = el.querySelector<HTMLElement>('.hm-team-track');
        if (!section || !track) return;
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
        });
      });
      return () => mm.revert();
    }, el);
    return () => ctx.revert();
  }, [lang]);
  return root;
}
