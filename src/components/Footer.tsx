import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '@/lib/i18n';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import '@/styles/footer.css';

const SOCIAL = [
  { label: 'Bluluma Design on Facebook', href: 'https://www.facebook.com/1455466597651994', Icon: Facebook },
  { label: 'Bluluma Design on Instagram', href: 'https://www.instagram.com/bluluma.ai/', Icon: Instagram },
  { label: 'Sony Lin on LinkedIn', href: 'https://www.linkedin.com/in/sony-lin-5b498a234/', Icon: Linkedin },
  { label: 'Bluluma Design on YouTube', href: 'https://www.youtube.com/@blulumadesign', Icon: Youtube },
];
/** Official logo mark outline (public/images/bluluma-icon-white.svg). Do not redraw. */
const MARK = [
  'M181.47,108.78l.02-46.27c0-.84-.23-1.65-.64-2.35-.4-.7-.98-1.3-1.7-1.72l-37.3-21.52-42.85-24.76c-.73-.42-1.54-.62-2.35-.62h-.03c-.8,0-1.6.21-2.32.62l-42.91,24.79L14.15,58.44c-.72.42-1.3,1.01-1.7,1.72,0,0-.02.02-.02.03-.06.1-.08.21-.13.31-.13.26-.25.52-.33.8-.04.14-.03.29-.06.43-.04.25-.1.5-.1.76h0v.02l.02,46.27-.02,46.27c0,.84.23,1.65.64,2.35v.02c.4.69.98,1.28,1.69,1.69l77.6,44.81,2.55,1.47c.72.41,1.52.62,2.32.62h.06c.8,0,1.6-.21,2.32-.62l42.91-24.79,37.24-21.48c.72-.42,1.3-1.01,1.7-1.72.41-.7.64-1.51.64-2.35l-.02-46.27h.01ZM172.19,152.4l-36.33,20.99-34.62,19.97V24.19l34.56,19.94,36.39,21.02.02,43.62-.02,43.62h0ZM21.09,70.61l65.01,38.17-65.01,38.23v-38.23s0-38.17,0-38.17ZM91.98,24.22v77.27L25.63,62.53l32.83-18.97,33.53-19.34h0ZM25.68,155.05l66.3-38.99v77.27l-34.4-19.85-31.9-18.43h0Z',
  'M96.67,206.01c-.8,0-1.6-.21-2.32-.62-1.43-.83-2.32-2.35-2.32-4.01V16.17c0-1.66.88-3.18,2.32-4.01,1.43-.83,3.2-.83,4.63,0l80.18,46.33c1.43.82,2.31,2.35,2.31,3.99s-.86,3.17-2.29,4.01l-72.01,42.29,71.98,42.33c1.42.84,2.29,2.36,2.28,4.01,0,1.65-.89,3.17-2.32,3.99l-80.15,46.28c-.72.41-1.52.62-2.32.62h.03ZM101.3,116.06v77.3l66.33-38.29-66.33-39.01h0ZM101.3,24.2v77.3l66.35-38.96L101.3,24.2Z',
];
/** The six faces between the mark's lines, clockwise from the top. */
const FACES = [
  '96.7,16 176.8,62.4 96.7,108.8', '176.8,62.4 176.8,155.2 96.7,108.8', '176.8,155.2 96.7,201.6 96.7,108.8',
  '96.7,201.6 16.5,155.2 96.7,108.8', '16.5,155.2 16.5,62.4 96.7,108.8', '16.5,62.4 96.7,16 96.7,108.8',
];
const REST = 4;

/** Giant logo mark. One face is lime: it follows the pointer, and runs one lap when the footer scrolls into view. */
function FooterMark() {
  const ref = useRef<SVGSVGElement>(null);
  const [lit, setLit] = useState(REST);
  useEffect(() => {
    const svg = ref.current;
    const footer = svg?.closest('footer');
    if (!svg || !footer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer = 0;
    const lap = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      lap.disconnect();
      let step = 0;
      timer = window.setInterval(() => {
        step += 1;
        setLit((REST + step) % 6);
        if (step === 6) window.clearInterval(timer);
      }, 170);
    }, { threshold: 0.35 });
    lap.observe(svg);
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      window.clearInterval(timer);
      const r = svg.getBoundingClientRect();
      const deg = Math.atan2(e.clientX - (r.left + r.width / 2), (r.top + r.height / 2) - e.clientY) * 180 / Math.PI;
      setLit(Math.floor(((deg + 360) % 360) / 60));
    };
    footer.addEventListener('pointermove', onMove);
    return () => { lap.disconnect(); window.clearInterval(timer); footer.removeEventListener('pointermove', onMove); };
  }, []);
  return <svg ref={ref} className="site-footer-mark" viewBox="12 11.5 169.5 194.6" aria-hidden="true" focusable="false">
    {FACES.map((points, i) => <polygon key={points} points={points} className={i === lit ? 'is-lit' : undefined} />)}
    {MARK.map(d => <path key={d.slice(0, 12)} d={d} />)}
  </svg>;
}

export default function Footer() {
  const { t, lang } = useLang();
  const groups = [
    { id: 'services', title: 'footer.services', links: [['footer.link.ai-automation','/services/ai-automation'],['footer.link.conversion-websites','/services/web-design'],['footer.link.brand-identity','/services/branding-design'],['site.footer.all-services','/services']] },
    { id: 'industries', title: 'nav.industries', links: [['hc.healthcare','/healthcare'],['ind.realtors','/real-estate'],['ind.developers','/presale'],['ind.accounting','/accounting'],['ind.trades','/trades/']] },
    { id: 'nav', title: 'footer.navigation', links: [['footer.link.portfolio','/portfolio'],['footer.link.process','/process'],['footer.link.insights','/insights'],['footer.link.proposal','/proposal']] },
  ];
  return <footer className={lang === 'zh' ? 'site-footer is-zh' : 'site-footer'}>
    <FooterMark />
    <div className="site-container site-footer-inner">
      <p className="site-footer-line">{t('site.footer.line').split('|').map((part, i) => <Fragment key={part}>{i > 0 && lang !== 'zh' && ' '}<span>{part}</span></Fragment>)}</p>
      <div className="site-footer-groups">{groups.map(group => <nav key={group.id} className={`is-${group.id}`} aria-label={t(group.title)}>
        <h3>{t(group.title)}</h3>
        <ul>{group.links.map(([key, to]) => <li key={key}>{to.endsWith('/') ? <a href={lang === 'zh' ? `/zh${to}` : to}>{t(key)}</a> : <Link to={to}>{t(key)}</Link>}</li>)}</ul>
      </nav>)}</div>
      <div className="site-footer-contact">
        <Link to="/" className="site-footer-home" aria-label="Bluluma Design"><img src="/images/bluluma-logo-white.svg" alt="Bluluma Design" width="532" height="212" loading="lazy" /></Link>
        <a className="site-footer-mail" href="mailto:support@bluluma.com">support@bluluma.com</a>
        <div className="site-footer-social">{SOCIAL.map(({ label, href, Icon }) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}><Icon aria-hidden="true" /></a>)}</div>
      </div>
      <div className="site-footer-legal"><p>{t('site.footer.copyright')}</p><Link to="/privacy">{t('footer.link.privacy')}</Link><Link to="/terms">{t('footer.link.terms')}</Link></div>
    </div>
  </footer>;
}
