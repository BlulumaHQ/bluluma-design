import { Link } from 'react-router-dom';
import { useLang } from '@/lib/i18n';
import { APP_INDUSTRIES, appIcon, appScreen, type AppProject } from '@/lib/apps';

/** One app in the Apps grid: two real screens on the app's own colour. */
export default function AppTile({ app }: { app: AppProject }) {
  const { lang } = useLang();
  const zh = lang === 'zh';
  const industry = APP_INDUSTRIES.find(i => i.slug === app.industry)!.name;
  return (
    <Link to={`/apps/${app.slug}`} className="app-tile">
      <span className="app-tile-stage" style={{ background: app.tint }}>
        {app.screens.slice(0, 2).map(s => (
          <img key={s.key} src={appScreen(app, s.key, zh)} width={640} height={1385} loading="lazy" decoding="async" alt={`${app.name}: ${zh ? s.title.zh : s.title.en}`} />
        ))}
      </span>
      <span className="app-tile-meta">
        <img src={appIcon(app.slug)} width={160} height={160} loading="lazy" alt="" />
        <span><strong>{app.name}</strong><span>{zh ? app.line.zh : app.line.en}</span><small>{zh ? industry.zh : industry.en}</small></span>
      </span>
    </Link>
  );
}
