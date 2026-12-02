// Single source of truth for Bluluma package pricing (Nov 2026).
// Three core industries, each with its own plan. Everything else is a custom quote.
// Never hardcode these prices anywhere else — import from here.

export type IndustryVariant = "healthcare" | "realtor" | "presale";
export type PackageVariant = "generic" | IndustryVariant;

type Bi = { en: string; zh: string };

export interface IndustryPackage {
  /** Shown before the setup price, e.g. "From". */
  setupPrefix?: Bi;
  setup: string;
  monthly: string;
  /** Short note after the monthly price, e.g. "12-month plan". */
  monthlyNote: Bi;
  name: Bi;
  /** Four short lines for hero price cards. */
  highlights: Bi[];
  launch: Bi[];
  monthlyItems: Bi[];
  term: Bi;
  href: string;
  /** Prices are not published; show "Custom quote" instead. */
  quoteOnly?: boolean;
}

export const INDUSTRY_ORDER: IndustryVariant[] = ["healthcare", "realtor", "presale"];

export const PACKAGES: Record<IndustryVariant, IndustryPackage> = {
  healthcare: {
    setup: "$1,688",
    monthly: "$168",
    monthlyNote: { en: "12-month plan", zh: "12 個月方案" },
    name: { en: "Patient Growth Essentials", zh: "病人獲客 Essentials" },
    highlights: [
      { en: "Patient inquiry system with AI follow-up", zh: "病人詢問系統＋AI 自動跟進" },
      { en: "Clinic website with one-tap booking", zh: "診所網站，一鍵預約" },
      { en: "Local SEO and Google Business Profile", zh: "在地 SEO 與 Google 商家檔案" },
      { en: "Hosting, care and a monthly report", zh: "主機、維護與每月報告" },
    ],
    launch: [
      { en: "Patient inquiry system with instant alerts", zh: "病人詢問系統，即時通知" },
      { en: "AI follow-up in English and Chinese", zh: "中英文 AI 自動跟進" },
      { en: "Clinic website built around bookings", zh: "以預約為核心的診所網站" },
      { en: "SEO foundation and Google Business Profile setup", zh: "SEO 基礎架構與 Google 商家檔案設定" },
      { en: "Mobile-first build, tested on every device", zh: "行動裝置優先，各種裝置完整測試" },
    ],
    monthlyItems: [
      { en: "Inquiry system and AI follow-up", zh: "詢問系統與 AI 跟進" },
      { en: "1 SEO article + Google Business Profile update", zh: "1 篇 SEO 文章與 Google 商家檔案更新" },
      { en: "Hosting, SSL, backups and security updates", zh: "主機代管、SSL、備份與安全更新" },
      { en: "Monthly performance report", zh: "每月成效報告" },
    ],
    term: { en: "12-month plan, then month-to-month. Google Ads and the full SEO program are in the Growth plan.", zh: "12 個月方案，之後按月續約。Google 廣告與完整 SEO 在 Growth 方案。" },
    href: "/healthcare",
  },
  realtor: {
    setup: "$1,288",
    monthly: "$98",
    monthlyNote: { en: "12-month plan", zh: "12 個月方案" },
    name: { en: "Lead-to-Close Essentials", zh: "一條龍獲客 Essentials" },
    highlights: [
      { en: "Your own website with live CREA DDF® listings", zh: "個人網站＋CREA DDF® 房源自動更新" },
      { en: "Home Match questionnaire that captures buyers", zh: "Home Match 問卷，接住每位買家" },
      { en: "Housvis AI CRM follows up for you", zh: "Housvis AI CRM 自動幫你跟進" },
      { en: "Hosting, care and updates — one bill", zh: "主機、維護與更新，一個月費全包" },
    ],
    launch: [
      { en: "Custom personal-brand website", zh: "客製個人品牌網站" },
      { en: "CREA DDF® auto-listings, synced daily", zh: "CREA DDF® 自動房源，每日同步" },
      { en: "Home Match questionnaire and landing page", zh: "Home Match 問卷與 landing page" },
      { en: "Housvis AI CRM set up with your contacts", zh: "Housvis AI CRM 建置，匯入你的聯絡人" },
      { en: "Sold listings move to Sold automatically", zh: "成交物件自動移至「已售出」" },
      { en: "Mobile-first build, tested on every device", zh: "行動裝置優先，各種裝置完整測試" },
    ],
    monthlyItems: [
      { en: "Housvis AI CRM and follow-up", zh: "Housvis AI CRM 與自動跟進" },
      { en: "Hosting, SSL, backups and security updates", zh: "主機代管、SSL、備份與安全更新" },
      { en: "CREA DDF® sync monitoring", zh: "CREA DDF® 同步監控" },
      { en: "Up to 30 minutes of content updates", zh: "每月最多 30 分鐘內容更新" },
    ],
    term: { en: "12-month plan, then month-to-month. Google and Meta ads are in the Growth plan.", zh: "12 個月方案，之後按月續約。Google 與 Meta 廣告在 Growth 方案。" },
    href: "/real-estate",
  },
  presale: {
    quoteOnly: true,
    setup: "",
    monthly: "",
    monthlyNote: { en: "during your sales period", zh: "銷售期間" },
    name: { en: "Pre-sale VIP System", zh: "預售 VIP 獲客系統" },
    highlights: [
      { en: "Google and Meta ads that fill your VIP list", zh: "Google 與 Meta 廣告，填滿 VIP 名單" },
      { en: "VIP registration with unit-type tagging", zh: "依房型標記的 VIP 登記" },
      { en: "Project website, floorplans and releases", zh: "建案網站、戶型圖與分批釋出" },
      { en: "Leads sent to your sales team instantly", zh: "名單即時送到銷售團隊" },
    ],
    launch: [
      { en: "Custom project design around your renderings", zh: "以建案效果圖打造的客製設計" },
      { en: "Teaser page and VIP registration", zh: "預告頁與 VIP 登記" },
      { en: "Floorplans and pricing released when you're ready", zh: "依你的時程釋出戶型圖與價格" },
      { en: "Automatic email follow-up for every registrant", zh: "每位登記者自動 email 跟進" },
      { en: "Leads routed to your sales team in real time", zh: "名單即時送到銷售團隊" },
    ],
    monthlyItems: [
      { en: "Ads management and weekly registration report", zh: "廣告代管與每週登記報告" },
      { en: "Floorplan and pricing releases", zh: "戶型與價目表釋出" },
      { en: "VIP list management and exports", zh: "VIP 名單管理與匯出" },
      { en: "Hosting, SSL, backups and security updates", zh: "主機代管、SSL、備份與安全更新" },
    ],
    term: { en: "Quoted per project after a short call. The monthly fee runs only during your sales period.", zh: "簡短通話後依建案報價。月費只在銷售期間收取。" },
    href: "/presale",
  },
};

