import { Link, Navigate, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { BRANDING, boardImage, brandingBySlug } from '@/lib/brandingProjects';
import { BrandCard } from '@/pages/Branding';
import SiteFinalCTA from '@/components/SiteFinalCTA';
import { IconCheck } from '@/components/BrandIcons';

const isDark = (hex: string) => {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.5;
};

export default function BrandingDetail() {
  const { slug } = useParams();
  const { t, lang } = useLang();
  const zh = lang === 'zh';
  const b = brandingBySlug(slug);
  if (!b) return <Navigate to="/branding" replace />;
  const tx = (x: { en: string; zh: string }) => (zh ? x.zh : x.en);
  const others = BRANDING.filter(x => x.slug !== b.slug).slice(0, 3);
  return (
    <div className="site-page site-page-work brand-detail">
      <section className="site-page-hero section-dark section-border">
        <div className="section-container py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-muted-foreground">
            <Link to="/branding" className="hover:text-foreground">{t('work.tab.branding')}</Link>
            <ChevronRight size={12} className="opacity-50" />
            <span className="text-foreground">{b.name}</span>
          </nav>
          <h1 className="text-4xl font-bold md:text-5xl">{b.name}</h1>
          <p className="mt-3 text-muted-foreground">{tx(b.industry)}{b.location ? ` · ${tx(b.location)}` : ''}</p>
        </div>
      </section>

      <section className="section-border">
        <div className="section-container py-12 md:py-16 brand-detail-top">
          <img className="brand-detail-board" src={boardImage(b.slug)} width={1080} height={1350} alt={zh ? `${b.name} 品牌識別作品牆` : `${b.name} brand identity board`} />
          <div className="brand-detail-copy">
            <p className="brand-detail-summary">{tx(b.summary)}</p>
            <h2>{t('branding.challenge')}</h2>
            <p>{tx(b.challenge)}</p>
            <h2>{t('branding.delivered')}</h2>
            <ul className="brand-delivered">{b.delivered.map(d => <li key={d.en}><IconCheck size={18} />{tx(d)}</li>)}</ul>
            {b.website && <a className="home-text-link brand-site-link" href={b.website.href} target="_blank" rel="noopener">{tx(b.website.label)} →</a>}
          </div>
        </div>
      </section>

      <section className="section-border section-subtle-bg">
        <div className="section-container py-12 md:py-16">
          <h2 className="brand-h2">{t('branding.logo')}</h2>
          <div className="brand-logos">{b.logos.map(l => <div key={l.src} className="brand-logo-tile" style={{ background: l.bg }}><img src={l.src} alt={tx(l.alt)} loading="lazy" /></div>)}</div>

          <h2 className="brand-h2">{t('branding.colors')}</h2>
          <div className="brand-colors">{b.colors.map(c => (
            <div key={c.hex} className="brand-color" style={{ background: c.hex, color: isDark(c.hex) ? '#fff' : '#141414' }}>
              <strong>{tx(c.name)}</strong><span>{c.hex}</span>
            </div>
          ))}</div>

          <h2 className="brand-h2">{t('branding.type')}</h2>
          <p className="brand-fonts">{b.fonts.map(f => <span key={f}>{f}</span>)}</p>
        </div>
      </section>

      {b.gallery && <section className="section-border">
        <div className="section-container py-12 md:py-16">
          <h2 className="brand-h2">{t('branding.applications')}</h2>
          <div className="brand-gallery">{b.gallery.map(g => <img key={g.src} src={g.src} width={g.w} height={g.h} loading="lazy" alt={tx(g.alt)} />)}</div>
        </div>
      </section>}

      <section className="section-border section-subtle-bg">
        <div className="section-container py-12 md:py-16">
          <h2 className="brand-h2">{t('branding.more')}</h2>
          <div className="brand-grid brand-grid-3">{others.map(o => <BrandCard key={o.slug} slug={o.slug} />)}</div>
        </div>
      </section>
      <SiteFinalCTA />
    </div>
  );
}
