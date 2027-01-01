import { useState, FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useLang } from "@/lib/i18n";
import Turnstile from "@/components/Turnstile";
import { Button } from "@/components/ui/button";

const inputClass =
  "w-full border border-border px-4 py-3 text-sm bg-background text-foreground rounded-lg focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground";

// Submitted values stay in English so every lead reads the same in the inbox / lead sheet.
const TEAM_SIZES = ["Just me", "2–5", "6–20", "20+"];
const AREAS = ["Calls & messages", "Lead follow-up", "Social & marketing", "Invoices & bookkeeping", "Something else"];
// /consultation?need=… comes from the homepage picker: tick what the visitor already told us.
const NEED_AREAS: Record<string, string[]> = { leads: ["Calls & messages", "Lead follow-up"], admin: ["Invoices & bookkeeping"] };

export default function Consultation() {
  const { t } = useLang();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const isOwner = params.get("team") === "owner";
  const picked = NEED_AREAS[params.get("need") ?? ""] ?? [];
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formLoadedAt] = useState(() => String(Date.now()));

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const fd = new FormData(e.currentTarget);
      const areas = fd.getAll("automate").map(String);
      fd.delete("automate");
      fd.set("automate", areas.join(", "));
      const res = await fetch("/.netlify/functions/contact", { method: "POST", body: fd, headers: { Accept: "application/json" } });
      if (res.ok) navigate("/thank-you");
      else { setError(t("consult.error")); setSubmitting(false); }
    } catch {
      setError(t("consult.network"));
      setSubmitting(false);
    }
  };

  return (
    <div className="site-page site-page-start in-consult">
      <div className="in-consult-side site-dark"><div>
        <h1>{t("consult.title")}</h1>
        <p>{t("consult.body")}</p>
        <h2>{t("consult.side.title")}</h2>
        <ol>{[1, 2, 3].map((i) => <li key={i}>{t(`consult.side.${i}`)}</li>)}</ol>
        <p className="in-consult-web">{t("consult.side.web")} <Link to="/proposal">{t("consult.side.webLink")}</Link></p>
      </div></div>
      <div className="in-consult-form">
            <form onSubmit={handleSubmit} className="space-y-8">
              <input type="hidden" name="source" value="bluluma ai team consultation" />
              <input type="hidden" name="_t" value={formLoadedAt} />
              <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}>
                <label htmlFor="website_hp">{t("consult.hp")}</label>
                <input type="text" id="website_hp" name="website_hp" tabIndex={-1} autoComplete="off" defaultValue="" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div><label htmlFor="name" className="text-sm font-medium block mb-2">{t("consult.name")}</label><input id="name" name="name" type="text" required maxLength={100} autoComplete="name" className={inputClass} /></div>
                <div><label htmlFor="email" className="text-sm font-medium block mb-2">{t("consult.email")}</label><input id="email" name="email" type="email" required maxLength={255} autoComplete="email" className={inputClass} /></div>
              </div>

              <div>
                <label htmlFor="message" className="text-sm font-medium block mb-2">{t("consult.pain")}</label>
                <textarea id="message" name="message" rows={5} required maxLength={2000} className={`${inputClass} resize-none`} placeholder={t("consult.painPh")} />
              </div>

              <fieldset>
                <legend className="text-sm font-medium block mb-3">{t("consult.areas")}</legend>
                <div className="consult-chips">
                  {AREAS.map((v, i) => (
                    <label key={v} className="consult-chip">
                      <input type="checkbox" name="automate" value={v} defaultChecked={picked.includes(v)} />
                      <span>{t(`consult.area.${i + 1}`)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Everything below is optional, so the form asks for three things only. */}
              <details className="border border-border rounded-lg">
                <summary className="cursor-pointer px-4 py-3 text-sm font-medium">{t("consult.more")}</summary>
                <div className="space-y-6 px-4 pb-5 pt-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div><label htmlFor="business" className="text-sm font-medium block mb-2">{t("consult.business")}</label><input id="business" name="business" type="text" maxLength={150} autoComplete="organization" className={inputClass} /></div>
                <div><label htmlFor="phone" className="text-sm font-medium block mb-2">{t("consult.phone")}</label><input id="phone" name="phone" type="tel" maxLength={40} autoComplete="tel" className={inputClass} /></div>
                <div className="md:col-span-2"><label htmlFor="industry" className="text-sm font-medium block mb-2">{t("consult.industry")}</label><input id="industry" name="industry" type="text" maxLength={120} placeholder={t("consult.industryPh")} className={inputClass} /></div>
                  </div>
              <fieldset>
                <legend className="text-sm font-medium block mb-3">{t("consult.team")}</legend>
                <div className="consult-chips">
                  {TEAM_SIZES.map((v, i) => (
                    <label key={v} className="consult-chip">
                      <input type="radio" name="teamSize" value={v} defaultChecked={isOwner && i === 1} />
                      <span>{t(`consult.team.${i + 1}`)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
                </div>
              </details>

              <Turnstile error={error} />
              {error && <p className="text-sm text-destructive">{error}</p>}

              <div className="pt-2">
                <Button type="submit" variant="site" disabled={submitting} className="px-8">{submitting ? t("consult.sending") : t("consult.submit")}</Button>
              </div>
            </form>
      </div>
    </div>
  );
}
