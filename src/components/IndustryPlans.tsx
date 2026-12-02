import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { HEALTHCARE_PLANS, PRESALE_PLANS, REALTOR_PLANS, type IndustryPlan, type IndustryVariant } from "@/lib/packagePricing";
import { IndustryReveal as Reveal } from "./IndustryReveal";

type Bi = { en: string; zh: string };

const STACK: { item: Bi; price: Bi }[] = [
  { item: { en: "Real estate website platform", zh: "房仲網站平台" }, price: { en: "≈ $70 / mo", zh: "約 $70／月" } },
  { item: { en: "Real estate CRM", zh: "房仲 CRM" }, price: { en: "≈ $69 / mo per user", zh: "約 $69／月（每人）" } },
  { item: { en: "Funnel and automation tool", zh: "名單漏斗與自動化工具" }, price: { en: "≈ $97 / mo + usage", zh: "約 $97／月＋用量費" } },
];

type Copy = { label: Bi; title: Bi; intro: Bi; note: Bi; cta: Bi };

const PLANS: Record<IndustryVariant, IndustryPlan[]> = { realtor: REALTOR_PLANS, healthcare: HEALTHCARE_PLANS, presale: PRESALE_PLANS };

const COPY: Record<IndustryVariant, Copy> = {
  realtor: {
    label: { en: "Plans", zh: "方案" },
    title: { en: "Three ways to start.", zh: "三種開始方式。" },
    intro: { en: "Already have a website? Keep it with Connect. Ready to drop the extra bills? Move everything to Essentials or Growth.", zh: "已經有網站？用 Connect 保留它。想省掉多餘的月費？整套搬到 Essentials 或 Growth。" },
    note: { en: "Prices in CAD. 12-month plan, then month-to-month. Ad spend is paid directly to Google and Meta, never marked up. Housvis Conversational Voice Pro is an optional add-on.", zh: "價格為加幣。12 個月方案，之後按月續約。廣告費由你直接付給 Google 和 Meta，我們不加價。Housvis 對話語音 Pro 為選購。" },
    cta: { en: "Book a free strategy call", zh: "預約免費策略諮詢" },
  },
  healthcare: {
    label: { en: "Plans", zh: "方案" },
    title: { en: "One patient growth system. Three ways to start.", zh: "一套病人獲客系統，三種開始方式。" },
    intro: { en: "Happy with your website? Keep it with Connect. Want one team responsible for new patients? Essentials and Growth put the website, SEO, ads and follow-up in one place.", zh: "滿意現在的網站？用 Connect 保留它。想讓同一個團隊對新病人負責？Essentials 和 Growth 把網站、SEO、廣告和跟進放在同一個地方。" },
    note: { en: "Prices in CAD. 12-month plan, then month-to-month. Ad spend is paid directly to Google, never marked up.", zh: "價格為加幣。12 個月方案，之後按月續約。廣告費由診所直接付給 Google，我們不加價。" },
    cta: { en: "Get my free growth plan", zh: "索取免費獲客規劃" },
  },
  presale: {
    label: { en: "Plans", zh: "方案" },
    title: { en: "One VIP system. Three ways to start.", zh: "一套 VIP 獲客系統，三種開始方式。" },
    intro: { en: "Already have a project site? Connect plugs in registration, ads and lead routing. Starting fresh? Launch builds the site, and Launch + Ads fills the VIP list too.", zh: "建案已經有網站？Connect 直接接上登記、廣告和名單分派。從零開始？Launch 打造建案網站，Launch + Ads 連 VIP 名單也幫你填滿。" },
    note: { en: "Every project is quoted after a short call. The monthly fee runs only during your sales period. Ad spend is paid directly to Google and Meta, never marked up.", zh: "每個建案在簡短通話後報價。月費只在銷售期間收取。廣告費由你直接付給 Google 和 Meta，我們不加價。" },
    cta: { en: "Book a call", zh: "預約通話" },
  },
};

