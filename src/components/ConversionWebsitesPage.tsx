import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { INDUSTRY_LABEL, INDUSTRY_ORDER, PACKAGES } from "@/lib/packagePricing";
import { PlanPrice } from "@/components/PackagePricing";
import { FinalBand, Steps } from "@/components/InnerParts";

const HERO = "/images/hero";

export const CheckList = ({ keys }: { keys: string[] }) => {
  const { t } = useLang();
  return (
    <ul className="sp-checks">
      {keys.map((k) => (
        <li key={k}><Check aria-hidden="true" size={20} strokeWidth={2.4} />{t(k)}</li>
      ))}
    </ul>
  );
};

export const Faq = ({ prefix, count }: { prefix: string; count: number }) => {
  const { t } = useLang();
  return (
    <div className="sp-faq">
      {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
        <details key={n} open={n === 1}>
          <summary>{t(`${prefix}.${n}.q`)}</summary>
          <p>{t(`${prefix}.${n}.a`)}</p>
        </details>
      ))}
    </div>
  );
};

/** /services/web-design — Conversion Websites. */
const ConversionWebsitesPage = () => {
  const { t, lang } = useLang();
  const zh = lang === "zh";

  return (
    <div className="br-page sp-page in-page">
      {/* Hero */}
      <section className="br-hero">
        <div className="br-wrap br-g2">
          <div>
            <p className="br-crumb">
              <Link to="/services">{t("sp.services")}</Link> <span aria-hidden="true">/</span>{" "}
              <span aria-current="page">{t("svc.web-design.title")}</span>
            </p>
            <h1 className="br-h1">{t("cw.h1a")} <span>{t("cw.h1b")}</span></h1>
            <p className="br-sub">{t("cw.sub")}</p>
            <div className="br-actions">
              <a href="#packages" className="br-btn br-btn--primary">{t("cw.seePackages")}</a>
              <Link to="/proposal" className="br-btn br-btn--ghost">{t("sp.quote")}</Link>
            </div>
          </div>
          <div className="sp-hero-visual">
            <div className="sp-browser">
              <div className="sp-browser-bar" aria-hidden="true"><span /><span /><span /></div>
              <img src={`${HERO}/friendly-dental-centre-richmond-website-design.webp`} width={1554} height={739} alt={t("cw.heroAlt")} />
            </div>
            <div className="sp-float">
              <p className="sp-float-k">{t("cw.badge.k")}</p>
              <p className="sp-float-v">{t("cw.badge.v")}</p>
              <p className="sp-float-n">{t("cw.badge.n")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* What makes it convert */}
      <section className="br-get">
        <div className="br-wrap">
          <div className="in-split">
            <h2 className="home-h2">{t("cw.why.h")}</h2>
            <ul className="in-list">{[1, 2, 3, 4].map((n) => <li key={n}><div><strong>{t(`cw.why.${n}.h`)}</strong><span>{t(`cw.why.${n}.b`)}</span></div></li>)}</ul>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="br-white">
        <div className="br-wrap">
          <h2 className="home-h2">{t("cw.pkg.h")}</h2>
          <p className="sp-lead in-gap">{t("cw.pkg.b")}</p>
          <div className="in-menu">
            {INDUSTRY_ORDER.map((v) => {
              const p = PACKAGES[v];
              return (
                <Link key={v} to={p.href}>
                  <h3>{zh ? INDUSTRY_LABEL[v].zh : INDUSTRY_LABEL[v].en}</h3>
                  <p>{p.highlights.slice(0, 3).map((h) => (zh ? h.zh : h.en)).join(zh ? "、" : ". ")}{zh ? "。" : "."}</p>
                  <div><PlanPrice variant={v} size="sm" /><small>{zh ? p.monthlyNote.zh : p.monthlyNote.en}</small></div>
                </Link>
              );
            })}
            <Link to="/proposal">
              <h3>{t("cw.pkg.other")}</h3>
              <p>{t("cw.pkg.otherB")}</p>
              <div className="text-3xl font-extrabold">{t("cw.pkg.otherH")}</div>
            </Link>
          </div>
        </div>
      </section>

      {/* Included */}
      <section className="br-get">
        <div className="br-wrap br-g2 sp-top">
          <div>
                        <h2 className="sp-h3">{t("cw.launch.h")}</h2>
            <CheckList keys={[1, 2, 3, 4, 5].map((n) => `cw.launch.${n}`)} />
          </div>
          <div>
                        <h2 className="sp-h3">{t("cw.month.h")}</h2>
            <CheckList keys={[1, 2, 3, 4].map((n) => `cw.month.${n}`)} />
          </div>
        </div>
      </section>

      {/* Work + testimonial */}
      <section className="br-white">
        <div className="br-wrap">
          <div className="sp-row">
            <h2 className="br-h2 sp-h2-flush">{t("cw.work.h")}</h2>
            <Link to="/portfolio" className="sp-link">{t("cw.work.all")}</Link>
          </div>
          <div className="in-trio">
            {[
              { f: "friendly-dental-centre-richmond-website-design.webp", n: "Friendly Dental Centre", k: "cw.work.hc" },
              { f: "eric-kim-realty-vancouver-realtor-website.webp", n: "Eric Kim Realty", k: "cw.work.re" },
              { f: "one-park-richmond-presale-website.webp", n: "One Park", k: "cw.work.ps" },
            ].map((w) => (
              <figure key={w.f} className="sp-work">
                <img src={`${HERO}/${w.f}`} width={1554} height={739} loading="lazy" alt={`${w.n} — ${t(w.k)}`} />
                <figcaption>{w.n} <span>· {t(w.k)}</span></figcaption>
              </figure>
            ))}
          </div>
          <blockquote className="sp-quote">
            <p>“{t("lp.hc.quote")}”</p>
            <footer><strong>Patrick Wu</strong> · Friendly Dental Centre</footer>
          </blockquote>
        </div>
      </section>

      {/* Process + FAQ */}
      <section className="br-get">
        <div className="br-wrap">
                    <h2 className="br-h2">{t("cw.proc.h")}</h2>
          <Steps items={[1, 2, 3, 4].map((n) => ({ h: t(`cw.proc.${n}.h`), b: t(`cw.proc.${n}.b`) }))} />
          <div className="in-gap-lg" />
          <Faq prefix="cw.faq" count={3} />
        </div>
      </section>

      <FinalBand title={t("cw.final.h")} body={t("cw.final.b")} to="/proposal" label={t("sp.proposal")} />
    </div>
  );
};

export default ConversionWebsitesPage;
