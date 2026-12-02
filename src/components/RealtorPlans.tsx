import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { REALTOR_PLANS } from "@/lib/packagePricing";
import { IndustryReveal as Reveal } from "./IndustryReveal";

type Bi = { en: string; zh: string };

const STACK: { item: Bi; price: Bi }[] = [
  { item: { en: "Real estate website platform", zh: "房仲網站平台" }, price: { en: "≈ $70 / mo", zh: "約 $70／月" } },
  { item: { en: "Real estate CRM", zh: "房仲 CRM" }, price: { en: "≈ $69 / mo per user", zh: "約 $69／月（每人）" } },
  { item: { en: "Funnel and automation tool", zh: "名單漏斗與自動化工具" }, price: { en: "≈ $97 / mo + usage", zh: "約 $97／月＋用量費" } },
];

/** Savings comparison + Connect / Essentials / Growth plans for /real-estate. Prices come from packagePricing. */
export default function RealtorPlans() {
  const { lang } = useLang();
  const zh = lang === "zh";
  const tx = (b: Bi) => (zh ? b.zh : b.en);
  const tt = (en: string, z: string) => (zh ? z : en);
  const essentials = REALTOR_PLANS.find((p) => p.id === "essentials")!;

  return (
    <section id="pricing" className="package-pricing section-border bg-background scroll-mt-24">
      <div className="section-container section-padding">
        <Reveal>
          <span className="text-xs uppercase tracking-widest text-primary font-semibold">{tt("One bill", "一個月費")}</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold max-w-2xl">{tt("Stop paying three companies.", "別再付三家公司的錢。")}</h2>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-8 border border-border rounded-xl">
              <div className="text-sm font-bold mb-4">{tt("What most realtors pay today", "一般房仲現在要付的")}</div>
              <ul className="divide-y divide-border text-sm">
                {STACK.map((r) => (
                  <li key={r.item.en} className="flex justify-between gap-4 py-3">
                    <span className="text-muted-foreground">{tx(r.item)}</span>
                    <span className="whitespace-nowrap">{tx(r.price)}</span>
                  </li>
                ))}
                <li className="flex justify-between gap-4 py-3 font-bold">
                  <span>{tt("Typical total", "一般合計")}</span>
                  <span className="whitespace-nowrap">{tt("≈ $236+ / mo", "約 $236+／月")}</span>
                </li>
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">
                {tt("Typical list prices of popular platforms, December 2026, before tax. Some are billed in USD.", "熱門平台 2026 年 12 月公開牌價，未含稅，部分以美金計價。")}
              </p>
            </div>
            <div className="p-8 rounded-xl bg-primary/5 border border-primary flex flex-col justify-center">
              <div className="text-xs uppercase tracking-widest text-primary font-semibold">Lead-to-Close {tx(essentials.name)}</div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-5xl font-extrabold text-foreground">{essentials.monthly}</span>
                <span className="text-sm text-muted-foreground">{tt("/ month", "／月")}</span>
              </div>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                {tt("Website, CRM, AI assistant, hosting and care. One login, one bill, one team to call.", "網站、CRM、AI 助理、主機和維護全包。一個帳號、一張帳單、有事找同一個團隊。")}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <h3 className="mt-16 text-2xl md:text-3xl font-bold max-w-2xl">{tt("Three ways to start.", "三種開始方式。")}</h3>
          <p className="mt-2 text-muted-foreground max-w-2xl">
            {tt("Already have a website? Keep it with Connect. Ready to drop the extra bills? Move everything to Essentials or Growth.", "已經有網站？用 Connect 保留它。想省掉多餘的月費？整套搬到 Essentials 或 Growth。")}
          </p>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {REALTOR_PLANS.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <div className={`h-full p-8 rounded-xl flex flex-col border ${p.featured ? "border-primary bg-primary/5" : "border-border bg-background"}`}>
                <div className="text-xs uppercase tracking-widest text-primary font-semibold min-h-[1rem]">{p.featured ? tt("Recommended", "推薦") : ""}</div>
                <h4 className="mt-2 text-xl font-bold text-foreground">{tx(p.name)}</h4>
                <p className="text-sm text-muted-foreground">{tx(p.fit)}</p>
                <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="inline-flex items-baseline gap-2 whitespace-nowrap">
                    <span className="text-3xl font-extrabold">{p.setup}</span>
                    <span className="text-sm text-muted-foreground">{tt("setup", "建置費")}</span>
                  </span>
                  <span className="inline-flex items-baseline gap-2 whitespace-nowrap">
                    <span className="text-xl font-bold">+ {p.monthly}</span>
                    <span className="text-sm text-muted-foreground">{tt("/ month", "／月")}</span>
                  </span>
                </div>
                <ul className="mt-6 space-y-2.5 text-sm flex-1">
                  {p.items.map((it) => (
                    <li key={it.en} className="flex gap-2.5">
                      <Check size={16} className="text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground leading-relaxed">{tx(it)}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/proposal" className={`mt-8 inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold rounded-lg ${p.featured ? "site-button" : "border border-border hover:border-primary hover:text-primary transition-colors"}`}>
                  {tt("Book a free strategy call", "預約免費策略諮詢")}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-xs text-muted-foreground max-w-3xl">
          {tt("Prices in CAD. 12-month plan, then month-to-month. Ad spend is paid directly to Google and Meta, never marked up. Housvis Conversational Voice Pro is an optional add-on.", "價格為加幣。12 個月方案，之後按月續約。廣告費由你直接付給 Google 和 Meta，我們不加價。Housvis 對話語音 Pro 為選購。")}
        </p>
      </div>
    </section>
  );
}

const FAQ: { q: Bi; a: Bi }[] = [
  {
    q: { en: "Do I have to move my current website?", zh: "我一定要把網站搬過來嗎？" },
    a: { en: "No. The Connect plan keeps your site and adds a Home Match page, a button and a form connection, so every lead still lands in Housvis.", zh: "不用。Connect 方案保留你的網站，加上 Home Match 頁面、按鈕和表單串接，名單一樣全部進 Housvis。" },
  },
  {
    q: { en: "Who pays for the ads?", zh: "廣告費誰付？" },
    a: { en: "You pay Google and Meta directly. We never mark up ad spend. The Growth fee covers running and tuning the ads.", zh: "廣告費你直接付給 Google 和 Meta，我們不加價。Growth 的月費是廣告管理與優化的費用。" },
  },
  {
    q: { en: "What is Housvis?", zh: "Housvis 是什麼？" },
    a: { en: "Our own AI CRM for realtors, built mobile-first for solo agents and small teams. It logs every lead, remembers each client, matches listings and reminds you who to call.", zh: "我們自己為房仲打造的 AI CRM，手機優先，適合個人經紀和小團隊。每筆名單自動建檔、記住每位客人、配對房源、提醒你該打給誰。" },
  },
  {
    q: { en: "Can it work in Chinese or Korean?", zh: "可以用中文或韓文嗎？" },
    a: { en: "Yes. Your website, ads and follow-up messages can all be bilingual.", zh: "可以。網站、廣告和跟進訊息都可以雙語。" },
  },
];

export function RealtorFAQ() {
  const { lang } = useLang();
  const zh = lang === "zh";
  const tx = (b: Bi) => (zh ? b.zh : b.en);
  return (
    <section id="faq" className="hc-section">
      <div className="hc-container">
        <Reveal>
          <span className="hc-eyebrow">FAQ</span>
          <h2 className="hc-h2">{zh ? "常見問題" : "Questions realtors ask."}</h2>
        </Reveal>
        <div className="mt-8 divide-y divide-border border-y border-border max-w-3xl">
          {FAQ.map((f) => (
            <details key={f.q.en} className="group py-5">
              <summary className="cursor-pointer list-none flex justify-between gap-4 font-semibold text-foreground">
                {tx(f.q)}
                <span className="text-primary transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground leading-relaxed">{tx(f.a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
