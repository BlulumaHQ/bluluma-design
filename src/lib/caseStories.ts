import type { Tt } from "@/components/InnerParts";

/**
 * Full case studies (Jan 2027). A case study slug listed here gets the long page;
 * the others keep the short Before / What we changed / What it does now layout.
 * Only facts a reader can check on the client's own site go in. No estimated results.
 */
type Text = { en: string; zh: string };
export type Shot = { src: string; srcZh?: string; w: number; h: number; alt: Text };
export interface CaseStory {
  metaTitle: Text;
  metaDescription: Text;
  title: Text;
  lead: Text;
  facts: { label: Text; value: Text }[];
  hero: { desktop: Shot; name: string; url: string }[];
  problem: { heading: Text; body: Text[] };
  work: { heading: Text; body: Text; points?: Text[]; desktop?: Shot; phones?: Shot[] }[];
  now: { heading: Text; items: { value: Text; label: Text }[] };
  quote?: { text: Text; name: string; role: Text };
  faq: { q: Text; a: Text }[];
  links: { to: string; label: Text }[];
}

export const pick = (x: Text, tt: Tt) => tt(x.en, x.zh);

const IMG = "/images/case-studies";
const wide = { w: 1600, h: 1000 };
const phone = { w: 600, h: 1298 };

export const caseStories: Record<string, CaseStory> = {
  "friendly-dental": {
    metaTitle: {
      en: "Dental Website Case Study: Two Vancouver-Area Clinics | Bluluma",
      zh: "牙醫網站案例：大溫兩間診所｜Bluluma",
    },
    metaDescription: {
      en: "How we built websites for Friendly Dental Centre in Richmond and Little Mountain Dental in Vancouver: online booking, implant pages and three languages.",
      zh: "列治文 Friendly Dental Centre 與溫哥華 Little Mountain Dental 的網站案例：線上預約、植牙專頁、多語言網站怎麼規劃。",
    },
    title: { en: "Two dental clinics, one clear way to book", zh: "兩間牙醫診所，預約一樣簡單" },
    lead: {
      en: "Friendly Dental Centre in Richmond and Little Mountain Dental in Vancouver belong to the same dentist, Dr. Patrick Wu. We design and look after both websites.",
      zh: "列治文的 Friendly Dental Centre 和溫哥華的 Little Mountain Dental，都是吳沛恆醫師的診所。兩間的網站由我們設計，也由我們長期照顧。",
    },
    facts: [
      { label: { en: "Client", zh: "客戶" }, value: { en: "Dr. Patrick Wu", zh: "吳沛恆醫師" } },
      { label: { en: "Clinics", zh: "診所" }, value: { en: "Richmond and Vancouver, BC", zh: "列治文、溫哥華" } },
      { label: { en: "Our work", zh: "我們負責" }, value: { en: "Websites, hosting, AI chat, Friendly Dental brand identity", zh: "網站、主機、AI 客服、Friendly Dental 品牌識別" } },
      { label: { en: "Languages", zh: "語言" }, value: { en: "English, Chinese, Japanese", zh: "英文、中文、日文" } },
    ],
    hero: [
      { name: "Friendly Dental Centre", url: "https://friendlydental.ca", desktop: { src: `${IMG}/friendly-dental-centre-richmond-website-home.webp`, srcZh: `${IMG}/friendly-dental-centre-richmond-website-home-chinese.webp`, ...wide, alt: { en: "Friendly Dental Centre home page with the clinic lounge and a Book Appointment button", zh: "Friendly Dental Centre 首頁，診所候診區照片與預約按鈕" } } },
      { name: "Little Mountain Dental", url: "https://littlemountaindental.ca", desktop: { src: `${IMG}/little-mountain-dental-vancouver-website-home.webp`, srcZh: `${IMG}/little-mountain-dental-vancouver-website-home-chinese.webp`, ...wide, alt: { en: "Little Mountain Dental home page with the clinic waiting area and a Book Online button", zh: "Little Mountain Dental 首頁，診所候診區照片與線上預約按鈕" } } },
    ],
    problem: {
      heading: { en: "The problem", zh: "原本的問題" },
      body: [
        {
          en: "Friendly Dental looked modern the moment you walked in. Online it looked years older, and on a phone it was hard to find where to book.",
          zh: "走進 Friendly Dental，診所很新、很現代。網站卻像好幾年前做的，用手機看，找不到在哪裡預約。",
        },
        {
          en: "There was a second question to answer. Two clinics with one owner, in two cities, with different patients: should they look the same? We kept them apart. Each clinic has its own colour, its own photos and its own booking page, so patients can see which one they are booking.",
          zh: "還有一個問題要先想清楚：同一位老闆、兩個城市、兩群不同的病人，網站要長得一樣嗎？我們決定分開。兩間各有自己的顏色、照片和預約頁，病人一看就知道自己約的是哪一間。",
        },
      ],
    },
    work: [
      {
        heading: { en: "Booking is always one tap away", zh: "預約按鈕一直都在" },
        body: {
          en: "Most people look up a dentist on their phone, often between two other things. The booking button stays on the edge of the screen as they scroll, and it opens that clinic's own online booking.",
          zh: "很多人是用手機找牙醫，常常是忙到一半順手查。所以預約按鈕會跟著畫面走，滑到哪裡都看得到，點下去就是那間診所自己的線上預約。",
        },
        phones: [
          { src: `${IMG}/friendly-dental-centre-mobile-website.webp`, srcZh: `${IMG}/friendly-dental-centre-mobile-website-chinese.webp`, ...phone, alt: { en: "Friendly Dental Centre website on a phone with the booking button on the right edge", zh: "手機版 Friendly Dental Centre 網站，預約按鈕固定在右側" } },
          { src: `${IMG}/little-mountain-dental-mobile-website.webp`, srcZh: `${IMG}/little-mountain-dental-mobile-website-chinese.webp`, ...phone, alt: { en: "Little Mountain Dental website on a phone with the booking button on the right edge", zh: "手機版 Little Mountain Dental 網站，預約按鈕固定在右側" } },
        ],
      },
      {
        heading: { en: "Implants get a page of their own", zh: "植牙有自己的專頁" },
        body: {
          en: "An implant is a big decision, and one line in a services list does not help anyone make it. Each clinic now has a full implant page in English and Chinese. It covers Dr. Wu's training and experience, how treatment works, and the questions patients ask.",
          zh: "植牙是很大的決定，服務清單裡的一行字幫不上忙。現在兩間診所都有中英文的植牙專頁，寫清楚吳醫師的訓練和經驗、治療怎麼進行，還有病人常問的問題。",
        },
        points: [
          { en: "The page says clearly that an exam and imaging come before any plan or price", zh: "頁面寫明：要先檢查和拍影像，才能談治療計畫和費用" },
          { en: "Credentials are explained in plain words, including what they do not mean", zh: "專業資格用白話解釋，也說明它不代表什麼" },
        ],
        desktop: { src: `${IMG}/friendly-dental-centre-dental-implants-page.webp`, srcZh: `${IMG}/friendly-dental-centre-dental-implants-page-chinese.webp`, ...wide, alt: { en: "Dental implants page on the Friendly Dental Centre website", zh: "Friendly Dental Centre 網站的人工植牙專頁" } },
      },
      {
        heading: { en: "Answers before the phone call", zh: "打電話之前，先找到答案" },
        body: {
          en: "Will my plan cover this? How much is a first visit? What if I am nervous? Little Mountain has six articles on questions like these, each in English and Chinese. Both sites also have an FAQ page and a chat assistant.",
          zh: "保險有沒有給付？第一次看診多少錢？很怕看牙醫怎麼辦？Little Mountain 為這類問題寫了六篇文章，中英文都有。兩個網站也都有常見問題頁和線上客服。",
        },
        desktop: { src: `${IMG}/little-mountain-dental-patient-articles.webp`, srcZh: `${IMG}/little-mountain-dental-patient-articles-chinese.webp`, ...wide, alt: { en: "Patient articles about coverage and costs on the Little Mountain Dental website", zh: "Little Mountain Dental 網站上關於保險給付和費用的文章" } },
      },
    ],
    now: {
      heading: { en: "What the clinics have now", zh: "兩間診所現在有" },
      items: [
        { value: { en: "2", zh: "2" }, label: { en: "websites, each with its own look and its own online booking", zh: "個網站，各有自己的設計和線上預約" } },
        { value: { en: "3", zh: "3" }, label: { en: "languages: English and Chinese at both clinics, plus Japanese at Little Mountain", zh: "種語言：兩間都有英文和中文，Little Mountain 多了日文" } },
        { value: { en: "4", zh: "4" }, label: { en: "implant pages, one in English and one in Chinese for each clinic", zh: "個植牙專頁，每間診所中英文各一頁" } },
        { value: { en: "6", zh: "6" }, label: { en: "patient articles on coverage, cost and dental anxiety, in two languages", zh: "篇衛教文章，談保險、費用和看牙焦慮，中英文都有" } },
      ],
    },
    quote: {
      text: {
        en: "Sony Lin has managed our professional websites for years, and he’s always been punctual, dependable, and professional.",
        zh: "Sony Lin 多年來一直負責管理我們診所的網站，他一向準時、可靠又專業。",
      },
      name: "Dr. Patrick Wu",
      role: { en: "Friendly Dental Centre and Little Mountain Dental", zh: "Friendly Dental Centre 與 Little Mountain Dental" },
    },
    faq: [
      {
        q: { en: "Should two clinics with one owner share a website?", zh: "同一位老闆的兩間診所，可以共用一個網站嗎？" },
        a: {
          en: "Usually not, if they are in different cities. Separate sites let each clinic show its own address, team and booking, and give Google a clear page for each area. Here the two sites share how they work, not how they look.",
          zh: "如果在不同城市，通常分開比較好。各自的網站可以清楚寫自己的地址、團隊和預約方式，Google 也比較知道哪一間在哪一區。這兩個網站用法相同，外觀不同。",
        },
      },
      {
        q: { en: "Does a dental website need separate Chinese pages?", zh: "牙醫網站的中文要做成獨立頁面嗎？" },
        a: {
          en: "Yes, if you want Chinese-speaking patients to find you. On both sites each Chinese page has its own web address, so it can show up when someone searches in Chinese.",
          zh: "想讓講中文的病人找到你，就需要。這兩個網站的每個中文頁都有自己的網址，病人用中文搜尋時才有機會看到。",
        },
      },
      {
        q: { en: "Can you keep our current booking system?", zh: "可以繼續用我們現在的預約系統嗎？" },
        a: {
          en: "In most cases, yes. Both of these clinics book through an outside system, and the website buttons open it directly.",
          zh: "大部分可以。這兩間診所都用外部的預約系統，網站按鈕會直接打開它。",
        },
      },
    ],
    links: [
      { to: "/healthcare", label: { en: "Websites for clinics", zh: "診所網站方案" } },
      { to: "/branding/friendly-dental", label: { en: "Friendly Dental brand identity", zh: "Friendly Dental 品牌識別" } },
    ],
  },
};
