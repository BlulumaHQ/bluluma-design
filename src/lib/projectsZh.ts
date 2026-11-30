// Traditional Chinese (Taiwan usage) copy for the case-study projects in projects.ts.
import type { Project } from "./projects";

type ZhFields = Pick<Project, "description" | "summary" | "challenge" | "strategy" | "outcome"> &
  Partial<Pick<Project, "location" | "scope" | "sections" | "faqs">>;

const PROJECTS_ZH: Record<string, ZhFields> = {
  "accuqi-wellness": {
    description: "為 Port Moody 一家新開的針灸養生館打造品牌、店面、網站與預約系統，讓老闆不需要櫃台人員也能營運。",
    summary: "新開的養生館不請櫃台也能運作：線上預約、收款、禮物卡與初診表單都由同一套系統處理。",
    challenge: "Port Moody 一家新開的中醫養生館，沒有品牌、沒有店面設計、沒有網站，也沒有預約系統；兩位老闆希望把時間花在療程上，而不是接電話和處理文書。",
    strategy: "我們一次設計好所有客人看得到的部分，再把日常營運建立在診所本來就需要的工具上：用 Square 處理預約、收款與禮物卡，網站上的初診表單則會自動把資料寫進客人檔案。",
    outcome: "AccuQi 開幕時，從人行道立牌到網站預約按鈕都是同一個品牌，預約也不需要櫃台人員。最後一塊初診表單自動化，會在開幕前完成。",
    location: "加拿大卑詩省 Port Moody",
    scope: ["Logo 與迷你品牌手冊", "立體招牌與人行道雙面立牌", "英、中、韓三語櫥窗設計", "中英雙語網站", "Square 預約、收款與禮物卡", "初診與同意書表單自動化（進行中）"],
    sections: [
      { title: "每個接觸點都是同一個品牌", content: "Logo 是用一雙照護的手畫成的字母 Q，尾巴順著脊椎的線條。它延伸到立體招牌、櫥窗（每一扇窗一項服務，並列英文、中文與韓文）以及網站；客人路過店面、之後上網搜尋，看到的都是同一家店。" },
      { title: "不用櫃台也能接預約", content: "老闆想要線上預約，但不希望客人指定特定的師傅。Square Appointments 關閉「選擇員工」後正好做到這點：客人只選服務和時間，由店家安排師傅。不必來回打電話、不會重複預約，開幕第一天也不用先請櫃台。" },
      { title: "收初診表單，但不保存健康紀錄", content: "養生館每位新客人都需要簽署初診與同意書。即將上線的網站表單會產生簽名版 PDF，用 email 寄給客人和店家，只把重點（同意日期、過敏、健康備註）寫進客人的 Square 檔案；網站資料庫不保存任何醫療資料。" },
      { title: "用老闆本來就在用的工具", content: "自己開發預約系統，代表要長期維護軟體、每個月付費。我們改用診所櫃台本來就在用的 Square，一次性設定費，我們不另收每月軟體費。" },
    ],
    faqs: [
      { q: "小診所可以不請櫃台就接受線上預約嗎？", a: "可以。透過 Square Appointments 這類系統，客人可以自己線上預約、買禮物卡，並自動收到確認通知，不需要有人接電話排行程。Port Moody 的 AccuQi Wellness 就是這樣運作。" },
      { q: "小診所應該自己開發預約系統，還是用 Square Appointments？", a: "大多數小診所用現成平台比較好：穩定、能和櫃台刷卡機整合，也不需要維護。AccuQi 原本想要客製系統，我們建議改用 Square Appointments 並關閉「選擇員工」。" },
      { q: "診所怎麼在網路上收初診表單，又不把健康資料存在網站？", a: "表單可以產生簽名版 PDF 寄給客人和診所，只把同意日期、過敏等簡短備註傳到預約系統的客人檔案，網站資料庫不保存任何健康紀錄。" },
      { q: "大溫哥華有誰能幫新公司一次做好品牌、網站和自動化？", a: "Bluluma 為大溫哥華的新公司與一人公司設計品牌、建置網站，並設定背後的自動化流程：預約、收款、表單與後續追蹤，例如 Port Moody 的 AccuQi Wellness。" },
    ],
  },
  "friendly-dental": {
    description: "現代牙醫診所的品牌與網站，傳達信任、清楚與專業。",
    summary: "以轉換為核心的診所網站與識別系統，讓初診病患能放心預約。",
    challenge: "診所實際環境很現代，網路形象卻顯得過時：手機版的行動呼籲薄弱，各個接觸點也缺乏一致的信任感。",
    strategy: "我們簡化資訊動線、強化服務層次，並以更沉穩的醫療品牌語言搭配更清楚的預約路徑。",
    outcome: "完成後的網站可信、親切，也更容易把搜尋與轉介來的流量轉換成預約。",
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
    description: "為營養品牌設計的現代電商網站。",
    summary: "精簡的電商店面，強化商品信任、方便重複瀏覽，讓購買決策更清楚。",
    challenge: "品牌需要更清爽的線上購物體驗，能快速說明商品價值，又不會讓消費者感到資訊過多。",
    strategy: "我們著重更清楚的商品架構、更有自信的視覺層次，以及從探索到結帳更順暢的路徑。",
    outcome: "網站更有質感、以商品為主角，也為擴大線上銷售打好基礎。",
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
  "Professional Services": "專業服務",
  Other: "其他",
};

export const SERVICE_ZH: Record<string, string> = {
  "Brand Identity": "品牌識別",
  "Website Platform": "網站平台",
  "Marketing Collateral": "行銷物料",
  "MLS IDX Integration": "MLS IDX 整合",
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
