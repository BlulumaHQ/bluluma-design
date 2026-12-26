import { Phrase } from '@/lib/phrase';
import { Link } from 'react-router-dom';
import { useLang } from '@/lib/i18n';
import { IconArrow } from '@/components/BrandIcons';
import { IndustryReveal as Reveal } from '@/components/IndustryReveal';
import '@/styles/need-picker.css';

/**
 * "Where is it hurting?" — sends a first-time visitor to the page and form that fit their problem.
 * The first two open the consultation form with the matching boxes already ticked (see NEED_AREAS in Consultation).
 */
const NEEDS = [
  { key: 'leads', to: '/consultation?need=leads' },
  { key: 'admin', to: '/consultation?need=admin' },
  { key: 'website', to: '/services/web-design' },
] as const;

const track = (need: string) =>
  (window as Window & { gtag?: (...a: unknown[]) => void }).gtag?.('event', 'need_select', { need });

export default function NeedPicker() {
  const { t } = useLang();
  return <section className="home-section need" aria-labelledby="need-title"><div className="site-container need-grid">
    <Reveal><h2 className="home-h2" id="need-title">{t('need.title')}</h2><p className="home-section-description"><Phrase>{t('need.body')}</Phrase></p></Reveal>
    <ul className="need-list">
      {NEEDS.map((n, i) => <li key={n.key}><Reveal delay={i * 80}>
        <Link to={n.to} className="need-row" onClick={() => track(n.key)}>
          <span className="need-say"><Phrase>{t(`need.${n.key}.say`)}</Phrase></span>
          <span className="need-do"><Phrase>{t(`need.${n.key}.do`)}</Phrase></span>
          <span className="need-go">{t(`need.${n.key}.go`)}<IconArrow size={18} /></span>
        </Link>
      </Reveal></li>)}
    </ul>
  </div></section>;
}
