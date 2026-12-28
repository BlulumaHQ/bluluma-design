import { useState } from 'react';
import { useLang } from '@/lib/i18n';
import { APPS, APPS_HUB, APP_INDUSTRIES, appsCopy as c, type AppIndustry } from '@/lib/apps';
import AppTile from '@/components/AppTile';
import WorkTabs from '@/components/WorkTabs';
import SiteFinalCTA from '@/components/SiteFinalCTA';

export default function Apps() {
  const { lang } = useLang();
  const zh = lang === 'zh';
  const [industry, setIndustry] = useState<AppIndustry | null>(null);
  const tx = (x: { en: string; zh: string }) => (zh ? x.zh : x.en);
  const shown = industry ? APPS.filter(a => a.industry === industry) : APPS;
  return (
    <div className="site-page site-page-work">
      <section className="site-page-hero section-dark section-border">
        <div className="section-container py-14 md:py-20">
          <h1 className="text-4xl font-bold md:text-5xl">{tx(c.title)}</h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">{tx(c.body)}</p>
          <WorkTabs />
        </div>
      </section>
      <section className="section-border">
        <div className="section-container py-12 md:py-16">
          <div className="app-filter" role="group" aria-label={tx(c.filter)}>
            <button type="button" aria-pressed={!industry} onClick={() => setIndustry(null)}>{tx(c.all)}<small>{APPS.length}</small></button>
            {APP_INDUSTRIES.map(i => (
              <button key={i.slug} type="button" aria-pressed={industry === i.slug} onClick={() => setIndustry(i.slug)}>{tx(i.name)}<small>{APPS.filter(a => a.industry === i.slug).length}</small></button>
            ))}
          </div>
          <div className="app-grid" aria-live="polite">{shown.map(a => <AppTile key={a.slug} app={a} />)}</div>
          <p className="app-foot"><span>{tx(c.sample)}</span><a className="app-link" href={APPS_HUB} target="_blank" rel="noopener">{tx(c.hub)} →</a></p>
        </div>
      </section>
      <SiteFinalCTA />
    </div>
  );
}
