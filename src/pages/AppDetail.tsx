import { Link, Navigate, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { APPS, APPS_HUB, APP_INDUSTRIES, appBySlug, appIcon, appScreen, appsCopy as c } from '@/lib/apps';
import AppTile from '@/components/AppTile';
import SiteFinalCTA from '@/components/SiteFinalCTA';

export default function AppDetail() {
  const { slug } = useParams();
  const { t, lang } = useLang();
  const zh = lang === 'zh';
  const a = appBySlug(slug);
  if (!a) return <Navigate to="/apps" replace />;
  const tx = (x: { en: string; zh: string }) => (zh ? x.zh : x.en);
  const at = APPS.indexOf(a);
  const others = [1, 2].map(n => APPS[(at + n) % APPS.length]);
  const industry = APP_INDUSTRIES.find(i => i.slug === a.industry)!.name;
  return (
    <div className="site-page site-page-work app-detail">
      <section className={`app-hero ${a.dark ? 'is-dark' : ''}`} style={{ background: a.tint }}>
        <div className="section-container app-hero-in">
          <div className="app-hero-copy">
            <nav aria-label="Breadcrumb"><Link to="/apps">{t('work.tab.apps')}</Link><ChevronRight size={14} aria-hidden="true" /><span>{a.name}</span></nav>
            <p className="app-id"><img src={appIcon(a.slug)} width={160} height={160} alt="" /><span><strong>{a.name}</strong><small>{tx(industry)}</small></span></p>
            <h1>{tx(a.headline)}</h1>
            <div className="app-actions">
              <a className="app-btn" href={a.demo} target="_blank" rel="noopener">{tx(c.demo)}</a>
              <a className="app-link" href={tx(a.site)} target="_blank" rel="noopener">{tx(c.site)} →</a>
            </div>
          </div>
          <div className="app-hero-screens">
            {a.screens.slice(0, 2).map(s => <img key={s.key} src={appScreen(a, s.key, zh)} width={640} height={1385} alt={`${a.name}: ${tx(s.title)}`} />)}
          </div>
        </div>
      </section>

      <section className="app-story">
        <div className="section-container">
          <dl>
            <div><dt>{tx(c.who)}</dt><dd>{tx(a.forWho)}</dd></div>
            <div><dt>{tx(c.problem)}</dt><dd>{tx(a.problem)}</dd></div>
            <div><dt>{tx(c.does)}</dt><dd>{tx(a.does)}</dd></div>
          </dl>
        </div>
      </section>

      <section className="app-screens-band">
        <div className="section-container">
          <h2 className="app-h2">{tx(c.screens)}</h2>
          <div className="app-screens" tabIndex={0} role="region" aria-label={tx(c.screens)}>
            {a.screens.map(s => (
              <figure key={s.key}>
                <img src={appScreen(a, s.key, zh)} width={640} height={1385} loading="lazy" decoding="async" alt={`${a.name}: ${tx(s.title)}`} />
                <figcaption><strong>{tx(s.title)}</strong>{tx(s.body)}</figcaption>
              </figure>
            ))}
          </div>
          <p className="app-foot"><span>{tx(c.sample)}{a.demoNote ? ` ${tx(a.demoNote)}` : ''}</span></p>
          <dl className="app-facts">{a.facts.map(f => <div key={f.label.en}><dt>{tx(f.label)}</dt><dd>{tx(f.value)}</dd></div>)}</dl>
        </div>
      </section>

      <section className="app-more">
        <div className="section-container">
          <div className="app-more-head"><h2 className="app-h2">{tx(c.more)}</h2><a className="app-link" href={APPS_HUB} target="_blank" rel="noopener">{tx(c.hub)} →</a></div>
          <div className="app-grid">{others.map(o => <AppTile key={o.slug} app={o} />)}</div>
        </div>
      </section>
      <SiteFinalCTA />
    </div>
  );
}
