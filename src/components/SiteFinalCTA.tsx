import { FinalBand } from "@/components/InnerParts";
import { useLang } from "@/lib/i18n";

/** Shared closing band for interior pages. `afterSubmit` is used on the thank-you page. */
export default function SiteFinalCTA({ afterSubmit = false }: { afterSubmit?: boolean }) {
  const { t } = useLang();
  return afterSubmit
    ? <FinalBand title={t("cta.thanks.title")} body={t("cta.thanks.body")} to="/services/ai-automation" label={t("cta.thanks.btn")} />
    : <FinalBand title={t("ait.final.title")} body={t("ait.final.body")} to="/consultation" label={t("ait.hero.cta")} />;
}