/** Plans for an industry landing page; the realtor page also gets the one-bill savings comparison. */
export default function IndustryPlans({ variant, ctaHref = "/proposal" }: { variant: IndustryVariant; ctaHref?: string }) {
  const { lang } = useLang();
  const zh = lang === "zh";
  const tx = (b: Bi) => (zh ? b.zh : b.en);
  const tt = (en: string, z: string) => (zh ? z : en);
  const essentials = REALTOR_PLANS.find((p) => p.id === "essentials")!;
  const c = COPY[variant];
  const savings = variant === "realtor";

  return (
    <section id="pricing" className="package-pricing section-border bg-background scroll-mt-24">
      <div className="section-container section-padding">
        {savings && <>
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

        </>}
        <Reveal delay={savings ? 120 : 0}>
          {!savings && <span className="text-xs uppercase tracking-widest text-primary font-semibold">{tx(c.label)}</span>}
          <h3 className={`${savings ? "mt-16" : "mt-3"} text-2xl md:text-3xl font-bold max-w-2xl`}>{tx(c.title)}</h3>
          <p className="mt-2 text-muted-foreground max-w-2xl">{tx(c.intro)}</p>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PLANS[variant].map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <div className={`h-full p-8 rounded-xl flex flex-col border ${p.featured ? "border-primary bg-primary/5" : "border-border bg-background"}`}>
                <div className="text-xs uppercase tracking-widest text-primary font-semibold min-h-[1rem]">{p.featured ? tt("Recommended", "推薦") : ""}</div>
                <h4 className="mt-2 text-xl font-bold text-foreground">{tx(p.name)}</h4>
                <p className="text-sm text-muted-foreground">{tx(p.fit)}</p>
                {p.setup ? <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="inline-flex items-baseline gap-2 whitespace-nowrap">
                    <span className="text-3xl font-extrabold">{p.setup}</span>
                    <span className="text-sm text-muted-foreground">{tt("setup", "建置費")}</span>
                  </span>
                  <span className="inline-flex items-baseline gap-2 whitespace-nowrap">
                    <span className="text-xl font-bold">+ {p.monthly}</span>
                    <span className="text-sm text-muted-foreground">{tt("/ month", "／月")}</span>
                  </span>
                </div> : <div className="mt-5 text-xl font-bold text-foreground">{tt("Quoted per project", "依建案報價")}</div>}
                <ul className="mt-6 space-y-2.5 text-sm flex-1">
                  {p.items.map((it) => (
                    <li key={it.en} className="flex gap-2.5">
                      <Check size={16} className="text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground leading-relaxed">{tx(it)}</span>
                    </li>
                  ))}
                </ul>
                <Link to={ctaHref} className={`mt-8 inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold rounded-lg ${p.featured ? "site-button" : "border border-border hover:border-primary hover:text-primary transition-colors"}`}>
                  {tx(c.cta)}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-xs text-muted-foreground max-w-3xl">{tx(c.note)}</p>
      </div>
    </section>
  );
}

const FAQS: Record<IndustryVariant, { q: Bi; a: Bi }[]> = {
  realtor: [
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
  ],
  healthcare: [
    {
      q: { en: "Do we have to replace our website?", zh: "我們一定要換網站嗎？" },
      a: { en: "No. Connect keeps your current site and adds a treatment landing page, a booking button and the inquiry system, so every new patient inquiry is still captured and followed up.", zh: "不用。Connect 保留你現在的網站，加上療程 landing page、預約按鈕和詢問系統，每個新病人詢問一樣會被接住、被跟進。" },
    },
    {
      q: { en: "Is SEO included?", zh: "有包含 SEO 嗎？" },
      a: { en: "Essentials covers local SEO: your Google Business Profile and one article a month. Growth adds the full SEO and AI-search program, so you show up when patients search for treatments like implants or Invisalign.", zh: "Essentials 包含在地 SEO：Google 商家檔案和每月 1 篇文章。Growth 再加上完整 SEO 與 AI 搜尋優化，病人搜尋植牙、隱適美這類療程時找得到你。" },
    },
    {
      q: { en: "Who pays for the ads?", zh: "廣告費誰付？" },
      a: { en: "Your clinic pays Google directly. We never mark up ad spend. The Growth fee covers running and tuning the ads.", zh: "廣告費由診所直接付給 Google，我們不加價。Growth 的月費是廣告管理與優化的費用。" },
    },
    {
      q: { en: "Does it replace our practice software?", zh: "會取代我們的診所管理系統嗎？" },
      a: { en: "No. New inquiries arrive by email and in one inquiry list your front desk can check. Your practice management software stays as it is.", zh: "不會。新詢問會寄到 email，並集中在一個櫃台隨時能查看的詢問清單。你現有的診所管理系統完全不用動。" },
    },
  ],
  presale: [
    {
      q: { en: "Our project already has a website. Can we still use this?", zh: "建案已經有網站，還能用嗎？" },
      a: { en: "Yes. Connect adds the VIP registration page, ads and lead routing alongside your current site.", zh: "可以。Connect 在你現有網站旁邊加上 VIP 登記頁、廣告和名單分派。" },
    },
    {
      q: { en: "Who pays for the ads?", zh: "廣告費誰付？" },
      a: { en: "You pay Google and Meta directly. We never mark up ad spend.", zh: "廣告費你直接付給 Google 和 Meta，我們不加價。" },
    },
    {
      q: { en: "Does it work with our sales team's CRM?", zh: "可以接我們銷售團隊的 CRM 嗎？" },
      a: { en: "Every registration is sent to your sales team the moment it arrives, tagged by unit type, and can be exported or routed into your CRM.", zh: "每筆登記一進來就送到銷售團隊，並依房型標記，也可以匯出或分派到你們的 CRM。" },
    },
    {
      q: { en: "How is it priced?", zh: "價格怎麼算？" },
      a: { en: "Every project is different, so we quote after a short call about your timeline and unit count. The monthly fee runs only during your sales period.", zh: "每個建案都不一樣，簡短了解你的時程和戶數後再報價。月費只在銷售期間收取。" },
    },
  ],
};

export function IndustryFAQ({ variant }: { variant: IndustryVariant }) {
  const { lang } = useLang();
  const zh = lang === "zh";
  const tx = (b: Bi) => (zh ? b.zh : b.en);
  return (
    <section id="faq" className="hc-section">
      <div className="hc-container">
        <Reveal>
          <span className="hc-eyebrow">FAQ</span>
          <h2 className="hc-h2">{zh ? "常見問題" : "Common questions."}</h2>
        </Reveal>
        <div className="mt-8 divide-y divide-border border-y border-border max-w-3xl">
          {FAQS[variant].map((f) => (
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
