import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useLang } from "@/lib/i18n";
import PortfolioScreenshotViewport from "@/components/PortfolioScreenshotViewport";
import { Mascot } from "@/components/NightClerkMascot";

const SBS_URL = "https://secretbuilderssociety.ca/";
const SBS_FULL =
  "https://uzdjwpkgldzhnoxjeyrw.supabase.co/storage/v1/object/public/content-images/b237218e-d944-4af0-87b2-09379102e53e/portfolio/sbs-collect-build/main-cloudflare_worker-full.jpg?v=1795579860169";
const NIGHT_BG = "#131B2E";

const Reveal = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => {
  const ref = useScrollReveal<HTMLDivElement>({ delay });
  return <div ref={ref} className={className}>{children}</div>;
};

const FEATURES = [1, 2, 3, 4, 5, 6];

/** Ecommerce service page: SBS as the Shopify design proof, NightClerk as the automation running behind it. */
const EcommerceShowcase = () => {
  const { t, lang } = useLang();
  const nightclerkUrl = lang === "zh" ? "https://nightclerk.ca/zh" : "https://nightclerk.ca/";

  return (
    <>
      {/* Case study: the storefront */}
      <section className="section-border">
        <div className="section-container section-padding grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <Reveal>
            <span className="text-[11px] font-medium uppercase tracking-widest text-primary">{t("ecomsc.case.eyebrow")}</span>
            <h2 className="mt-3 text-2xl font-bold md:text-4xl">{t("ecomsc.case.title")}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{t("ecomsc.case.body")}</p>
            <ul className="mt-6 space-y-3 text-sm">
              {[1, 2, 3].map((n) => (
                <li key={n} className="flex gap-3">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span>{t(`ecomsc.case.pt${n}`)}</span>
                </li>
              ))}
            </ul>
            <a
              href={SBS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block text-sm font-medium text-primary hover:underline"
            >
              {t("ecomsc.case.link")} ↗
            </a>
          </Reveal>
          <Reveal delay={120} className="mx-auto w-full max-w-md">
            <a href={SBS_URL} target="_blank" rel="noopener noreferrer" aria-label={t("ecomsc.case.link")} className="block">
              <PortfolioScreenshotViewport src={SBS_FULL} alt={t("ecomsc.case.alt")} autoScrollOnHover />
            </a>
          </Reveal>
        </div>
      </section>

      {/* Behind the storefront: NightClerk */}
      <section className="relative overflow-hidden text-white" style={{ background: NIGHT_BG }}>
        <div className="section-container section-padding">
          <Reveal className="grid items-end gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-widest" style={{ color: "#F2D68A" }}>
                {t("ecomsc.nc.eyebrow")}
              </span>
              <h2 className="mt-3 max-w-2xl text-2xl font-bold md:text-4xl" style={{ color: "#FFFFFF" }}>{t("ecomsc.nc.title")}</h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-white/70">{t("ecomsc.nc.body")}</p>
            </div>
            <Mascot pose="clipboard" outline={NIGHT_BG} size={150} className="hidden h-auto md:block" label="NightClerk mascot" />
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((n, i) => (
              <Reveal key={n} delay={i * 60}>
                <div className="h-full rounded-xl border border-white/10 bg-white/[0.04] p-6">
                  <div className="text-2xl font-bold" style={{ color: "#8FE0B8" }}>{t(`ecomsc.nc.f${n}.k`)}</div>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{t(`ecomsc.nc.f${n}.b`)}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 flex flex-col gap-6 border-t border-white/10 pt-10 md:flex-row md:items-center md:justify-between">
            <p className="max-w-xl text-lg font-semibold md:text-xl" style={{ color: "#FFFFFF" }}>{t("ecomsc.nc.closer")}</p>
            <a
              href={nightclerkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="site-button inline-block shrink-0 px-7 py-3 text-center text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ background: "#F2D68A", color: NIGHT_BG }}
            >
              {t("ecomsc.nc.cta")} →
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default EcommerceShowcase;