export const INDUSTRY_LABEL: Record<IndustryVariant, Bi> = {
  healthcare: { en: "Healthcare", zh: "醫療診所" },
  realtor: { en: "Realtors", zh: "房仲" },
  presale: { en: "Pre-sale & Developers", zh: "預售建案與開發商" },
};

export const PACKAGE_NAME: Record<PackageVariant, Bi> = {
  generic: { en: "Website plans", zh: "網站方案" },
  healthcare: PACKAGES.healthcare.name,
  realtor: PACKAGES.realtor.name,
  presale: PACKAGES.presale.name,
};

export const packageLaunch = (v: IndustryVariant): Bi[] => PACKAGES[v].launch;

/** Lowest published setup price, for "from" anchors. */
export const LOWEST_SETUP = PACKAGES.realtor.setup;

/** One-line price text for cards and lists ("$1,288 + $98/mo" or "Custom quote"). */
export const priceText = (v: IndustryVariant, zh: boolean): string => {
  const p = PACKAGES[v];
  if (p.quoteOnly) return zh ? "依建案報價" : "Custom quote";
  return `${p.setupPrefix ? `${zh ? p.setupPrefix.zh : p.setupPrefix.en} ` : ""}${p.setup} + ${p.monthly}${zh ? "／月" : "/mo"}`;
};

export const CUSTOM_QUOTE_ITEMS: Bi[] = [
  { en: "AI receptionist and workflow automation", zh: "AI 接待員與流程自動化" },
  { en: "Chinese or second-language version", zh: "中文或第二語言版本" },
  { en: "Google Ads and Meta Ads management", zh: "Google Ads 與 Meta 廣告代操" },
  { en: "Social media management and video", zh: "社群媒體經營與影片製作" },
  { en: "Businesses outside our three industries", zh: "三大產業以外的其他行業" },
];

/** Realtor Lead-to-Close plans (Dec 2026). Essentials mirrors PACKAGES.realtor. */
export interface IndustryPlan {
  id: string;
  name: Bi;
  fit: Bi;
  /** Omitted for quote-only plans. */
  setup?: string;
  monthly?: string;
  items: Bi[];
  featured?: boolean;
}
/** @deprecated use IndustryPlan */
export type RealtorPlan = IndustryPlan;

export const REALTOR_PLANS: IndustryPlan[] = [
  {
    id: "connect",
    name: { en: "Connect", zh: "Connect 串接" },
    fit: { en: "Keep your current website", zh: "保留你現在的網站" },
    setup: "$488",
    monthly: "$98",
    items: [
      { en: "Home Match landing page on your own domain", zh: "你自己網域上的 Home Match landing page" },
      { en: "Button or embed added to your current site", zh: "在現有網站加按鈕或嵌入問卷" },
      { en: "Your existing contact form connected to Housvis", zh: "現有網站的聯絡表單接進 Housvis" },
      { en: "Housvis AI CRM", zh: "Housvis AI CRM" },
    ],
  },
  {
    id: "essentials",
    name: { en: "Essentials", zh: "Essentials 基本" },
    fit: { en: "Website and CRM in one bill", zh: "網站和 CRM 一個月費" },
    setup: PACKAGES.realtor.setup,
    monthly: PACKAGES.realtor.monthly,
    items: [
      { en: "Personal website with live CREA DDF® listings", zh: "個人網站＋CREA DDF® 房源自動更新" },
      { en: "Home Match questionnaire", zh: "Home Match 問卷" },
      { en: "Housvis AI CRM", zh: "Housvis AI CRM" },
      { en: "Hosting, care and updates", zh: "主機、維護與更新" },
    ],
  },
  {
    id: "growth",
    name: { en: "Growth", zh: "Growth 成長" },
    fit: { en: "We bring you the buyers", zh: "我們幫你把買家帶進來" },
    setup: "$1,888",
    monthly: "$388",
    featured: true,
    items: [
      { en: "Everything in Essentials", zh: "包含 Essentials 全部" },
      { en: "Google and Meta ads, managed", zh: "Google 和 Meta 廣告代管" },
      { en: "Dedicated landing pages", zh: "專屬 landing page" },
      { en: "Monthly tuning from closing feedback", zh: "依成交回饋每月優化" },
    ],
  },
];

