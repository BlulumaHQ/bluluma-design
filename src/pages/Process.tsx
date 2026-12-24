import { useLang } from "@/lib/i18n";
import { FinalBand, PhotoHero } from "@/components/InnerParts";

const Process = () => {
  const { t, lang } = useLang();
  const tt = (en: string, zh: string) => (lang === "zh" ? zh : en);
  return (
    <div className="home-page industry-theme ait-page in-page">
      <PhotoHero
        photo={{ src: "/images/home/small-business-owner-client-meeting-cafe.webp", w: 1536, h: 1024, pos: "70% 40%", alt: tt("A business owner listening to a client across a cafe table", "老闆在咖啡店裡聽客人說話") }}
        title={t("process.hero.title")} accent={t("process.hero.accent")}>
        <p>{t("process.hero.sub")}</p>
      </PhotoHero>
      <section className="home-section"><div className="site-container">
        <ol className="in-stages">
          {[1, 2, 3, 4, 5].map((n) => (
            <li key={n}><span aria-hidden="true">{n}</span><h2>{t(`process.s${n}.title`)}</h2><p>{t(`process.s${n}.desc`)}</p></li>
          ))}
        </ol>
      </div></section>
      <FinalBand title={t("process.cta.title")} body={t("process.cta.sub")} to="/consultation" label={t("sv.cta.consult")} />
    </div>
  );
};

export default Process;
