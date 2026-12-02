import { ArrowRight, Check, Mail } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { Button } from "./ui/button";
import { IndustryReveal } from "./IndustryReveal";

export default function IndustryFeatureDemo({ developer }: { developer: boolean }) {
  const { t } = useLang();
  if (developer) return <div className="ind-registration-demo">
    <div className="ind-demo-form" aria-hidden="true"><span className="ind-gold-label">{t("ind.demoLabel")}</span><div className="ind-demo-fields"><label>{t("ind.firstName")}<input disabled placeholder={t("ind.firstName")} /></label><label>{t("ind.email")}<input disabled placeholder={t("ind.email")} /></label></div><p>{t("ind.interested")}</p><div className="ind-unit-pills">{["oneBed", "twoBed", "townhome", "agent"].map((key) => <span key={key} className={key === "twoBed" ? "ind-unit-selected" : ""}>{t(`ind.${key}`)}</span>)}</div><Button disabled tabIndex={-1} className="ind-demo-submit">{t("ind.register")}</Button></div>
    <div className="ind-routing"><Mail size={20} /><span>{t("ind.routing")}</span></div>
  </div>;
  const rows: [string, string, string, string][] = [["new", "hvTagLead", "hvLead", "8:02 AM"], ["price", "hvTagMatch", "hvMatch", "8:03 AM"], ["sold", "hvTagNext", "hvNext", "9:15 AM"]];
  return <div className="ind-sync"><div className="ind-sync-top"><div className="ind-sync-chips"><span>{t("ind.hvFrom")}</span><ArrowRight size={20} /><span>Housvis</span></div><span className="ind-sync-status"><i />{t("ind.hvOn")}</span></div><p className="ind-sync-label">{t("ind.hvLabel")}</p><div className="ind-sync-rows">{rows.map(([style, tag, body, time], i) => <IndustryReveal key={tag} delay={i * 180}><div className="ind-sync-row"><span className={`ind-sync-tag ind-sync-tag-${style}`}>{t(`ind.${tag}`)}</span><span>{t(`ind.${body}`)}</span><time>{time}</time></div></IndustryReveal>)}</div><div className="ind-sync-bottom"><Check size={18} />{t("ind.hvBottom")}</div></div>;
}