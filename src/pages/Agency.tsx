import { useLang } from "@/lib/i18n";
import MeetSony from "@/components/MeetSony";
import { FinalBand, LightHero } from "@/components/InnerParts";

const Agency = () => {
  const { t } = useLang();
  return (
    <div className="home-page industry-theme in-page in-agency">
      <LightHero title={t("agency.title")} sub={t("agency.p1")} />
      <MeetSony full />
      <section className="home-section home-soft"><div className="site-container in-split">
        <h2 className="home-h2">{t("agency.how")}</h2>
        <div className="in-prose"><p>{t("agency.p2")}</p><p className="ait-lines">{t("agency.p3")}</p></div>
      </div></section>
      <section className="in-values"><div className="site-container">
        <ul aria-label={t("agency.values")}>{[1, 2, 3, 4, 5].map((n) => <li key={n}>{t(`agency.values.${n}`)}</li>)}</ul>
        <dl>
          <div><dt>{t("agency.founded")}</dt><dd>2012</dd></div>
          <div><dt>{t("agency.location")}</dt><dd>{t("agency.location.value")}</dd></div>
          <div><dt>{t("agency.focus")}</dt><dd>{t("agency.focus.value")}</dd></div>
          <div><dt>{t("agency.vision")}</dt><dd>{t("agency.vision.text")}</dd></div>
          <div><dt>{t("agency.mission")}</dt><dd>{t("agency.mission.text")}</dd></div>
        </dl>
      </div></section>
      <FinalBand title={t("agency.work-with-us")} body={t("agency.work-with-us-sub")} to="/consultation" label={t("sv.cta.consult")} />
    </div>
  );
};

export default Agency;
