// Traditional Chinese (Taiwan usage) copy for the case-study projects in projects.ts.
import type { Project } from "./projects";

type ZhFields = Pick<Project, "description" | "summary" | "challenge" | "strategy" | "outcome">;

const PROJECTS_ZH: Record<string, ZhFields> = {
  "friendly-dental": {
    description: "現代牙醫診所的品牌與網站，傳達信任、清楚與專業。",
    summary: "同一位老闆的兩間診所：列治文 Friendly Dental Centre 與溫哥華 Little Mountain Dental 的網站。",
    challenge: "診所走進去很現代，網站卻像好幾年前做的。用手機看，找不到在哪裡預約。",
    strategy: "預約按鈕一直留在畫面上，植牙有中英文專頁，常見問題在打電話之前就找得到答案。",
    outcome: "兩間診所各有自己的設計和線上預約，病人可以用自己的語言看網站。",
  },
  "tsai-orthodontics": {
    description: "溫哥華齒顎矯正專科診所的雙語網站與搜尋優化。",
    summary: "溫哥華 Main Street 矯正專科診所的中英雙語網站與 SEO。",
    challenge: "中文版跟英文版共用同一個網址，用中文搜尋的病人找不到診所。",
    strategy: "中英文各 18 頁、各有網址，每項療程一頁，每個月持續做 Google 和 AI 搜尋優化。",
    outcome: "Google 帶來的點擊，從 2026 年 10 月的 96 次增加到 12 月的 147 次。",
  },
  "eric-kim-realty": {
    description: "英文、韓文雙語房仲網站，MLS 房源自動更新。",
    summary: "大溫哥華房仲的英韓雙語網站，直接連接他的 MLS 房源。",
    challenge: "每間房子都要在網站重新輸入一次，講韓文的家庭也需要用自己的語言閱讀。",
    strategy: "網站接上 CREA 官方房源資料，每一頁都有英文和韓文。",
    outcome: "新房源會自己出現在網站上，Eric 不用再輸入第二次。",
  },
  "secret-builders-society": {
    description: "溫哥華鋼彈玩具店的品牌、Shopify 商店和 NightClerk 自動化。",
    summary: "為溫哥華鋼彈玩具店設計品牌、網路商店，以及背後的自動化系統。",
    challenge: "一間小店、幾排架子，供應商卻有好幾千件商品，而且每天在變。",
    strategy: "商店照玩家的習慣分類，上架、定價和庫存都交給 NightClerk。",
    outcome: "2026 年 12 月，NightClerk 檢查全店 120 次，自動建立 1,029 件新商品。",
  },
  "unity-tattoo": {
    description: "溫哥華九位刺青師的店：網站、線上預約和電子同意書。",
    summary: "九位刺青師各有自己的空間，客人用同一個地方預約。",
    challenge: "九位刺青師、九種風格，預約前又有很多問題要先問清楚。",
    strategy: "每位刺青師都上首頁，再用適合手機的短表單，收齊刺青師需要的資料。",
    outcome: "每位刺青師都有作品頁，預約和同意書都能在線上完成。",
  },
  "ttop-chicken": {
    description: "台灣餐廳的三語網站，也服務學校、團體和在家開伙的客人。",
    summary: "來吃飯的、學校、團體和買冷凍料理包的客人，都有自己的入口。",
    challenge: "同一個廚房服務四種客人，每一種想問的事都不一樣。",
    strategy: "每種客人各有一頁，用照片介紹菜色，全部寫成三種語言。",
    outcome: "菜單、學校午餐、冷凍料理包和外燴都在網站上，英文、繁體、簡體都有。",
  },
  "lume-initial-bisou-hair-salons": {
    description: "同一位老闆的三家髮廊，三個網站各有風格。",
    summary: "三家髮廊、一位老闆，每個網站都像走進那家店。",
    challenge: "三家髮廊服務接近，要讓客人一眼就分得出來。",
    strategy: "設計從每家店的空間出發，預約、價錢和應徵的用法保持一致。",
    outcome: "三個網站都已上線，共有 26 份團隊介紹，姊妹店之間也互相連結。",
  },
  "live-at-headwater": {
    description: "現代住宅建案的品牌識別與數位平台。",
    summary: "高端預售建案網站，把對建案的興趣轉換成合格買方的詢問。",
    challenge: "建案要在訪客實際看到房子之前，就賣出一種尚未完成的生活方式，並提早累積買氣。",
    strategy: "我們以地段、理想生活與格局探索為主軸，建立編輯式的敘事，並把名單擷取自然融入瀏覽過程。",
    outcome: "新網站讓銷售團隊有更鮮明的數位故事，也成為早期買方轉換更有力的平台。",
  },
  "btn-real-estate": {
    description: "為房地產開發顧問公司打造的品牌與網站平台。",
    summary: "更鮮明的顧問公司網站，讓 BTN 被視為可信賴的策略夥伴，而不是又一家普通的房地產公司。",
    challenge: "舊網站低估了團隊的專業，潛在客戶找不到足夠的理由，把高價值的開發決策交給 BTN。",
    strategy: "我們用更精準的訊息、克制的視覺設計與更清楚的服務路徑，強調專業權威與諮詢品質。",
    outcome: "BTN 現在有更高端的數位形象，有助於建立高信任度的引薦與業務洽談。",
  },
  "nuera-nutra": {
    description: "為列治文 GMP 認證保健品製造廠設計的網站。",
    summary: "製造業網站：先讓品牌主看懂品質怎麼把關，再帶他們索取報價。",
    challenge: "保健品製造廠講的認證大多一樣，網站必須說清楚 NuEra 比基本標準多做了什麼，又不能讓品牌主覺得資訊過多。",
    strategy: "我們把基本標準和 NuEra 的標準逐項對照，使用真實的生產照片，並只保留兩個清楚的下一步：開發新產品，或申請產品評估。",
    outcome: "品牌主在聯絡之前，就能看到 NuEra 怎麼檢測、記錄和生產，並從任何段落找到合適的洽詢方式。",
  },
  "kchen-construction": {
    description: "營造管理公司的品牌識別與網站。",
    summary: "營造管理公司的品牌與網站，傳達可靠、有條理與商業上的自信。",
    challenge: "公司需要更成熟的形象，才能匹配他們承接專案的規模與分量。",
    strategy: "我們建立更清楚的品牌結構、更有力的訊息層次，以及更嚴謹的網站架構。",
    outcome: "新的系統讓公司看起來更可信，也讓客戶一眼就能評估。",
  },
  "helen-lam-real-estate": {
    description: "整合 MLS IDX 物件搜尋的房地產網站。",
    summary: "為個人信任感、物件探索與手機瀏覽而優化的房仲網站。",
    challenge: "網站需要在經紀人個人品牌，與買賣雙方實用的瀏覽工具之間取得平衡。",
    strategy: "我們強化個人定位，搭配更簡單的物件搜尋入口與更清楚的服務說明。",
    outcome: "整體體驗對客戶來說更精緻，同時仍是日常銷售中實用的工具。",
  },
};

export const INDUSTRY_ZH: Record<string, string> = {
  Dental: "牙醫診所",
  Realtor: "房地產",
  Restaurant: "餐廳",
  Construction: "營造",
  Beauty: "美容",
  Medical: "醫療",
  "Local Business": "在地商家",
  "E-Commerce": "電商",
  Manufacturing: "製造業",
  "Professional Services": "專業服務",
  Other: "其他",
};

export const SERVICE_ZH: Record<string, string> = {
  "Brand Identity": "品牌識別",
  "Website Platform": "網站平台",
  "Marketing Collateral": "行銷物料",
  "MLS IDX Integration": "MLS IDX 整合",
  Automation: "自動化",
  "Online Booking": "線上預約",
};

export const localizeProject = (p: Project, lang: "en" | "zh"): Project => {
  if (lang !== "zh") return p;
  const zh = PROJECTS_ZH[p.slug];
  return {
    ...p,
    ...(zh ?? {}),
    services: p.services.map((s) => SERVICE_ZH[s] ?? s),
  };
};
