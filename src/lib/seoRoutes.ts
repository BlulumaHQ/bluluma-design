// Static, indexable routes with per-language <title> and meta description.
// Used at runtime by LocaleHead and at build time by the pre-render plugin
// (vite.config.ts), so keep this file free of "@/..." imports and React.

export interface RouteMeta {
  path: string;
  priority: number;
  /** Date this page's content or meta last changed (YYYY-MM-DD) — update it with every content edit. Feeds sitemap <lastmod>. */
  updated?: string;
  en: { title: string; description: string };
  zh: { title: string; description: string };
}

export const seoRoutes: RouteMeta[] = [
  {
    path: "/",
    priority: 1.0,
    updated: "2026-12-24",
    en: {
      title: "AI Business Systems — Run Your Business Like a Team of Thirty | Bluluma",
      description: "AI business systems in Vancouver: calls answered, leads followed up, marketing done. Plus websites for clinics, Realtors and pre-sale developers.",
    },
    zh: {
      title: "AI 商業系統・一個人，也能像一間公司｜Bluluma",
      description: "溫哥華 AI 商業系統：接電話、跟進客人、做行銷，每月一起檢討。另有牙醫診所、房仲與預售建案網站，中英文服務，免費策略諮詢。",
    },
  },
  {
    path: "/healthcare",
    priority: 0.9,
    updated: "2026-12-02",
    en: {
      title: "Dental Website Design Vancouver + Ads, SEO & AI Follow-up | Bluluma",
      description: "Dental website design in Vancouver plus Google Ads, SEO and AI patient follow-up. Free growth plan in 2 business days. From $888 setup + $168/month.",
    },
    zh: {
      title: "溫哥華牙醫網站設計與病人獲客系統：廣告、SEO、AI 跟進｜Bluluma",
      description: "溫哥華牙醫診所的 Google 廣告、SEO、網站與 AI 病人詢問系統。2 個工作天內免費提供獲客規劃。建置費 $888 起＋每月 $168。",
    },
  },
  {
    path: "/real-estate",
    priority: 0.9,
    updated: "2026-12-02",
    en: {
      title: "Realtor Website Design Vancouver + Ads & AI CRM | Bluluma",
      description: "Realtor website design in Vancouver: a CREA-powered website, ads that reach buyers moving here and the Housvis AI CRM. From $488 setup + $98/month.",
    },
    zh: {
      title: "溫哥華房仲網站設計與獲客系統：廣告、AI CRM｜Bluluma",
      description: "廣告找到準備搬來溫哥華的買家、CREA 房源網站接住名單、Housvis AI CRM 跟進到成交。建置費 $488 起＋每月 $98，全程代管。",
    },
  },
  {
    path: "/presale",
    priority: 0.9,
    updated: "2026-12-02",
    en: {
      title: "Presale Marketing Website Vancouver: Ads & VIP Leads | Bluluma",
      description: "Presale marketing in Vancouver: a project website, Google and Meta ads and VIP registration, with leads routed to your sales team. Quoted per project.",
    },
    zh: {
      title: "溫哥華預售建案網站與 VIP 獲客系統｜Bluluma",
      description: "開賣前填滿 VIP 名單：Google 與 Meta 廣告、建案網站、VIP 登記，名單即時送到銷售團隊。依建案報價。",
    },
  },
  {
    path: "/accounting",
    priority: 0.9,
    updated: "2026-12-07",
    en: {
      title: "AI Automation for Accounting Firms: Document Chasing & Bilingual Replies | Bluluma",
      description: "Automatic document chasing, receipt capture, bilingual AI email drafts and deadline reminders, set up in your own accounts. Free guide: 5 AI tools for accounting firms.",
    },
    zh: {
      title: "會計事務所 AI 自動化：自動催件、中英回信草稿｜Bluluma",
      description: "自動催件、收據辨識、中英雙語 AI 回信草稿和截止日提醒，裝在你自己的帳號裡。免費下載《會計事務所的 5 個 AI 工具》指南。",
    },
  },
  {
    path: "/portfolio",
    priority: 0.8,
    en: {
      title: "Portfolio — Website Design Projects | Bluluma",
      description: "Live websites designed and built by Bluluma for healthcare, real estate, pre-sale and small businesses.",
    },
    zh: {
      title: "作品集｜Bluluma 網站設計案例",
      description: "Bluluma 為醫療、房地產、預售建案與中小企業設計並建置的上線網站。",
    },
  },
  {
    path: "/services",
    priority: 0.8,
    updated: "2026-12-24",
    en: {
      title: "Services — AI Automation, Marketing & Websites | Bluluma",
      description: "AI automation, SEO & AEO, ads, social and websites in Vancouver, with plans for dental clinics, Realtors and pre-sale developers. Free consultation.",
    },
    zh: {
      title: "服務項目：AI 自動化、行銷與網站｜Bluluma",
      description: "溫哥華 AI 自動化、SEO 與 AEO、廣告、社群與網站，並有牙醫診所、房仲與預售建案專屬方案。一個團隊全包，免費諮詢。",
    },
  },
  {
    path: "/services/seo-aeo",
    priority: 0.8,
    updated: "2026-12-24",
    en: {
      title: "SEO & AEO — Get Found on Google and in AI Answers | Bluluma",
      description: "SEO and AEO in Vancouver: local SEO, Google Business Profile and AI search so ChatGPT and Google AI recommend your clinic or business.",
    },
    zh: {
      title: "SEO 與 AEO：讓 Google 和 AI 都找得到你｜Bluluma",
      description: "溫哥華 SEO 與 AEO：在地 SEO、Google 商家檔案與 AI 搜尋優化，讓 ChatGPT 和 Google AI 推薦你的診所或公司。每月報告。",
    },
  },
  {
    path: "/services/ads-lead-funnels",
    priority: 0.8,
    updated: "2026-12-24",
    en: {
      title: "Google & Facebook Ads Management + Lead Funnels | Bluluma",
      description: "Google and Facebook ads in Vancouver with landing pages, tracking and instant AI follow-up, for clinics, Realtors and pre-sale projects.",
    },
    zh: {
      title: "Google 與 Facebook 廣告代操＋Lead Funnel｜Bluluma",
      description: "溫哥華 Google 與 Facebook 廣告代操，搭配 landing page、轉換追蹤和 AI 即時跟進，適合診所、房仲與預售建案。",
    },
  },
  {
    path: "/services/social-media-video",
    priority: 0.8,
    updated: "2026-12-24",
    en: {
      title: "Social Media Management & Video Production | Bluluma",
      description: "Social media and video in Vancouver: weekly bilingual posts, Reels and TikTok videos, video ads and DM replies, for clinics, Realtors and more.",
    },
    zh: {
      title: "社群經營與影片製作｜中英雙語｜Bluluma",
      description: "溫哥華社群經營與影片製作：每週中英雙語貼文、Reels 與 TikTok 短影片、影片廣告和私訊回覆，適合診所、房仲等行業。",
    },
  },
  {
    path: "/services/web-design",
    priority: 0.7,
    updated: "2026-12-24",
    en: {
      title: "Web Design Agency Vancouver — Conversion Websites | Bluluma",
      description: "Vancouver web design agency building custom websites that turn visitors into bookings and leads: clear offer, auto-reply forms, SEO and monthly care.",
    },
    zh: {
      title: "溫哥華網站設計｜高轉換率客製網站與每月代管｜Bluluma",
      description: "溫哥華網站設計：把訪客變成預約與名單的客製網站，清楚訴求、即時自動回覆表單、SEO 基礎與每月代管，提供醫療、房仲與預售方案。",
    },
  },
  {
    path: "/services/ecommerce-websites",
    priority: 0.7,
    en: {
      title: "Ecommerce Websites | Bluluma",
      description: "Shopify, custom-built, and hybrid ecommerce solutions designed to maximize product presentation and sales.",
    },
    zh: {
      title: "電商網站｜Bluluma",
      description: "Shopify、客製與混合式電商方案，最大化商品呈現與銷售表現。",
    },
  },
  {
    path: "/services/branding-design",
    priority: 0.7,
    updated: "2026-12-24",
    en: {
      title: "Branding & Identity Design — Logo, Brand Guide & Signage | Bluluma",
      description: "Logo design, colour and type systems, brand guidelines and real-world applications — signage, window graphics and print. See the AccuQi Wellness case study.",
    },
    zh: {
      title: "品牌與識別設計｜Logo、品牌指南與招牌｜Bluluma",
      description: "Logo 設計、色彩與字體系統、品牌指南，延伸到招牌、櫥窗貼與印刷品。看 AccuQi Wellness 品牌案例。",
    },
  },
  {
    path: "/services/ai-automation",
    priority: 0.9,
    updated: "2026-12-24",
    en: {
      title: "AI Automation for Small Business in Vancouver | Bluluma",
      description: "AI automation for Vancouver small businesses, clinics and Realtors: five AI employees set up and managed monthly. Free consultation.",
    },
    zh: {
      title: "溫哥華 AI 自動化：你的 AI 團隊｜小型企業與一人公司｜Bluluma",
      description: "溫哥華 AI 自動化：五位 AI 員工（接待、業務、行銷、行政、總經理），適合小型企業、診所與房仲，每月持續管理。免費諮詢。",
    },
  },
  {
    path: "/solutions",
    priority: 0.6,
    en: {
      title: "Solutions | Bluluma",
      description: "Doing everything yourself, losing website visitors, or looking smaller than you are? See which part is slowing your business down and what fixes it.",
    },
    zh: {
      title: "解決方案｜Bluluma",
      description: "什麼事都自己做、客人看了網站就走、看起來比實際規模小？找出你的生意卡在哪一段，以及怎麼解決。",
    },
  },
  {
    path: "/industries",
    priority: 0.6,
    updated: "2026-12-24",
    en: {
      title: "Industries We Specialize In | Bluluma",
      description: "Bluluma specializes in websites for healthcare clinics, Realtors and pre-sale developers, each with its own plan. Other projects get a custom quote.",
    },
    zh: {
      title: "專精產業｜Bluluma",
      description: "Bluluma 專精醫療診所、房仲與預售建商網站，各有專屬方案；其他專案依需求報價。",
    },
  },
  {
    path: "/case-studies",
    priority: 0.6,
    updated: "2026-12-24",
    en: {
      title: "Case Studies | Bluluma",
      description: "How Bluluma approaches website and brand projects: the problem, the process and the result.",
    },
    zh: {
      title: "案例研究｜Bluluma",
      description: "Bluluma 如何進行網站與品牌專案：問題、過程與成果。",
    },
  },
  {
    path: "/process",
    priority: 0.6,
    en: {
      title: "Our Website Design Process | Bluluma",
      description: "Five steps from the first call to a system that keeps getting better: learn how you work, design, build, launch and improve.",
    },
    zh: {
      title: "網站設計流程｜Bluluma",
      description: "從第一次通話到系統越跑越順的五個步驟：了解你怎麼做生意、設計、建置、上線、持續改進。",
    },
  },
  {
    path: "/pricing",
    priority: 0.6,
    updated: "2026-12-24",
    en: {
      title: "Website Design Pricing for Clinics, Realtors & Developers | Bluluma",
      description: "Clear plans by industry: clinics from $888 + $168/mo, Realtors from $488 + $98/mo, pre-sale projects quoted per project. Other projects get a custom quote.",
    },
    zh: {
      title: "網站設計價格｜診所、房仲與建商方案｜Bluluma",
      description: "各產業方案價格公開：診所 $888 起＋每月 $168、房仲 $488 起＋每月 $98、預售建案依案報價。其他專案依需求報價。",
    },
  },
  {
    path: "/privacy",
    priority: 0.3,
    updated: "2026-11-19",
    en: {
      title: "Privacy Policy | Bluluma",
      description: "How Bluluma Design collects, uses and protects personal information from our website, proposals and client projects.",
    },
    zh: {
      title: "隱私權政策｜Bluluma",
      description: "Bluluma Design 如何收集、使用與保護網站、提案與客戶專案中的個人資料。",
    },
  },
  {
    path: "/terms",
    priority: 0.3,
    updated: "2026-11-19",
    en: {
      title: "Terms of Service | Bluluma",
      description: "Terms for Bluluma website design projects, 12-month industry plans, hosting, care and SEO.",
    },
    zh: {
      title: "服務條款｜Bluluma",
      description: "Bluluma 網站設計專案、12 個月產業方案、主機代管、維護與 SEO 的服務條款。",
    },
  },
  {
    path: "/agency",
    priority: 0.6,
    updated: "2026-12-24",
    en: {
      title: "About Bluluma — Led by Creative Director Sony Lin",
      description: "Bluluma was founded in Vancouver in 2012 by Sony Lin, a designer with 20+ years of experience and 500+ websites, in English and Chinese.",
    },
    zh: {
      title: "關於 Bluluma｜創意總監 Sony Lin 帶領的溫哥華設計工作室",
      description: "Bluluma 2012 年創立於溫哥華，創辦人 Sony Lin 有 20 多年設計經驗，做過 500+ 個網站，提供中英雙語服務。",
    },
  },
  {
    path: "/insights",
    priority: 0.7,
    updated: "2026-12-24",
    en: {
      title: "Insights | Bluluma",
      description: "Insights for Vancouver clinics, Realtors and small businesses: website costs, AI follow-up, SEO and AI search, and lead generation.",
    },
    zh: {
      title: "文章｜Bluluma",
      description: "給溫哥華診所、房仲與小型企業的文章：網站費用、AI 跟進、SEO 與 AI 搜尋、開發客戶。",
    },
  },
  {
    path: "/consultation",
    priority: 0.8,
    updated: "2026-11-29",
    en: {
      title: "Free AI Automation Consultation | Bluluma",
      description: "Tell us your team size and biggest headache. We reply within 1 business day with which tasks AI can take over and how we would set it up.",
    },
    zh: {
      title: "免費 AI 自動化諮詢｜Bluluma",
      description: "告訴我們員工人數和你最煩惱的事，1 個工作天內回覆哪些工作可以交給 AI，以及要怎麼建立。",
    },
  },
  {
    path: "/apps",
    priority: 0.8,
    updated: "2026-12-28",
    en: {
      title: "App Design Portfolio: Apps We Build and Run | Bluluma",
      description: "Apps designed and built by Bluluma in Vancouver for collectors, Realtors, travellers, families and Shopify stores. Open any demo.",
    },
    zh: {
      title: "App 設計開發作品｜Bluluma",
      description: "Bluluma 自己設計開發的 App：玩具收藏、房仲跟進、旅遊分帳、兒童英文、家庭菜單和 Shopify 管理，都有示範版可以玩。",
    },
  },
  {
    path: "/apps/toyscope",
    priority: 0.6,
    updated: "2026-12-28",
    en: {
      title: "ToyScope: Toy Scanner App for Collectors | Bluluma",
      description: "Scan a toy, see its price range, then keep it or sell it. ToyScope is a collector app designed and built by Bluluma in Vancouver.",
    },
    zh: {
      title: "ToyScope 玩具掃描估價 App｜Bluluma",
      description: "拍玩具看行情，記成收藏或刊登出售。ToyScope 是 Bluluma 設計開發的玩具收藏家 App。",
    },
  },
  {
    path: "/apps/housvis",
    priority: 0.6,
    updated: "2026-12-28",
    en: {
      title: "Housvis: Follow-up App for Realtors | Bluluma",
      description: "Voice notes become client files, tasks and follow-up drafts. Housvis is a Realtor app designed and built by Bluluma in Vancouver.",
    },
    zh: {
      title: "Housvis 房仲客戶跟進 App｜Bluluma",
      description: "語音筆記變成客戶資料、待辦和跟進訊息。Housvis 是 Bluluma 為房仲設計開發的 App。",
    },
  },
  {
    path: "/apps/wayline",
    priority: 0.6,
    updated: "2026-12-28",
    en: {
      title: "Wayline: Trip Planner and Expense Splitting App | Bluluma",
      description: "Plan each day, track spending and settle up with the fewest transfers. Wayline is a travel app designed and built by Bluluma.",
    },
    zh: {
      title: "Wayline 旅遊行程與分帳 App｜Bluluma",
      description: "排行程、記花費，用最少次轉帳結清。Wayline 是 Bluluma 設計開發的旅遊 App。",
    },
  },
  {
    path: "/apps/little-landing",
    priority: 0.6,
    updated: "2026-12-28",
    en: {
      title: "Little Landing: English App for Newcomer Kids | Bluluma",
      description: "Everyday English for Chinese-speaking kids aged 6 to 13 who just moved here. A learning game designed and built by Bluluma.",
    },
    zh: {
      title: "Little Landing 新移民兒童英文 App｜Bluluma",
      description: "給 6 到 13 歲華語孩子的生活英文冒險，學校、朋友家、超市都用得到。Bluluma 設計開發。",
    },
  },
  {
    path: "/apps/plumpot",
    priority: 0.6,
    updated: "2026-12-28",
    en: {
      title: "Plumpot: Weekly Menu and Grocery App | Bluluma",
      description: "The week’s menu, each grocery list and when to start cooking. Plumpot is a family meal planner designed and built by Bluluma.",
    },
    zh: {
      title: "Plumpot 一週菜單與買菜 App｜Bluluma",
      description: "排好一週菜單、買菜清單和開始煮飯的時間。Plumpot 是 Bluluma 設計開發的家庭 App。",
    },
  },
  {
    path: "/apps/nightclerk",
    priority: 0.6,
    updated: "2026-12-28",
    en: {
      title: "NightClerk: Stock and Pricing for Shopify Stores | Bluluma",
      description: "Stock, reorders and competitor prices checked overnight, with a short list to approve each morning. Designed and built by Bluluma.",
    },
    zh: {
      title: "NightClerk Shopify 庫存與定價管理｜Bluluma",
      description: "晚上檢查庫存、進貨和對手價格，早上給你一張清單決定。Bluluma 設計開發。",
    },
  },
  {
    path: "/branding",
    priority: 0.8,
    updated: "2026-12-24",
    en: {
      title: "Branding & Logo Design Portfolio | Bluluma",
      description: "Brand identities by Bluluma: logos, colour systems, signage, packaging and mascots for clinics, developers, construction firms and shops in Vancouver.",
    },
    zh: {
      title: "品牌設計作品集｜Logo 與品牌識別｜Bluluma",
      description: "Bluluma 的品牌識別作品：為溫哥華的診所、開發商、營造公司和商店設計 Logo、品牌色、招牌、包裝和吉祥物。",
    },
  },
  {
    path: "/branding/accuqi-wellness",
    priority: 0.6,
    updated: "2026-11-29",
    en: {
      title: "AccuQi Wellness Brand Identity | Bluluma",
      description: "Logo, icon, brand guide, storefront signage and window graphics for AccuQi Wellness, a wellness studio in Port Moody.",
    },
    zh: {
      title: "AccuQi Wellness 品牌識別設計｜Bluluma",
      description: "為高貴林港養生工作室 AccuQi Wellness 設計 Logo、圖示、品牌手冊、店面招牌與櫥窗。",
    },
  },
  {
    path: "/branding/nightclerk",
    priority: 0.6,
    updated: "2026-11-29",
    en: {
      title: "NightClerk Brand Identity & Mascot | Bluluma",
      description: "Wordmark, app icon and robot mascot for NightClerk, a Shopify automation service that works the night shift.",
    },
    zh: {
      title: "NightClerk 品牌識別與吉祥物設計｜Bluluma",
      description: "為 Shopify 自動化服務 NightClerk 設計字標、App 圖示和機器人吉祥物。",
    },
  },
  {
    path: "/branding/friendly-dental",
    priority: 0.6,
    updated: "2026-11-29",
    en: {
      title: "Friendly Dental Centre Brand Identity | Bluluma",
      description: "Bilingual logo, colours and stationery for Friendly Dental Centre in Richmond, pairing a hand-brushed 友 with a clean English wordmark.",
    },
    zh: {
      title: "Friendly Dental Centre 品牌識別設計｜Bluluma",
      description: "為列治文 Friendly Dental Centre 設計中英雙語 Logo、品牌色與文具，結合手寫「友」字與英文字標。",
    },
  },
  {
    path: "/branding/btn-real-estate",
    priority: 0.6,
    updated: "2026-11-29",
    en: {
      title: "BTN Real Estate Services Brand Identity | Bluluma",
      description: "Logo, colour system, signage and stationery for BTN Real Estate Services, a Vancouver real estate development company.",
    },
    zh: {
      title: "BTN Real Estate Services 品牌識別設計｜Bluluma",
      description: "為溫哥華房地產開發公司 BTN Real Estate Services 設計 Logo、品牌色、招牌與文具。",
    },
  },
  {
    path: "/branding/kchen-construction",
    priority: 0.6,
    updated: "2026-11-29",
    en: {
      title: "K. Chen Construction Brand Identity | Bluluma",
      description: "Bilingual logo, site signage and stationery for K. Chen Construction, a construction management firm in Vancouver.",
    },
    zh: {
      title: "K. Chen Construction 品牌識別設計｜Bluluma",
      description: "為溫哥華工程管理公司 K. Chen Construction 設計雙語 Logo、工地招牌與文具。",
    },
  },
  {
    path: "/branding/secret-builders-society",
    priority: 0.6,
    updated: "2026-11-29",
    en: {
      title: "Secret Builders Society Brand Identity | Bluluma",
      description: "Cube logo, brand guide, packaging and stickers for Secret Builders Society, a Gundam, figure and model kit shop.",
    },
    zh: {
      title: "Secret Builders Society 品牌識別設計｜Bluluma",
      description: "為鋼彈、公仔與模型店 Secret Builders Society 設計立方體 Logo、品牌手冊、包裝和貼紙。",
    },
  },
  {
    path: "/install",
    priority: 0.4,
    updated: "2026-12-12",
    en: {
      title: "Add a Web App to Your Home Screen: iPhone, Android, Computer | Bluluma",
      description: "Step-by-step guide to add a Bluluma web app to your home screen: iPhone Safari (Share, Add to Home Screen), Android Chrome (Install app) and desktop Chrome or Edge.",
    },
    zh: {
      title: "如何把網頁 App 加到主畫面：iPhone、Android、電腦｜Bluluma",
      description: "一步步教你把 Bluluma 的網頁 App 加到主畫面：iPhone Safari（分享、加入主畫面）、Android Chrome（安裝應用程式）與電腦版 Chrome、Edge。",
    },
  },
  {
    path: "/proposal",
    priority: 0.7,
    en: {
      title: "Contact Bluluma — Start Your Project",
      description: "Tell us about your business and website goals, and we'll map the next step.",
    },
    zh: {
      title: "聯絡我們｜Bluluma",
      description: "告訴我們你的事業與網站目標，我們會幫你規劃下一步。",
    },
  },
];

export const routeMetaFor = (path: string) => {
  const clean = path !== "/" ? path.replace(/\/+$/, "") : path;
  return seoRoutes.find((r) => r.path === clean);
};
