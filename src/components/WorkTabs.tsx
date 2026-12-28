import { NavLink } from 'react-router-dom';
import { useLang } from '@/lib/i18n';

/** Websites / Branding / Apps switch shown in the portfolio heroes. */
export default function WorkTabs() {
  const { t } = useLang();
  const tabs = [
    { to: '/portfolio', key: 'work.tab.websites' },
    { to: '/branding', key: 'work.tab.branding' },
    { to: '/apps', key: 'work.tab.apps' },
  ];
  return (
    <nav className="work-tabs" aria-label={t('work.tabs')}>
      {tabs.map(tab => (
        <NavLink key={tab.to} to={tab.to} className={({ isActive }) => `work-tab ${isActive ? 'is-active' : ''}`}>{t(tab.key)}</NavLink>
      ))}
    </nav>
  );
}
