import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '@/lib/i18n';
import { Button } from '@/components/ui/button';

type Field = { key: string; label: string; min: number; max: number; step: number; prefix?: string; suffix?: string };

const money = (n: number, lang: string) =>
  `$${Math.round(n).toLocaleString(lang === 'zh' ? 'zh-TW' : 'en-CA')}`;

/** Homepage "cost of doing everything yourself" estimator. All numbers come from the visitor's own inputs. */
export default function CostCalculator() {
  const { t, lang } = useLang();
  const [v, setV] = useState({ hours: 15, rate: 75, missed: 10, value: 500, book: 30 });
  const fields: Field[] = [
    { key: 'hours', label: t('calc.hours'), min: 1, max: 40, step: 1, suffix: ` ${t('calc.unit.hours')}` },
    { key: 'rate', label: t('calc.rate'), min: 20, max: 300, step: 5, prefix: '$', suffix: t('calc.unit.perHour') },
    { key: 'missed', label: t('calc.missed'), min: 0, max: 60, step: 1, suffix: ` ${t('calc.unit.missed')}` },
    { key: 'value', label: t('calc.value'), min: 50, max: 5000, step: 50, prefix: '$' },
    { key: 'book', label: t('calc.book'), min: 5, max: 80, step: 5, suffix: '%' },
  ];
  const hoursYear = v.hours * 52;
  const timeCost = hoursYear * v.rate;
  const lostYear = v.missed * (v.book / 100) * v.value * 12;
  const weeks = Math.round(hoursYear / 40);

  return (
    <div className="calc">
      <div className="calc-inputs">
        {fields.map(f => {
          const val = v[f.key as keyof typeof v];
          return (
            <label key={f.key} className="calc-field">
              <span className="calc-label">{f.label}</span>
              <span className="calc-value">{f.prefix}{val.toLocaleString()}{f.suffix}</span>
              <input
                type="range" min={f.min} max={f.max} step={f.step} value={val}
                onChange={e => setV(s => ({ ...s, [f.key]: Number(e.target.value) }))}
                style={{ ['--p' as string]: `${((val - f.min) / (f.max - f.min)) * 100}%` }}
              />
            </label>
          );
        })}
      </div>
      <div className="calc-out site-dark" aria-live="polite">
        <div className="calc-stat">
          <small>{t('calc.out.hours')}</small>
          <strong>{hoursYear.toLocaleString()} <em>{t('calc.unit.hours')}</em></strong>
          <span>{t('calc.out.hoursNote').replace('{weeks}', String(weeks))}</span>
        </div>
        <div className="calc-stat">
          <small>{t('calc.out.time')}</small>
          <strong>{money(timeCost, lang)}</strong>
        </div>
        <div className="calc-stat calc-stat-loss">
          <small>{t('calc.out.lost')}</small>
          <strong>{money(lostYear, lang)}</strong>
          <span>{t('calc.out.lostNote')}</span>
        </div>
        <Button asChild variant="siteLight"><Link to="/consultation">{t('calc.cta')}</Link></Button>
        <p className="calc-note">{t('calc.disclaimer')}</p>
      </div>
    </div>
  );
}
