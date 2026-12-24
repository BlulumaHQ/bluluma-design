import { Button } from "@/components/ui/button";
import { useState, useEffect, FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Check } from "lucide-react";
import { FinalBand, LightHero, Steps } from "@/components/InnerParts";
import { useLang } from "@/lib/i18n";
import Turnstile from "@/components/Turnstile";
import { INDUSTRY_LABEL, INDUSTRY_ORDER, PACKAGE_NAME, PACKAGES, priceText } from "@/lib/packagePricing";

const Reveal = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => {
  const ref = useScrollReveal<HTMLDivElement>({ delay });
  return <div ref={ref} className={className}>{children}</div>;
};

const inputClass =
  "w-full border border-border px-4 py-3 text-sm bg-background text-foreground rounded-lg focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground";

const NEEDS = [
  "Website Design",
  "Branding / Logo",
  "Marketing / Social Media",
  "AI Automation",
  "Full Package",
];

const NEEDS_ZH: Record<string, string> = {
  "Website Design": "網站設計",
  "Branding / Logo": "品牌 / Logo",
  "Marketing / Social Media": "行銷 / 社群媒體",
  "AI Automation": "AI 自動化",
  "Full Package": "全方位方案",
};

const Start = () => {
  const { lang } = useLang();
  const zh = lang === "zh";
  const tt = (en: string, z: string) => (zh ? z : en);
  const tx = (b: { en: string; zh: string }) => (zh ? b.zh : b.en);
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [needs, setNeeds] = useState<string[]>([]);
  const [formLoadedAt] = useState(() => String(Date.now()));

  useEffect(() => {
    const prevTitle = document.title;
    document.title = zh ? "開始你的專案｜Bluluma" : "Start Your Project | Bluluma Design";
    const meta = document.querySelector('meta[name="description"]');
    const prevDesc = meta?.getAttribute("content") ?? null;
    if (meta) {
      meta.setAttribute(
        "content",
        zh
          ? "申請網站設計、品牌、行銷與自動化服務提案。Bluluma 協助企業建立更強的線上形象。"
          : "Request a proposal for website design, branding, marketing, and automation services. Bluluma Design helps businesses build a stronger online presence."
      );
    }
    return () => {
      document.title = prevTitle;
      if (meta && prevDesc !== null) meta.setAttribute("content", prevDesc);
    };
  }, [zh]);

  const toggleNeed = (n: string) =>
    setNeeds((prev) => (prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n]));

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const fd = new FormData(e.currentTarget);
      fd.set("needs", needs.join(", "));
      const res = await fetch("/.netlify/functions/contact", {
        method: "POST",
        body: fd,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        navigate("/thank-you");
      } else {
        setError(tt("Something went wrong. Please try again.", "發生錯誤，請再試一次。"));
        setSubmitting(false);
      }
    } catch {
      setError(tt("Network error. Please try again.", "網路連線錯誤，請再試一次。"));
      setSubmitting(false);
    }
  };

  return (
    <div className="site-page site-page-start">
      <LightHero title={tt("Tell us about your business", "告訴我們你的事業")} sub={tt("A few details is all we need. We reply within 1 business day with clear next steps, no obligation.", "填幾個基本資料就好。我們會在 1 個工作天內回覆，告訴你下一步，沒有任何義務。")} />

      {/* Form */}
      <section id="proposal-form" className="scroll-mt-24">
        <div className="section-container py-12 md:py-16 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">
          <Reveal className="lg:col-span-2">
            <div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <input type="hidden" name="source" value="bluluma start project" />
                <input type="hidden" name="_t" value={formLoadedAt} />
                <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}>
                  <label htmlFor="website_hp">{tt("Leave this field empty", "請勿填寫此欄位")}</label>
                  <input type="text" id="website_hp" name="website_hp" tabIndex={-1} autoComplete="off" defaultValue="" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="text-sm font-medium block mb-2">{tt("Full Name *", "姓名 *")}</label>
                    <input id="name" name="name" type="text" required maxLength={100} className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm font-medium block mb-2">{tt("Email Address *", "電子郵件 *")}</label>
                    <input id="email" name="email" type="email" required maxLength={255} className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="business" className="text-sm font-medium block mb-2">{tt("Business Name", "公司名稱")}</label>
                    <input id="business" name="business" type="text" maxLength={150} className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="website" className="text-sm font-medium block mb-2">{tt("Website (optional)", "網站（選填）")}</label>
                    <input id="website" name="website" type="text" maxLength={255} placeholder="https://" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="industry" className="text-sm font-medium block mb-2">{tt("Industry", "產業")}</label>
                    <select id="industry" name="industry" className={inputClass} defaultValue="">
                      <option value="" disabled>{tt("Select industry", "選擇產業")}</option>
                      <option value="Healthcare / Dental">{tt("Healthcare / Dental", "醫療 / 牙醫診所")}</option>
                      <option value="Realtor">{tt("Realtor", "房仲")}</option>
                      <option value="Developer / Pre-sale">{tt("Developer / Pre-sale", "建商 / 預售建案")}</option>
                      <option value="Shopify / E-commerce">{tt("Shopify / E-commerce", "Shopify / 電商")}</option>
                      <option value="Restaurant">{tt("Restaurant", "餐廳")}</option>
                      <option value="Other">{tt("Other", "其他")}</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="timeline" className="text-sm font-medium block mb-2">{tt("Timeline (optional)", "時程（選填）")}</label>
                    <select id="timeline" name="timeline" className={inputClass} defaultValue="">
                      <option value="" disabled>{tt("Select timeline", "選擇時程")}</option>
                      <option value="ASAP">{tt("ASAP", "越快越好")}</option>
                      <option value="Within 2–4 weeks">{tt("Within 2–4 weeks", "2–4 週內")}</option>
                      <option value="Within 1–2 months">{tt("Within 1–2 months", "1–2 個月內")}</option>
                      <option value="Flexible">{tt("Flexible", "時間彈性")}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <span className="text-sm font-medium block mb-3">{tt("What do you need?", "你需要什麼服務？")}</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {NEEDS.map((n) => {
                      const active = needs.includes(n);
                      return (
                        <Button variant="ghost"
                          type="button"
                          key={n}
                          onClick={() => toggleNeed(n)}
                          className={`flex items-center justify-between text-left px-4 py-3 rounded-lg border text-sm transition-all ${
                            active
                              ? "border-primary bg-primary/5 text-foreground"
                              : "border-border bg-background text-foreground hover:border-primary/50"
                          }`}
                          aria-pressed={active}
                        >
                          <span className="font-medium">{zh ? NEEDS_ZH[n] ?? n : n}</span>
                          <span
                            className={`flex items-center justify-center w-5 h-5 rounded border ${
                              active ? "bg-primary border-primary text-primary-foreground" : "border-border"
                            }`}
                          >
                            {active && <Check size={12} strokeWidth={3} />}
                          </span>
                        </Button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="details" className="text-sm font-medium block mb-2">{tt("Project Details *", "專案說明 *")}</label>
                  <textarea
                    id="details"
                    name="details"
                    rows={6}
                    required
                    maxLength={2000}
                    className={`${inputClass} resize-none`}
                    placeholder={tt("Tell us about your business, what you currently have, and what you're looking to improve.", "請描述你的事業、目前現況，以及想改善的地方。")}
                  />
                </div>

                <Turnstile error={error} />
                {error && <p className="text-sm text-destructive">{error}</p>}

                <div className="pt-2">
                  <Button variant="ghost"
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center px-8 py-4 site-button text-sm font-semibold rounded-lg disabled:opacity-50"
                  >
                    {submitting ? tt("Sending...", "傳送中…") : tt("Get Started", "送出")}
                  </Button>
                  <p className="mt-4 text-xs text-muted-foreground">
                    {tt("Reply within 1 business day · No obligation", "1 個工作天內回覆 · 沒有任何義務")}
                  </p>
                </div>
              </form>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <aside className="lg:sticky lg:top-28 space-y-6">
              <div className="in-aside">
                <p className="text-sm font-bold mb-2">{tx(PACKAGE_NAME.generic)}</p>
                <ul className="space-y-3">
                  {INDUSTRY_ORDER.map((v) => (
                    <li key={v} className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="font-semibold text-foreground">{tx(INDUSTRY_LABEL[v])}</span>
                      <span className="text-muted-foreground whitespace-nowrap">{priceText(v, zh)}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  {tt("Other businesses and add-ons are quoted to your scope.", "其他行業與加購項目依需求報價。")}
                </p>
                <Link to="/pricing" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                  {tt("See what's included →", "查看方案內容 →")}
                </Link>
              </div>
              <div className="in-aside">
                <p className="text-sm font-bold mb-2">{tt("Prefer email?", "想直接寫信？")}</p>
                <a href="mailto:support@bluluma.com" className="text-sm text-primary font-semibold hover:underline">support@bluluma.com</a>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      <div className="home-page in-page">
        <section className="home-section"><div className="site-container">
          <h2 className="home-h2">{tt("What happens next", "接下來的流程")}</h2>
          <Steps items={[
            { h: tt("We read it", "我們先看過"), b: tt("We go through your answers and get to know what your business needs.", "我們會看完你送出的資料，了解你的事業需要什麼。") },
            { h: tt("You get a proposal", "你收到提案"), b: tt("Clear scope, timeline and price.", "範圍、時程和價格都寫清楚。") },
            { h: tt("We start", "開始動工"), b: tt("Once you approve it, the project begins.", "你確認後，專案就開始。") },
          ]} />
        </div></section>
        <section className="home-section home-soft"><div className="site-container in-fit">
          <div><h2>{tt("A good fit if", "適合你，如果")}</h2><ul>
            <li>{tt("You want a professional website or brand", "你想要專業的網站或品牌")}</li>
            <li>{tt("You run a clinic or sell homes and want more leads", "你經營診所或賣房，想要更多客人")}</li>
            <li>{tt("You like a clear, structured way of working", "你喜歡清楚、有步驟的合作方式")}</li>
            <li>{tt("You are ready to invest in your business", "你準備好投資自己的事業")}</li>
          </ul></div>
          <div className="is-not"><h2>{tt("Not a fit if", "不適合，如果")}</h2><ul>
            <li>{tt("You only want the cheapest option", "你只想找最便宜的")}</li>
            <li>{tt("You need it delivered the same day", "你需要當天交件")}</li>
            <li>{tt("You are not ready to invest yet", "你還沒準備好投資")}</li>
          </ul></div>
        </div></section>
        <FinalBand title={tt("Prefer to talk first?", "想先聊聊？")} body={tt("Not sure what you need yet? Send us a short note and we'll help you find the right plan.", "還不確定需要什麼？寫幾句話給我們，我們幫你找出最適合的方案。")} href="mailto:support@bluluma.com" label={tt("Email us", "寫信給我們")} />
      </div>
    </div>
  );
};

export default Start;
