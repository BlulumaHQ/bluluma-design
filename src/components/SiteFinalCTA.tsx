import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";

/** Shared final band for interior pages that do not already have a CTA. `afterSubmit` is used on the thank-you page. */
export default function SiteFinalCTA({ afterSubmit = false }: { afterSubmit?: boolean }) {
  const { t } = useLang();
  return (
    <section className="site-page-final">
      <div className="site-container">
        <div className="home-final site-dark">
          <h2>{t(afterSubmit ? "cta.thanks.title" : "ait.final.title")}</h2>
          <p>{t(afterSubmit ? "cta.thanks.body" : "ait.final.body")}</p>
          <Button asChild variant="siteLight"><Link to={afterSubmit ? "/services/ai-automation" : "/consultation"}>{t(afterSubmit ? "cta.thanks.btn" : "ait.hero.cta")}</Link></Button>
        </div>
      </div>
    </section>
  );
}