/** Clinic patient growth plans (Dec 2026). Essentials mirrors PACKAGES.healthcare. */
export const HEALTHCARE_PLANS: IndustryPlan[] = [
  {
    id: "connect",
    name: { en: "Connect", zh: "Connect 串接" },
    fit: { en: "Keep your current website", zh: "保留你現在的網站" },
    setup: "$888",
    monthly: "$168",
    items: [
      { en: "Landing page for your key treatment", zh: "主打療程的專屬 landing page" },
      { en: "Booking button or form added to your current site", zh: "在現有網站加預約按鈕或表單" },
      { en: "Patient inquiry system with instant alerts", zh: "病人詢問系統，即時通知" },
      { en: "AI follow-up so no inquiry waits", zh: "AI 自動跟進，詢問不再等到隔天" },
    ],
  },
  {
    id: "essentials",
    name: { en: "Essentials", zh: "Essentials 基本" },
    fit: { en: "Inquiry system, website and local SEO", zh: "詢問系統、網站和在地 SEO" },
    setup: PACKAGES.healthcare.setup,
    monthly: PACKAGES.healthcare.monthly,
    items: [
      { en: "Patient inquiry system with AI follow-up", zh: "病人詢問系統＋AI 自動跟進" },
      { en: "Clinic website with one-tap booking", zh: "診所網站，一鍵預約" },
      { en: "Local SEO: Google Business Profile and 1 article a month", zh: "在地 SEO：Google 商家檔案＋每月 1 篇文章" },
      { en: "Hosting, care and a monthly report", zh: "主機、維護與每月報告" },
    ],
  },
  {
    id: "growth",
    name: { en: "Growth", zh: "Growth 成長" },
    fit: { en: "We bring you new patients", zh: "我們幫你把新病人帶進來" },
    setup: "$2,888",
    monthly: "$388",
    featured: true,
    items: [
      { en: "Everything in Essentials", zh: "包含 Essentials 全部" },
      { en: "Google Ads, managed", zh: "Google 廣告代管" },
      { en: "Full SEO and AI-search program", zh: "完整 SEO 與 AI 搜尋優化" },
      { en: "Treatment landing pages (implants, Invisalign and more)", zh: "療程 landing page（植牙、隱適美等）" },
      { en: "Monthly tuning from booked-patient results", zh: "依實際預約結果每月優化" },
    ],
  },
];

/** Pre-sale plans (Dec 2026). Prices are quoted privately, never published. */
export const PRESALE_PLANS: IndustryPlan[] = [
  {
    id: "connect",
    name: { en: "Connect", zh: "Connect 串接" },
    fit: { en: "Your project already has a website", zh: "建案已經有網站" },
    items: [
      { en: "VIP registration page with unit-type tagging", zh: "依房型標記的 VIP 登記頁" },
      { en: "Google and Meta ads, managed", zh: "Google 與 Meta 廣告代管" },
      { en: "Leads sent to your sales team in real time", zh: "名單即時送到銷售團隊" },
      { en: "Weekly registration report", zh: "每週登記報告" },
    ],
  },
  {
    id: "launch",
    name: { en: "Launch", zh: "Launch 上市" },
    fit: { en: "A project website from teaser to sold out", zh: "從預告到完售的建案網站" },
    items: [
      { en: "Project website and teaser page", zh: "建案網站與預告頁" },
      { en: "VIP registration and automatic email follow-up", zh: "VIP 登記與自動 email 跟進" },
      { en: "Floorplans and pricing released on your schedule", zh: "依你的時程釋出戶型與價格" },
      { en: "Leads routed to your sales team and CRM", zh: "名單分派到銷售團隊與 CRM" },
    ],
  },
  {
    id: "launch-ads",
    name: { en: "Launch + Ads", zh: "Launch + Ads 全套" },
    fit: { en: "We fill your VIP list for you", zh: "我們幫你填滿 VIP 名單" },
    featured: true,
    items: [
      { en: "Everything in Launch", zh: "包含 Launch 全部" },
      { en: "Google and Meta ads, managed", zh: "Google 與 Meta 廣告代管" },
      { en: "Ads tuned from real registrations each week", zh: "每週依實際登記優化廣告" },
      { en: "Weekly registration and ad report", zh: "每週登記與廣告報告" },
    ],
  },
];
