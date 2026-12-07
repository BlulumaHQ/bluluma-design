import { useLang } from '@/lib/i18n';

/** Big keyword strip under the trust bar; pure CSS loop, paused for reduced motion. */
export default function HomeMarquee() {
  const { t } = useLang();
  const words = t('mh.marquee').split('|');
  return (
    <section className="hm-marquee" aria-label={words.join(', ')}>
      <div className="hm-marquee-row" aria-hidden>
        {[...words, ...words].map((w, i) => <span key={i} className={i % 2 ? 'is-outline' : ''}>{w}<b>✦</b></span>)}
      </div>
    </section>
  );
}
