import { Link } from 'react-router-dom';
import { useLang } from '@/lib/i18n';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

const SOCIAL = [
  { label: 'Bluluma Design on Facebook', href: 'https://www.facebook.com/1455466597651994', Icon: Facebook },
  { label: 'Bluluma Design on Instagram', href: 'https://www.instagram.com/bluluma.ai/', Icon: Instagram },
  { label: 'Sony Lin on LinkedIn', href: 'https://www.linkedin.com/in/sony-lin-5b498a234/', Icon: Linkedin },
  { label: 'Bluluma Design on YouTube', href: 'https://www.youtube.com/@blulumadesign', Icon: Youtube },
];
export default function Footer() {
  const { t, lang } = useLang();
  const columns = [
    { title: 'footer.navigation', links: [['footer.link.solutions','/services'],['footer.link.portfolio','/portfolio'],['footer.link.process','/process'],['footer.link.insights','/insights'],['footer.link.proposal','/proposal']] },
    { title: 'footer.services', links: [['footer.link.conversion-websites','/services/web-design'],['footer.link.ai-automation','/services/ai-automation'],['footer.link.brand-identity','/services/branding-design']] },
    { title: 'nav.industries', links: [['hc.healthcare','/healthcare'],['ind.realtors','/real-estate'],['ind.developers','/presale'],['ind.accounting','/accounting'],['ind.trades','/trades/']] },
  ];
  return <footer className="site-footer"><div className="site-container site-footer-grid"><div className="site-footer-intro"><Link to="/" aria-label="Bluluma Design home"><img src="/images/bluluma-logo.svg" alt="Bluluma Design" className="site-footer-logo" width="532" height="212" loading="lazy" /></Link><p>{t('site.footer.copyright')}</p><p className="site-footer-legal"><Link to="/privacy">{t('footer.link.privacy')}</Link> · <Link to="/terms">{t('footer.link.terms')}</Link></p><a href="mailto:support@bluluma.com">support@bluluma.com</a><a href="https://bluluma.com" target="_blank" rel="noopener noreferrer">bluluma.com</a><div className="site-footer-social">{SOCIAL.map(({ label, href, Icon }) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}><Icon aria-hidden="true" /></a>)}</div></div>{columns.map(column => <div key={column.title}><h3>{t(column.title)}</h3><nav aria-label={t(column.title)}>{column.links.map(([key,to]) => to.endsWith('/') ? <a href={lang === 'zh' ? `/zh${to}` : to} key={key}>{t(key)}</a> : <Link to={to} key={key}>{t(key)}</Link>)}</nav></div>)}</div></footer>;
}
