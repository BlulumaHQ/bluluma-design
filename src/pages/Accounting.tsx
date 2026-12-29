import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Check, Clock, FileText, Download } from "lucide-react";
import IndustryHeader from "@/components/IndustryHeader";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useLang } from "@/lib/i18n";
import "@/styles/accounting.css";

const Reveal = ({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) => {
  const ref = useScrollReveal({ delay });
  return <div ref={ref} className={`hc-reveal ${className}`}>{children}</div>;
};

const GUIDE_EN = "/downloads/bluluma-5-ai-tools-for-accounting-firms-en.pdf";
const GUIDE_ZH = "/downloads/bluluma-5-ai-tools-for-accounting-firms-zh.pdf";
const SIZES = [1, 2, 3, 4] as const;
const DEMO = [
  { n: 1, ok: true },
  { n: 2, ok: true },
  { n: 3, ok: false },
  { n: 4, ok: true },
  { n: 5, ok: false },
];

/** Lead-magnet form: posts to the shared contact function, then reveals both guide PDFs. */
function GuideForm() {
  const { t } = useLang();
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [loadedAt] = useState(() => String(Date.now()));
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("sending");
    try {
      const fd = new FormData(e.currentTarget);
      const size = fd.get("team_size");
      if (size) fd.set("team_size", t(`acc.form.size.${size}`));
      const res = await fetch("/.netlify/functions/contact", { method: "POST", body: fd, headers: { Accept: "application/json" } });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  };
  if (state === "done") {
    return (
      <div className="fc-form acc-done" role="status">
        <h3>{t("acc.form.done.title")}</h3>
        <p>{t("acc.form.done.body")}</p>
        <div className="acc-downloads">
          <Button asChild className="hc-button"><a href={GUIDE_EN} download><Download size={16} />{t("acc.form.done.en")}</a></Button>
          <Button asChild className="hc-button"><a href={GUIDE_ZH} download><Download size={16} />{t("acc.form.done.zh")}</a></Button>
        </div>
        <Button asChild variant="link" className="hc-text-link"><Link to="/consultation">{t("acc.cta.review")} →</Link></Button>
      </div>
    );
  }
  return (
    <form className="fc-form" onSubmit={onSubmit}>
      <input type="hidden" name="source" value="bluluma accounting firms AI guide" />
      <input type="hidden" name="_t" value={loadedAt} />
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="acc-hp">Leave this field empty</label>
        <input type="text" id="acc-hp" name="website_hp" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <div className="fc-row">
        <label>{t("acc.form.name")} *<input name="name" type="text" required maxLength={100} autoComplete="name" /></label>
        <label>{t("acc.form.email")} *<input name="email" type="email" required maxLength={255} autoComplete="email" /></label>
      </div>
      <div className="fc-row">
        <label>{t("acc.form.firm")} *<input name="practice" type="text" required maxLength={150} autoComplete="organization" /></label>
        <label>{t("acc.form.size")} *
          <select name="team_size" required defaultValue="">
            <option value="" disabled>{t("acc.form.choose")}</option>
            {SIZES.map((s) => <option key={s} value={s}>{t(`acc.form.size.${s}`)}</option>)}
          </select>
        </label>
      </div>
      <Button type="submit" className="hc-button fc-submit" disabled={state === "sending"}>{state === "sending" ? t("acc.form.sending") : t("acc.form.submit")}</Button>
      {state === "error" && <p role="alert" className="fc-error">{t("acc.form.error")}</p>}
      <p className="fc-note">{t("acc.form.note")}</p>
    </form>
  );
}

const Accounting = () => {
  const { lang, t } = useLang();
  const heading = (label: string, title: string) => <><span className="hc-eyebrow">{t(label)}</span><h2 className="hc-h2">{t(title)}</h2></>;
  return (
    <div className="healthcare-theme hc-page acc-page" id="top">
      <IndustryHeader
        dotColor="var(--hc-mint)"
        cta={{ href: "#guide", label: t("acc.cta.guide") }}
        anchors={[{ id: "problem", label: t("acc.nav.problem") }, { id: "system", label: t("acc.nav.system") }, { id: "process", label: t("acc.nav.process") }, { id: "guide", label: t("acc.nav.guide") }]}
      />
      <main className="hc-main">
        <section className="acc-hero">
          <div className="hc-container acc-hero-grid">
            <div>
              <span className="hc-hero-badge"><span className="hc-dot" />{t("acc.hero.badge")}</span>
              <h1 className="hc-h1">{t("acc.hero.title")} <span>{t("acc.hero.accent")}</span></h1>
              <p className="hc-hero-description">{t("acc.hero.desc")}</p>
              <div className="hc-actions">
                <Button asChild className="hc-button"><a href="#guide">{t("acc.cta.guide")}</a></Button>
                <Button asChild variant="outline" className="acc-outline"><Link to="/consultation">{t("acc.cta.review")}</Link></Button>
              </div>
              <p className="acc-note">{t("acc.hero.note")}</p>
            </div>
            <div className="acc-demo" aria-hidden="true">
              <div className="acc-demo-head"><FileText size={18} />{t("acc.demo.title")}</div>
              <ul>
                {DEMO.map((d) => (
                  <li key={d.n} className={d.ok ? "ok" : "miss"}>
                    <span className="acc-demo-icon">{d.ok ? <Check size={14} strokeWidth={3} /> : <Clock size={14} />}</span>
                    {t(`acc.demo.${d.n}`)}
                    <em>{d.ok ? t("acc.demo.received") : t("acc.demo.missing")}</em>
                  </li>
                ))}
              </ul>
              <div className="acc-demo-foot"><Clock size={15} />{t("acc.demo.reminder")}</div>
            </div>
          </div>
        </section>

        <section className="acc-stats"><div className="hc-container acc-stats-grid">
          {[1, 2].map((n) => <div key={n} className="acc-stat"><strong>{t(`acc.stat.${n}.value`)}</strong><p>{t(`acc.stat.${n}.body`)}</p><small>{t(`acc.stat.${n}.src`)}</small></div>)}
        </div></section>

        <section id="problem" className="hc-section hc-soft"><div className="hc-container">
          <Reveal>{heading("acc.problem.label", "acc.problem.title")}</Reveal>
          <div className="hc-grid hc-grid-three">{[1, 2, 3].map((n) => <Reveal delay={n * 70} key={n}><article className="hc-card hc-problem-card"><span className="hc-number">0{n}</span><h3>{t(`acc.problem.${n}.title`)}</h3><p>{t(`acc.problem.${n}.body`)}</p></article></Reveal>)}</div>
        </div></section>

        <section id="system" className="hc-section"><div className="hc-container hc-build-grid">
          <Reveal>{heading("acc.system.label", "acc.system.title")}<p className="hc-section-description">{t("acc.system.body")}</p></Reveal>
          <div className="hc-build-list">{[1, 2, 3, 4, 5, 6].map((n) => <div key={n} className="hc-build-row"><span><Check size={16} /></span>{t(`acc.system.${n}`)}</div>)}</div>
        </div></section>

        <section className="hc-section hc-dark"><div className="hc-container hc-two-columns">
          <Reveal>{heading("acc.demo2.label", "acc.demo2.title")}<p className="hc-section-description">{t("acc.demo2.body")}</p></Reveal>
          <div className="hc-transcript">
            <p className="hc-transcript-caption">{t("acc.demo2.caption")}</p>
            <Reveal delay={0}><p className="hc-bubble">{t("acc.demo2.client")}</p></Reveal>
            <Reveal delay={200}><p className="hc-bubble hc-bubble-ai">{t("acc.demo2.ai")}</p></Reveal>
            <Reveal delay={400}><div className="hc-confirmation"><Check size={18} />{t("acc.demo2.check")}</div></Reveal>
          </div>
        </div></section>

        <section id="process" className="hc-section hc-soft"><div className="hc-container">
          <Reveal>{heading("acc.process.label", "acc.process.title")}</Reveal>
          <div className="hc-grid hc-grid-four">{[1, 2, 3, 4].map((n) => <Reveal key={n} delay={n * 80}><article className="hc-card"><span className="hc-step-number">{n}</span><h3>{t(`acc.process.${n}.title`)}</h3><p>{t(`acc.process.${n}.body`)}</p></article></Reveal>)}</div>
        </div></section>

        <section id="guide" className="hc-section"><div className="hc-container fc-grid">
          <div className="fc-intro">
            <span className="hc-eyebrow">{t("acc.guide.label")}</span>
            <h2 className="hc-h2">{t("acc.guide.title")}</h2>
            <p className="hc-section-description">{t("acc.guide.body")}</p>
            <img className="acc-cover" src={lang === "zh" ? "/images/accounting/accounting-firm-ai-tools-guide-cover-zh.webp" : "/images/accounting/accounting-firm-ai-tools-guide-cover.webp"} width={1100} height={850} alt={t("acc.guide.alt")} loading="lazy" decoding="async" />
          </div>
          <GuideForm />
        </div></section>

        <section className="hc-section hc-soft"><div className="hc-container acc-faq">
          <Reveal>{heading("acc.faq.label", "acc.faq.title")}</Reveal>
          <div>{[1, 2, 3, 4].map((n) => <details key={n} className="acc-faq-item"><summary>{t(`acc.faq.${n}.q`)}</summary><p>{t(`acc.faq.${n}.a`)}</p></details>)}</div>
        </div></section>

        <section className="hc-final-section"><div className="hc-container"><div className="hc-final hc-dark">
          <h2 className="hc-h2">{t("acc.final.title")}</h2><p>{t("acc.final.body")}</p>
          <Button asChild className="hc-button hc-button-light"><Link to="/consultation">{t("acc.cta.review")}</Link></Button>
        </div></div></section>
      </main>
      <Footer />
    </div>
  );
};

export default Accounting;
