import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Lenis smooth scrolling wired into GSAP's ticker, only while the calling page is mounted. */
export function useSmoothScroll(enabled = true) {
  useEffect(() => {
    if (!enabled || prefersReducedMotion()) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    document.documentElement.classList.add('has-lenis');
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      document.documentElement.classList.remove('has-lenis');
    };
  }, [enabled]);
}

/**
 * Custom cursor: a dot plus a ring that grows over links/buttons and shows a label over
 * elements with [data-cursor="Label"]. Desktop (fine pointer) only.
 */
export function useCustomCursor(root: RefObject<HTMLElement>) {
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const el = root.current;
    if (!el) return;
    const ring = document.createElement('div');
    ring.className = 'mk-cursor is-hidden';
    ring.innerHTML = '<span class="mk-cursor-label"></span>';
    const dot = document.createElement('div');
    dot.className = 'mk-cursor-dot is-hidden';
    document.body.append(ring, dot);
    const label = ring.querySelector('span') as HTMLSpanElement;
    const xTo = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' });
    const yTo = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
    const dx = gsap.quickTo(dot, 'x', { duration: 0.08 });
    const dy = gsap.quickTo(dot, 'y', { duration: 0.08 });
    const move = (e: PointerEvent) => {
      if (ring.classList.contains('is-hidden') && !hiddenByLeave) { gsap.set([ring, dot], { x: e.clientX, y: e.clientY }); ring.classList.remove('is-hidden'); dot.classList.remove('is-hidden'); }
      xTo(e.clientX); yTo(e.clientY); dx(e.clientX); dy(e.clientY);
      const target = (e.target as HTMLElement | null)?.closest?.('[data-cursor], a, button') as HTMLElement | null;
      const text = target?.getAttribute('data-cursor') ?? '';
      ring.classList.toggle('is-link', !!target && !text);
      ring.classList.toggle('is-label', !!text);
      label.textContent = text;
    };
    let hiddenByLeave = false;
    const leave = () => { hiddenByLeave = true; ring.classList.add('is-hidden'); dot.classList.add('is-hidden'); };
    const enter = () => { hiddenByLeave = false; ring.classList.remove('is-hidden'); dot.classList.remove('is-hidden'); };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    document.addEventListener('pointerenter', enter);
    document.documentElement.classList.add('has-mk-cursor');
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('pointerenter', enter);
      ring.remove(); dot.remove();
      document.documentElement.classList.remove('has-mk-cursor');
    };
  }, [root]);
}

/** Buttons/links with [data-magnetic] drift toward the pointer and spring back. */
export function useMagnetic(root: RefObject<HTMLElement>) {
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const els = Array.from(root.current?.querySelectorAll<HTMLElement>('[data-magnetic]') ?? []);
    const offs = els.map((el) => {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.4, duration: 0.4, ease: 'power3.out' });
      };
      const out = () => gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', out);
      return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', out); };
    });
    return () => offs.forEach((f) => f());
  });
}
