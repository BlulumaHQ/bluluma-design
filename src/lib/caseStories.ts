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
  hero: { desktop: Shot; name: Text; url: string }[];
  problem: { heading: Text; body: Text[] };
  work: { heading: Text; body: Text; points?: Text[]; desktop?: Shot; phones?: Shot[] }[];
  /** Work still in testing. Always labelled as such. */
  next?: {
    heading: Text; body: Text;
    phone: { tag: Text; heading: Text; body: Text; points: Text[]; callLabel: Text; call: { who: "ai" | "caller"; text: Text }[] };
    desk: { tag: Text; heading: Text; body: Text; points: Text[]; shot: Shot; caption: Text };
  };
  /** Real measured numbers only, with the source and the exact dates in `note`. */
  results?: { heading: Text; body: Text; label: Text; bars: { label: Text; value: number }[]; note: Text; extra: { value: Text; label: Text }[] };
  /** The automation running behind the site, with counts from its own run log. */
  engine?: {
    heading: Text; body: Text; link: { href: string; hrefZh: string; label: Text };
    steps: { title: Text; body: Text }[]; statsLabel: Text; stats: { value: string; label: Text }[]; note: Text;
  };
  /** One of our own products that fits this trade. Never written as if the client uses it. */
  product?: { icon: string; name: Text; tag: Text; heading: Text; body: Text; points: Text[]; link: { href: string; label: Text }; shot: Shot };
  now: { heading: Text; items: { value: Text; label: Text }[] };
  quote?: { text: Text; name: string; role: Text };
  faq: { q: Text; a: Text }[];
  links: { to: string; label: Text }[];
}

export const pick = (x: Text, tt: Tt) => tt(x.en, x.zh);

const IMG = "/images/case-studies";
const wide = { w: 1600, h: 1000 };
const phone = { w: 600, h: 1298 };
const live = { w: 1373, h: 858 };

export const caseStories: Record<string, CaseStory> = {
  "friendly-dental": {
    metaTitle: {
      en: "Dental Website Case Study: Two Vancouver-Area Clinics | Bluluma",
      zh: "牙醫網站案例：大溫兩間診所｜Bluluma",
    },
    metaDescription: {
      en: "Websites for Friendly Dental Centre and Little Mountain Dental, plus the AI phone receptionist and front-desk system we are building for both clinics.",
      zh: "列治文 Friendly Dental Centre 與溫哥華 Little Mountain Dental 的案例：多語言網站、線上預約，以及正在測試的 AI 電話接待員和櫃台系統。",
    },
    title: { en: "Two dental clinics, one tap to book", zh: "兩間牙醫診所，預約一樣簡單" },
    lead: {
      en: "Friendly Dental Centre in Richmond and Little Mountain Dental in Vancouver belong to the same dentist, Dr. Patrick Wu. We look after both websites, and we are now building the AI phone receptionist and front-desk system behind them.",
      zh: "列治文的 Friendly Dental Centre 和溫哥華的 Little Mountain Dental，都是吳沛恆醫師的診所。兩間的網站由我們設計和照顧，現在也在幫診所做 AI 電話接待員和櫃台系統。",
    },
    facts: [
      { label: { en: "Client", zh: "客戶" }, value: { en: "Dr. Patrick Wu", zh: "吳沛恆醫師" } },
      { label: { en: "Clinics", zh: "診所" }, value: { en: "Richmond and Vancouver, BC", zh: "列治文、溫哥華" } },
      { label: { en: "Our work", zh: "我們負責" }, value: { en: "Websites, Friendly Dental brand identity, AI phone receptionist, front-desk system", zh: "網站、Friendly Dental 品牌識別、AI 電話接待員、櫃台系統" } },
      { label: { en: "Languages", zh: "語言" }, value: { en: "English, Chinese, Japanese", zh: "英文、中文、日文" } },
    ],
    hero: [
      { name: { en: "Friendly Dental Centre", zh: "Friendly Dental Centre" }, url: "https://friendlydental.ca", desktop: { src: `${IMG}/friendly-dental-centre-richmond-website-home.webp`, srcZh: `${IMG}/friendly-dental-centre-richmond-website-home-chinese.webp`, ...wide, alt: { en: "Friendly Dental Centre home page with the clinic lounge and a Book Appointment button", zh: "Friendly Dental Centre 首頁，診所候診區照片與預約按鈕" } } },
      { name: { en: "Little Mountain Dental", zh: "Little Mountain Dental" }, url: "https://littlemountaindental.ca", desktop: { src: `${IMG}/little-mountain-dental-vancouver-website-home.webp`, srcZh: `${IMG}/little-mountain-dental-vancouver-website-home-chinese.webp`, ...wide, alt: { en: "Little Mountain Dental home page with the clinic waiting area and a Book Online button", zh: "Little Mountain Dental 首頁，診所候診區照片與線上預約按鈕" } } },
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
          en: "Will my plan cover this? How much is a first visit? What if I am nervous? Little Mountain has six articles on questions like these. Both sites also have an FAQ page in English and Chinese, and a chat assistant.",
          zh: "保險有沒有給付？第一次看診多少錢？很怕看牙醫怎麼辦？兩個網站都有中英文的常見問題頁和線上客服，Little Mountain 另外有六篇英文文章專門回答這些。",
        },
        desktop: { src: `${IMG}/little-mountain-dental-patient-articles.webp`, srcZh: `${IMG}/little-mountain-dental-faq-page-chinese.webp`, ...wide, alt: { en: "Patient articles about coverage and costs on the Little Mountain Dental website", zh: "Little Mountain Dental 網站的中文常見問題頁" } },
      },
    ],
    next: {
      heading: { en: "Then we moved to the front desk", zh: "網站之後，輪到櫃台" },
      body: {
        en: "A website can bring in a new patient. The front desk still has to answer the phone, call people back and get everything ready for tomorrow. These two parts are in testing now.",
        zh: "網站可以帶來新病人，但電話要有人接、詢問要有人回、明天的預約要先準備好，這些都在櫃台。下面兩項目前在測試中。",
      },
      phone: {
        tag: { en: "In testing", zh: "測試中" },
        heading: { en: "An AI receptionist for missed calls", zh: "沒接到的電話，AI 來接" },
        body: {
          en: "Once it is connected, the AI will pick up when every line is busy. It says it is an AI, answers simple questions, and takes a clear message for the front desk.",
          zh: "接上診所電話後，櫃台忙不過來時就由 AI 接。它會說明自己是 AI，回答簡單的問題，再把留言整理好交給櫃台。",
        },
        points: [
          { en: "It never says a time is booked. The front desk checks the schedule and confirms.", zh: "它不會說「約好了」，一定由櫃台查過班表再確認" },
          { en: "It gives no medical advice. Urgent calls are marked urgent or sent to emergency care.", zh: "它不給醫療建議，緊急狀況會標成急件，或請對方立刻就醫" },
          { en: "The English version for Little Mountain passed all 25 of our written test questions. Live phone tests come next.", zh: "Little Mountain 的英文版已通過我們 25 題文字測試，下一步是實際撥打測試" },
        ],
        callLabel: { en: "Example call", zh: "範例通話" },
        call: [
          { who: "caller", text: { en: "Hi, I'd like a cleaning next Wednesday afternoon.", zh: "你好，我想約下週三下午洗牙。" } },
          { who: "ai", text: { en: "I can take that down for you. Do you have a preferred dentist?", zh: "好的，我幫您記下來。請問有指定的醫師嗎？" } },
          { who: "caller", text: { en: "Dr. Wu, if he's in.", zh: "吳醫師，如果他有看診的話。" } },
          { who: "ai", text: { en: "Got it. The front desk will check the schedule and call you to confirm.", zh: "了解。櫃台會查班表，再打電話跟您確認。" } },
        ],
      },
      desk: {
        tag: { en: "Prototype, tested with the clinic managers", zh: "示範版，診所經理試用中" },
        heading: { en: "One screen for what needs doing today", zh: "今天該做什麼，一個畫面看完" },
        body: {
          en: "Enquiries from the website, the chat and the phone will go into one list. It shows who has waited longest, so staff know who to call first.",
          zh: "網站、線上客服和電話來的新病人詢問，都會放進同一張名單，標出誰等最久，櫃台一看就知道先回電給誰。",
        },
        points: [
          { en: "A checklist before each visit: forms, insurance, consent, X-rays", zh: "每個預約前的準備清單：表格、保險、同意書、X 光片" },
          { en: "Gaps in today's schedule, and who could fill them", zh: "今天班表的空檔，以及可以補上的病人" },
          { en: "One staff roster for both clinics", zh: "兩間診所共用一張員工班表" },
          { en: "Different logins for front desk, managers and dentists", zh: "櫃台、經理和醫師各有自己的登入畫面" },
        ],
        shot: { src: `${IMG}/dental-front-desk-callback-list.webp`, srcZh: `${IMG}/dental-front-desk-callback-list-chinese.webp`, ...wide, alt: { en: "Front-desk screen listing new patient enquiries, with the longest wait at the top", zh: "櫃台畫面：新病人詢問名單，等最久的排在最上面" } },
        caption: { en: "Demo screen. All names and numbers are invented.", zh: "示範畫面，姓名和電話都是假的。" },
      },
    },
    now: {
      heading: { en: "Live on the websites today", zh: "網站上已經有的" },
      items: [
        { value: { en: "2", zh: "2" }, label: { en: "websites, each with its own look and its own online booking", zh: "個網站，各有自己的設計和線上預約" } },
        { value: { en: "3", zh: "3" }, label: { en: "languages: English and Chinese at both clinics, plus Japanese at Little Mountain", zh: "種語言：兩間都有英文和中文，Little Mountain 多了日文" } },
        { value: { en: "4", zh: "4" }, label: { en: "implant pages, one in English and one in Chinese for each clinic", zh: "個植牙專頁，每間診所中英文各一頁" } },
        { value: { en: "6", zh: "6" }, label: { en: "patient articles on coverage, cost and dental anxiety", zh: "篇英文衛教文章，談保險、費用和看牙焦慮" } },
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
  "tsai-orthodontics": {
    metaTitle: { en: "Orthodontist Website & SEO Case Study, Vancouver | Bluluma", zh: "矯正診所網站與 SEO 案例：Tsai Orthodontics｜Bluluma" },
    metaDescription: {
      en: "How we built a bilingual website and SEO program for Tsai Orthodontics in Vancouver, and what changed in Google search from October to December 2026.",
      zh: "溫哥華 Tsai Orthodontics 的中英雙語網站與 SEO 案例：2026 年 10 月到 12 月，Google 搜尋帶來的點擊有什麼變化。",
    },
    title: { en: "An orthodontist patients can find in two languages", zh: "中文英文，病人都找得到" },
    lead: {
      en: "Tsai Orthodontics is a specialist practice on Main Street in Vancouver, led by Dr. Andrew Tsai. We built the website and run its search program in English and Chinese.",
      zh: "Tsai Orthodontics 是溫哥華 Main Street 的齒顎矯正專科診所，由蔡忠霖醫師主持。網站由我們設計製作，中英文的搜尋優化（SEO）也由我們負責。",
    },
    facts: [
      { label: { en: "Client", zh: "客戶" }, value: { en: "Dr. Andrew Tsai", zh: "蔡忠霖醫師" } },
      { label: { en: "Clinic", zh: "診所" }, value: { en: "Main Street, Vancouver, BC", zh: "溫哥華 Main Street" } },
      { label: { en: "Our work", zh: "我們負責" }, value: { en: "Website, forms, hosting, SEO and AI search", zh: "網站、表單、主機、SEO 與 AI 搜尋" } },
      { label: { en: "Languages", zh: "語言" }, value: { en: "English and Traditional Chinese", zh: "英文、繁體中文" } },
    ],
    hero: [
      { name: { en: "English site", zh: "英文網站" }, url: "https://tsaiorthodontics.ca", desktop: { src: `${IMG}/tsai-orthodontics-vancouver-website-home.webp`, ...live, alt: { en: "Tsai Orthodontics English home page with Dr. Andrew Tsai at the reception desk", zh: "Tsai Orthodontics 英文首頁，蔡忠霖醫師站在診所櫃台" } } },
      { name: { en: "Chinese site", zh: "中文網站" }, url: "https://tsaiorthodontics.ca/zh-tw/", desktop: { src: `${IMG}/tsai-orthodontics-vancouver-website-home-chinese.webp`, ...live, alt: { en: "Tsai Orthodontics Chinese home page", zh: "Tsai Orthodontics 中文首頁" } } },
    ],
    problem: {
      heading: { en: "The problem", zh: "原本的問題" },
      body: [
        {
          en: "Dr. Tsai sees patients in English and Mandarin. But the Chinese version of his website shared one address with the English one, so Google had no Chinese page to show.",
          zh: "蔡醫師用英文和中文看診。但網站的中文版跟英文版共用同一個網址，Google 沒有中文頁可以顯示，用中文搜尋的人就找不到。",
        },
        {
          en: "He also does work many dentists do not, such as widening a narrow upper jaw without surgery. Patients who need that search for it by name. The site had to answer them, not just say \"braces and Invisalign\".",
          zh: "他也做很多牙醫不做的療程，例如不開刀擴張狹窄的上顎。需要的病人會直接搜尋療程名稱，網站不能只寫「牙套和隱形牙套」。",
        },
      ],
    },
    work: [
      {
        heading: { en: "Every page has its own Chinese address", zh: "每頁都有中文網址" },
        body: {
          en: "We gave all 18 pages a full Chinese version with its own web address, title and description. Google can now list the Chinese page for a Chinese search and the English page for an English one.",
          zh: "18 個頁面都有完整的中文版，各有自己的網址、標題和說明。現在用中文搜尋，Google 可以顯示中文頁；用英文搜尋，就顯示英文頁。",
        },
        desktop: { src: `${IMG}/tsai-orthodontics-marpe-page.webp`, srcZh: `${IMG}/tsai-orthodontics-marpe-page-chinese.webp`, ...live, alt: { en: "MARPE treatment page on the Tsai Orthodontics website", zh: "Tsai Orthodontics 網站的 MARPE 療程中文頁" } },
      },
      {
        heading: { en: "Specialist treatments, explained plainly", zh: "專科療程，白話說明" },
        body: {
          en: "Eight services have a page each. The one for MARPE, the jaw-widening treatment, opens with a direct answer: what it is, who it suits, and who does it. Then it covers the question everyone asks first. Does it hurt?",
          zh: "八項服務各有一頁。以擴張上顎的 MARPE 為例，開頭就直接回答：這是什麼、適合誰、由誰來做。接著回答大家最先問的那一題：會不會痛？",
        },
        points: [
          { en: "No prices online. The FAQ explains why, and the first consultation is free", zh: "網站不放價錢，常見問題裡說明原因，第一次諮詢免費" },
          { en: "The clinic edited the wording with us over several rounds", zh: "文案跟診所一起來回改過好幾輪" },
        ],
      },
      {
        heading: { en: "A form that asks how they found you", zh: "知道病人從哪裡來" },
        body: {
          en: "Consultations, new patients and dentist referrals each have their own form, sent straight to the clinic's inbox. The consultation form also asks how people heard about the clinic. ChatGPT and Claude are on the list, next to Google and friends.",
          zh: "預約諮詢、初診資料、牙醫轉診各有一份表單，直接寄到診所信箱。諮詢表單還會問「您是如何得知我們的」，選項除了 Google 和親友，也有 ChatGPT 和 Claude。",
        },
        desktop: { src: `${IMG}/tsai-orthodontics-consultation-form.webp`, srcZh: `${IMG}/tsai-orthodontics-consultation-form-chinese.webp`, ...live, alt: { en: "Consultation request form on the Tsai Orthodontics website", zh: "Tsai Orthodontics 網站的中文預約諮詢表單" } },
      },
    ],
    results: {
      heading: { en: "53% more clicks from Google", zh: "Google 帶來的點擊多了 53%" },
      body: {
        en: "The search program started in mid-November 2026. It is still early, and rankings for broad searches like \"orthodontist Vancouver\" still move up and down. The direction is clear: more people see the clinic in Google, and more of them click.",
        zh: "SEO 從 2026 年 11 月中開始，現在還在早期，「orthodontist Vancouver」這類大關鍵字的排名仍會上下跳。但方向很清楚：在 Google 看到診所的人變多，點進來的人也變多。",
      },
      label: { en: "Clicks from Google search", zh: "Google 搜尋點擊次數" },
      bars: [
        { label: { en: "October", zh: "10 月" }, value: 96 },
        { label: { en: "November", zh: "11 月" }, value: 124 },
        { label: { en: "December", zh: "12 月" }, value: 147 },
      ],
      note: { en: "Source: Google Search Console. December covers December 3 to 30, 2026.", zh: "資料來源：Google Search Console。12 月的數字是 2026 年 12 月 3 日到 30 日。" },
      extra: [
        { value: { en: "1,220 → 3,130", zh: "1,220 → 3,130" }, label: { en: "times the clinic appeared in Google results, October to December", zh: "診所出現在 Google 搜尋結果的次數，10 月到 12 月" } },
        { value: { en: "5 of 8", zh: "8 次有 5 次" }, label: { en: "AI answers named the clinic when we put four patient questions to ChatGPT and to Google AI on December 10", zh: "12 月 10 日，我們用四個病人會問的問題，分別問 ChatGPT 和 Google AI，答案裡提到診所的次數" } },
      ],
    },
    now: {
      heading: { en: "Live on the website today", zh: "網站上已經有的" },
      items: [
        { value: { en: "36", zh: "36" }, label: { en: "pages, 18 in English and 18 in Chinese", zh: "個頁面，英文和中文各 18 頁" } },
        { value: { en: "8", zh: "8" }, label: { en: "services, each with its own page and common questions", zh: "項服務，各有專頁和常見問題" } },
        { value: { en: "3", zh: "3" }, label: { en: "forms: consultation, new patient and dentist referral", zh: "份表單：預約諮詢、初診資料、牙醫轉診" } },
        { value: { en: "2", zh: "2" }, label: { en: "languages, each easy to find in search", zh: "種語言，搜尋時各自找得到" } },
      ],
    },
    faq: [
      {
        q: { en: "How long does SEO take for a dental or orthodontic clinic?", zh: "牙醫或矯正診所做 SEO，多久會看到效果？" },
        a: {
          en: "Here, clicks from Google rose in the first two months. Broad searches with many competitors take longer, so we report every month and adjust as we go.",
          zh: "這個案例在頭兩個月，Google 點擊就有增加。競爭多的大關鍵字需要更久，所以我們每個月出報告，再調整做法。",
        },
      },
      {
        q: { en: "Can ChatGPT recommend a clinic?", zh: "ChatGPT 會推薦診所嗎？" },
        a: {
          en: "It can name clinics it finds on the web. Clear pages that say who you are, where you are and what you treat make that more likely. Nobody can guarantee it.",
          zh: "會，它會提到在網路上找得到的診所。網頁把你是誰、在哪裡、治療什麼寫清楚，機會就比較大，但沒有人能保證。",
        },
      },
      {
        q: { en: "Is translating the website enough for Chinese SEO?", zh: "把網站翻成中文，就算做了中文 SEO 嗎？" },
        a: {
          en: "Not if both languages share one address. Each Chinese page needs its own address, title and description before Google can list it.",
          zh: "如果中英文共用同一個網址，就還不夠。每個中文頁都要有自己的網址、標題和說明，Google 才能收錄。",
        },
      },
    ],
    links: [
      { to: "/healthcare", label: { en: "Websites for clinics", zh: "診所網站方案" } },
      { to: "/services/seo-aeo", label: { en: "SEO and AI search", zh: "SEO 與 AI 搜尋" } },
    ],
  },
  "eric-kim-realty": {
    metaTitle: { en: "Realtor Website Case Study with Live MLS Listings | Bluluma", zh: "房仲網站案例：MLS 房源自動更新｜Bluluma" },
    metaDescription: {
      en: "How we built Vancouver realtor Eric Kim a website in English and Korean that adds his MLS listings on its own, with no manual updates.",
      zh: "溫哥華房仲 Eric Kim 的英文、韓文雙語網站案例：自己的 MLS 房源自動出現在網站上，不用手動更新。",
    },
    title: { en: "His listings post themselves", zh: "房源自己上架，他專心服務客人" },
    lead: {
      en: "Eric Kim is a REALTOR® with 1NE Collective Realty, working across Greater Vancouver in English and Korean. We built his website and the system that keeps his listings current.",
      zh: "Eric Kim 是 1NE Collective Realty 的房仲，用英文和韓文服務大溫哥華的客人。網站，以及讓房源自動更新的系統，都由我們製作。",
    },
    facts: [
      { label: { en: "Client", zh: "客戶" }, value: { en: "Eric Kim, REALTOR®", zh: "Eric Kim，REALTOR®" } },
      { label: { en: "Area", zh: "服務地區" }, value: { en: "Greater Vancouver, BC", zh: "大溫哥華地區" } },
      { label: { en: "Our work", zh: "我們負責" }, value: { en: "Website, listings system, hosting", zh: "網站、房源系統、主機" } },
      { label: { en: "Online since", zh: "上線時間" }, value: { en: "May 2026", zh: "2026 年 5 月" } },
    ],
    hero: [
      { name: { en: "In English", zh: "英文版" }, url: "https://erickimrealty.com", desktop: { src: `${IMG}/eric-kim-realty-vancouver-realtor-website.webp`, w: 1367, h: 806, alt: { en: "Eric Kim Realty home page in English, a modern house above the water at golden hour", zh: "Eric Kim Realty 網站英文首頁，黃昏時的海景住宅" } } },
      { name: { en: "In Korean", zh: "韓文版" }, url: "https://erickimrealty.com", desktop: { src: `${IMG}/eric-kim-realty-website-korean.webp`, w: 1367, h: 806, alt: { en: "Eric Kim Realty home page in Korean, new condo towers in Metro Vancouver", zh: "Eric Kim Realty 網站韓文首頁，大溫哥華的新建大樓" } } },
    ],
    problem: {
      heading: { en: "The problem", zh: "原本的問題" },
      body: [
        {
          en: "A realtor already enters every listing in the MLS®. Typing it all again for a website, with the photos, the price and the size, is work nobody keeps up with. So the website goes stale.",
          zh: "房仲本來就要把每間房子輸入 MLS®。照片、價錢、面積再打一次到自己的網站，沒有人能一直做下去，網站很快就過時了。",
        },
        {
          en: "Eric also works in Korean. Korean-speaking families needed to read about buying and selling in the language they think in.",
          zh: "Eric 也用韓文服務客人。買賣房子是大事，講韓文的家庭需要用自己熟悉的語言讀。",
        },
      ],
    },
    work: [
      {
        heading: { en: "From the MLS® to his website", zh: "房源自動帶入" },
        body: {
          en: "We connected the site to CREA's official listing feed, the same source that supplies REALTOR.ca. Eric enters a listing once, as he always has. His website picks it up from there.",
          zh: "網站接上 CREA（加拿大地產協會）的官方房源資料，也就是 REALTOR.ca 背後的同一個單位。Eric 照平常的做法輸入一次，網站就會自己抓過去。",
        },
        points: [
          { en: "Photos, price, size and MLS® number come in together", zh: "照片、價錢、面積和 MLS® 編號一起帶進來" },
          { en: "Listings he shares with another agent are included", zh: "和其他房仲一起代理的房源也會出現" },
          { en: "Homes and commercial listings go to their own sections", zh: "住宅和商業房源會分到各自的區塊" },
        ],
      },
      {
        heading: { en: "The whole site in Korean", zh: "整個網站都有韓文" },
        body: {
          en: "One tap switches every page between English and Korean, including the menus, the services, client reviews and the listing details. The choice stays as visitors move around the site.",
          zh: "按一下，每一頁都能在英文和韓文之間切換，包括選單、服務說明、客人評論和房源欄位。換頁之後，語言也不會跑掉。",
        },
        desktop: { src: `${IMG}/eric-kim-realty-about-page-korean.webp`, ...live, alt: { en: "About page of Eric Kim Realty in Korean", zh: "Eric Kim Realty 韓文版的自我介紹頁" } },
      },
      {
        heading: { en: "Easy ways to reach him", zh: "想找他，很簡單" },
        body: {
          en: "The phone number sits at the top of every page. The contact page asks what the visitor needs, from a first home to a presale, and whether they would rather get a call, an email or a text.",
          zh: "每一頁最上面都有電話。聯絡頁會問客人需要什麼，從第一間房到預售屋都有，也會問想用電話、email 還是簡訊聯絡。",
        },
        desktop: { src: `${IMG}/eric-kim-realty-contact-form-korean.webp`, ...live, alt: { en: "Contact page of Eric Kim Realty in Korean", zh: "Eric Kim Realty 韓文版的聯絡頁" } },
      },
    ],
    now: {
      heading: { en: "Live on the website today", zh: "網站上已經有的" },
      items: [
        { value: { en: "5", zh: "5" }, label: { en: "MLS® listings that came in from the feed, as of January 1, 2027", zh: "間自動帶入的 MLS® 房源（2027 年 1 月 1 日）" } },
        { value: { en: "0", zh: "0" }, label: { en: "MLS® listings to type in a second time", zh: "間需要重複輸入的 MLS® 房源" } },
        { value: { en: "2", zh: "2" }, label: { en: "languages on every page, English and Korean", zh: "種語言，每一頁都有英文和韓文" } },
        { value: { en: "3", zh: "3" }, label: { en: "ways to be contacted: phone, email or text", zh: "種聯絡方式：電話、email、簡訊" } },
      ],
    },
    quote: {
      text: {
        en: "He delivers not just a website, but a complete business solution designed to enhance your brand, generate leads, and support long-term growth.",
        zh: "他交付的不只是一個網站，而是一套完整的商業解決方案，能提升你的品牌、帶來潛在客戶，並支撐長期成長。",
      },
      name: "Eric Kim",
      role: { en: "REALTOR®, 1NE Collective Realty", zh: "1NE Collective Realty 房仲" },
    },
    faq: [
      {
        q: { en: "Can my own website show my MLS listings automatically?", zh: "我的網站可以自動顯示我的 MLS 房源嗎？" },
        a: {
          en: "Yes. In Canada we use CREA's official data feed. You approve the connection through your CREA account, and your active listings appear on your site.",
          zh: "可以。在加拿大，我們使用 CREA 的官方資料。你在 CREA 帳號裡同意連接之後，你正在賣的房源就會出現在網站上。",
        },
      },
      {
        q: { en: "What about presales and listings that are not on the MLS?", zh: "預售屋或沒有上 MLS 的房源怎麼辦？" },
        a: {
          en: "Those are added by hand. The system keeps them beside the automatic ones, so visitors see one list.",
          zh: "這類房源用手動加入。系統會把它們和自動帶入的放在一起，客人看到的是同一份清單。",
        },
      },
      {
        q: { en: "Can a realtor website be in more than one language?", zh: "房仲網站可以有兩種以上的語言嗎？" },
        a: {
          en: "Yes. Eric's is in English and Korean. Address, price and the realtor's own description stay as entered in the MLS.",
          zh: "可以，Eric 的網站就有英文和韓文。地址、價錢和房源描述，會保留 MLS 裡輸入的內容。",
        },
      },
    ],
    links: [
      { to: "/real-estate", label: { en: "Websites for realtors", zh: "房仲網站方案" } },
      { to: "/services/ai-automation", label: { en: "Automation for small business", zh: "小商家自動化" } },
    ],
  },
  "secret-builders-society": {
    metaTitle: { en: "Shopify Automation Case Study: Gundam & Toy Shop | Bluluma", zh: "Shopify 自動化案例：鋼彈玩具店網站｜Bluluma" },
    metaDescription: {
      en: "Brand, online store and NightClerk automation for a Vancouver Gundam and toy shop. 3,100+ products listed, priced and kept in stock without manual updates.",
      zh: "溫哥華鋼彈玩具店的品牌、網路商店和 NightClerk 自動化案例：3,100 多件商品，上架、定價、庫存全部自動更新。",
    },
    title: { en: "3,000 products, all on autopilot", zh: "三千件商品，全自動上架" },
    lead: {
      en: "Secret Builders Society sells Gundam kits, figures and collectibles from a few shelves on Commercial Drive in Vancouver. We designed the brand and the online store. NightClerk, our automation system, runs the catalogue behind it.",
      zh: "Secret Builders Society 在溫哥華 Commercial Drive 的幾排架子上，賣鋼彈模型、公仔和收藏品。品牌和網路商店由我們設計，背後的三千件商品，由我們的自動化系統 NightClerk 打理。",
    },
    facts: [
      { label: { en: "Client", zh: "客戶" }, value: { en: "Secret Builders Society (SBS)", zh: "Secret Builders Society（SBS）" } },
      { label: { en: "Shop", zh: "店面" }, value: { en: "Commercial Drive, Vancouver, BC", zh: "溫哥華 Commercial Drive" } },
      { label: { en: "Our work", zh: "我們負責" }, value: { en: "Brand identity, Shopify store design, NightClerk automation", zh: "品牌識別、Shopify 商店設計、NightClerk 自動化" } },
      { label: { en: "Online since", zh: "上線時間" }, value: { en: "November 2026", zh: "2026 年 11 月" } },
    ],
    hero: [
      { name: { en: "For builders", zh: "給模型玩家" }, url: "https://secretbuilderssociety.ca", desktop: { src: `${IMG}/secret-builders-society-gundam-online-store-vancouver.webp`, w: 1373, h: 742, alt: { en: "Secret Builders Society online store home page with three Gundam model kits", zh: "Secret Builders Society 網路商店首頁，三台鋼彈模型" } } },
      { name: { en: "The real shop", zh: "真實店面" }, url: "https://secretbuilderssociety.ca", desktop: { src: `${IMG}/secret-builders-society-toy-shop-website.webp`, w: 1373, h: 742, alt: { en: "Secret Builders Society home page with a photo of the shelves in the Vancouver shop", zh: "Secret Builders Society 首頁，溫哥華店內的真實陳列架" } } },
    ],
    problem: {
      heading: { en: "The problem", zh: "原本的問題" },
      body: [
        {
          en: "The shop is a few shelves. The supplier's catalogue has thousands of products, and it changes every day. Kits sell out, new ones arrive, and pre-orders open and close.",
          zh: "店面只有幾排架子，供應商的目錄卻有好幾千件商品，而且每天在變：有的賣完、有的剛到、預購有的開始、有的截止。",
        },
        {
          en: "Keeping up by hand would be a full-time job, and a small shop doesn't have a person to spare for it. Collectors also notice details, so a generic store template was never going to win them over.",
          zh: "用手動更新，等於要多請一個人全職做，小店負擔不起。收藏玩家又特別在意細節，套版的網站打動不了他們。",
        },
      ],
    },
    work: [
      {
        heading: { en: "A brand collectors want on the shelf", zh: "玩家會喜歡的品牌" },
        body: {
          en: "The logo is a cube, like a part waiting to be built. Look at its three faces and you find the letters S, B and S. The same cube turns up across the store, down to the buttons that move the home page slides.",
          zh: "Logo 是一個立方體，像一個等著被組裝的零件。仔細看三個面，就會找到 S、B、S 三個字母。整個網站都有它，連切換首頁輪播的按鈕，也是一顆顆小方塊。",
        },
        desktop: { src: `${IMG}/secret-builders-society-brand-mockups.webp`, w: 1056, h: 700, alt: { en: "Design mockups of the Secret Builders Society logo on business cards, a phone, a bag, a sticker and a box", zh: "Secret Builders Society Logo 的設計示意圖：名片、手機、紙袋、貼紙和包裝盒" } },
      },
      {
        heading: { en: "Sorted the way collectors shop", zh: "照玩家的習慣分類" },
        body: {
          en: "A Gundam builder doesn't search for \"toys\". They look for a grade, a scale or a series. So the store is organised that way, and every filter shows how many products are waiting behind it.",
          zh: "買鋼彈的人不會搜尋「玩具」，他們找的是等級、比例和作品。所以整間店照這個邏輯分類，每個篩選旁邊都會顯示有幾件商品。",
        },
        points: [
          { en: "Gundam by grade: EG, HG, RG, MG, PG and SD", zh: "鋼彈依等級分：EG、HG、RG、MG、PG、SD" },
          { en: "Everything else by type, scale, maker, series and price", zh: "其他商品依類型、比例、廠牌、作品和價錢分" },
          { en: "Three guides for first-time builders, from grades to tools", zh: "三篇新手指南，從等級到工具都有" },
        ],
        desktop: { src: `${IMG}/secret-builders-society-gundam-grade-filters.webp`, w: 1373, h: 801, alt: { en: "Gundam model kits filtered by Master Grade, with counts beside each filter", zh: "鋼彈模型以 Master Grade 篩選，每個選項旁邊顯示數量" } },
      },
      {
        heading: { en: "Pre-orders without the guesswork", zh: "預購，清清楚楚" },
        body: {
          en: "Collectors often pay months before a figure is released. Each pre-order shows when it is expected to ship, and the store explains that the maker can change the date. When ordering closes, the product comes down.",
          zh: "收藏玩家常常提早好幾個月付款。每件預購商品都會寫預計什麼時候出貨，也會說明日期可能由廠商調整。預購截止後，商品就會下架。",
        },
        desktop: { src: `${IMG}/secret-builders-society-preorder-page.webp`, w: 1373, h: 801, alt: { en: "Pre-order page of the Secret Builders Society online store", zh: "Secret Builders Society 網路商店的預購頁" } },
      },
    ],
    engine: {
      heading: { en: "NightClerk runs the store behind the store", zh: "NightClerk 在背後顧店" },
      body: {
        en: "Several times a day, NightClerk compares the store with the supplier and fixes whatever no longer matches. The owner sets the rules once. Nobody has to sit down and update products.",
        zh: "NightClerk 每天好幾次，把商店和供應商的資料對一遍，不一樣的地方自己改好。店主只要定一次規則，就不用再坐下來更新商品。",
      },
      link: { href: "https://nightclerk.ca/", hrefZh: "https://nightclerk.ca/zh", label: { en: "See what NightClerk does", zh: "看看 NightClerk 能做什麼" } },
      steps: [
        { title: { en: "Adds what's new", zh: "新商品自己上架" }, body: { en: "New products go into the store with photos, details and the right category.", zh: "照片、資料和分類都一起放好。" } },
        { title: { en: "Sets the price", zh: "價錢自己算好" }, body: { en: "Prices follow the owner's own rules. A price the owner sets by hand stays as it is.", zh: "照店主定的規則計算。店主自己改過的價錢，系統不會動。" } },
        { title: { en: "Watches the stock", zh: "庫存自己更新" }, body: { en: "When the supplier sells out, customers can no longer order it.", zh: "供應商賣完了，客人就不會再買到。" } },
        { title: { en: "Changes the front window", zh: "首頁自己換檔期" }, body: { en: "The home page picks new pre-orders and seasonal products by itself.", zh: "首頁輪播會自己挑新的預購和節日商品。" } },
        { title: { en: "Calls us when something looks wrong", zh: "不對勁就通知我們" }, body: { en: "If the supplier's data looks incomplete, it sends us an alert so we can check.", zh: "供應商的資料看起來不完整時，系統會發警示，由我們來檢查。" } },
      ],
      statsLabel: { en: "NightClerk's December 2026", zh: "NightClerk 的 2026 年 12 月" },
      stats: [
        { value: "120", label: { en: "times it checked the whole store", zh: "次全店檢查" } },
        { value: "1,029", label: { en: "new products created", zh: "件新商品自動建立" } },
        { value: "915", label: { en: "stock levels corrected", zh: "次庫存更新" } },
        { value: "6,689", label: { en: "products compared in its last check of the year", zh: "件商品，是年底最後一次檢查比對的數量" } },
      ],
      note: { en: "Source: NightClerk's own run log for the store, December 1 to 31, 2026.", zh: "資料來源：NightClerk 在這間店的執行紀錄，2026 年 12 月 1 日到 31 日。" },
    },
    now: {
      heading: { en: "Live in the store today", zh: "商店裡現在有的" },
      items: [
        { value: { en: "3,162", zh: "3,162" }, label: { en: "products listed on January 1, 2027", zh: "件商品（2027 年 1 月 1 日）" } },
        { value: { en: "465", zh: "465" }, label: { en: "of them open for pre-order", zh: "件正在開放預購" } },
        { value: { en: "3", zh: "3" }, label: { en: "guides for first-time builders", zh: "篇新手指南" } },
        { value: { en: "12", zh: "12" }, label: { en: "featured brands to browse", zh: "個主打品牌" } },
      ],
    },
    faq: [
      {
        q: { en: "Can a Shopify store update its products automatically?", zh: "Shopify 商店可以自動更新商品嗎？" },
        a: {
          en: "Yes. NightClerk connects to your supplier's catalogue, then adds new products, applies your pricing and keeps stock levels current.",
          zh: "可以。NightClerk 會連接你的供應商目錄，自動加入新商品、套用你的定價，並讓庫存保持最新。",
        },
      },
      {
        q: { en: "Do I lose control of my prices?", zh: "這樣我還能自己決定價錢嗎？" },
        a: {
          en: "No. You decide the pricing rules. Any product you price yourself is left alone.",
          zh: "可以。定價規則由你決定，你自己改過價錢的商品，系統不會動它。",
        },
      },
      {
        q: { en: "What if the supplier's system goes down?", zh: "供應商的系統出問題怎麼辦？" },
        a: {
          en: "NightClerk sends us an alert when a check fails or the data looks incomplete, and we look into it.",
          zh: "檢查失敗或資料不完整時，NightClerk 會通知我們，由我們處理。",
        },
      },
    ],
    links: [
      { to: "/services/ecommerce-websites", label: { en: "Online store design", zh: "網路商店設計" } },
      { to: "/branding/secret-builders-society", label: { en: "See the SBS brand", zh: "看 SBS 的品牌設計" } },
    ],
  },
  "unity-tattoo": {
    metaTitle: { en: "Tattoo Shop Website Case Study: Unity Tattoo | Bluluma", zh: "刺青店網站案例：Unity Tattoo｜Bluluma" },
    metaDescription: {
      en: "Website, booking form, digital consent form and SEO for Unity Tattoo, a nine-artist shop on Commercial Drive in Vancouver.",
      zh: "溫哥華 Commercial Drive 刺青店 Unity Tattoo 的案例：九位刺青師各有自己的頁面，線上預約、電子同意書和 SEO 一次做好。",
    },
    title: { en: "Nine artists, one place to book", zh: "九位刺青師，一個地方預約" },
    lead: {
      en: "Unity Tattoo has been on Commercial Drive in Vancouver since 2011. We designed the website so each of its nine artists gets seen, and so a customer can go from an idea to a booking request on a phone.",
      zh: "Unity Tattoo 從 2011 年起就在溫哥華的 Commercial Drive。我們設計的網站，讓九位刺青師都被看見，客人有了想法，用手機就能送出預約。",
    },
    facts: [
      { label: { en: "Client", zh: "客戶" }, value: { en: "Unity Tattoo", zh: "Unity Tattoo" } },
      { label: { en: "Shop", zh: "店面" }, value: { en: "Commercial Drive, Vancouver, BC", zh: "溫哥華 Commercial Drive" } },
      { label: { en: "Our work", zh: "我們負責" }, value: { en: "Website, booking form, digital consent form, SEO", zh: "網站、預約表單、電子同意書、SEO" } },
      { label: { en: "New home page", zh: "首頁改版" }, value: { en: "December 2026", zh: "2026 年 12 月" } },
    ],
    hero: [
      { name: { en: "The shop", zh: "店面" }, url: "https://unity-tattoo.com", desktop: { src: `${IMG}/unity-tattoo-shop-website-vancouver.webp`, w: 1381, h: 863, alt: { en: "Unity Tattoo home page with a photo of the hand-painted shop window", zh: "Unity Tattoo 首頁，店面手繪櫥窗的照片" } } },
      { name: { en: "The artists", zh: "刺青師" }, url: "https://unity-tattoo.com", desktop: { src: `${IMG}/unity-tattoo-artist-slide-soodie-yang.webp`, w: 1381, h: 863, alt: { en: "Home page slide for artist Soodie Yang with a dragonfly back tattoo", zh: "刺青師 Soodie Yang 的首頁輪播，背部蜻蜓刺青" } } },
    ],
    problem: {
      heading: { en: "The challenge", zh: "要解決的事" },
      body: [
        {
          en: "People choose a tattoo artist by their work. Unity has nine artists, and their styles run from realism to neo-traditional to fine line. One photo of the shop can't show that.",
          zh: "客人選刺青師，看的是作品。Unity 有九位刺青師，風格從寫實、新傳統到細線都有，光放一張店面照片，看不出來。",
        },
        {
          en: "Then there is the back and forth. Before anyone can say yes, the artist needs to know the size, the placement, the style and what the customer has in mind.",
          zh: "接著是來回問問題。刺青師要先知道尺寸、位置、風格，還有客人腦中的畫面，才有辦法答應。",
        },
      ],
    },
    work: [
      {
        heading: { en: "Every artist gets the front page", zh: "每位刺青師都上首頁" },
        body: {
          en: "The home page moves through the shop and all nine artists. Each slide puts a large photo of their work beside their name and style, with a button to book that person.",
          zh: "首頁輪播從店面開始，九位刺青師一個一個出場。每一頁都是一張大大的作品，旁邊是名字和風格，按一下就能找這位刺青師預約。",
        },
        desktop: { src: `${IMG}/unity-tattoo-artist-slide-heather-drew.webp`, w: 1381, h: 863, alt: { en: "Home page slide for artist Heather Drew with a realistic dog portrait tattoo", zh: "刺青師 Heather Drew 的首頁輪播，寫實小狗刺青" } },
      },
      {
        heading: { en: "Find the style, then the person", zh: "先找風格，再找人" },
        body: {
          en: "Scroll down and the artists are listed by name, style and a signature piece. Each one has a full page with a portfolio, a short story about how they work and a link to their Instagram.",
          zh: "往下滑，可以看到每位刺青師的名字、風格和代表作。點進去是個人頁面，有作品集、創作方式的介紹和 Instagram。",
        },
        desktop: { src: `${IMG}/unity-tattoo-artist-list.webp`, w: 1381, h: 863, alt: { en: "Artist list on the Unity Tattoo website showing Jesse Kvarnstrom and Soodie Yang", zh: "Unity Tattoo 網站的刺青師列表，Jesse Kvarnstrom 和 Soodie Yang" } },
      },
      {
        heading: { en: "The paperwork happens on the phone", zh: "手機上就填好" },
        body: {
          en: "The booking form asks what an artist needs to know before replying. The consent form moved online too, so customers can read it and sign before they arrive.",
          zh: "預約表單會先問好刺青師需要知道的事。同意書也搬到線上，客人到店之前就能看完、簽好。",
        },
        points: [
          { en: "Booking in three steps, with up to three reference photos", zh: "預約三個步驟，可以附上最多三張參考照片" },
          { en: "Choose one artist or several, plus preferred days and times", zh: "可以選一位或好幾位刺青師，以及方便的日子和時段" },
          { en: "Consent form in four steps, signed with a finger", zh: "同意書四個步驟，用手指就能簽名" },
        ],
        phones: [
          { src: `${IMG}/unity-tattoo-booking-form-mobile.webp`, w: 494, h: 992, alt: { en: "First step of the Unity Tattoo booking form on a phone", zh: "手機上的 Unity Tattoo 預約表單第一步" } },
          { src: `${IMG}/unity-tattoo-consent-form-mobile.webp`, w: 494, h: 992, alt: { en: "First step of the Unity Tattoo consent form on a phone", zh: "手機上的 Unity Tattoo 刺青同意書第一步" } },
        ],
      },
      {
        heading: { en: "Built to be found by style", zh: "搜尋風格，也找得到" },
        body: {
          en: "People search for a kind of tattoo as well as a shop name, so the site is set up for both.",
          zh: "客人會搜尋店名，也會搜尋想要的刺青風格，所以兩種我們都準備好了。",
        },
        points: [
          { en: "Each artist's page has its own title, style and description for Google", zh: "每位刺青師的頁面，都有給 Google 看的專屬標題、風格和介紹" },
          { en: "A separate page for fine line tattoos in Vancouver", zh: "另外做了一頁溫哥華細線刺青" },
          { en: "Links from the old website lead to the matching new page", zh: "舊網站的連結，會自動帶到對應的新頁面" },
        ],
      },
    ],
    product: {
      icon: `${IMG}/inktuo-app-icon.webp`,
      name: { en: "InkTuo", zh: "墨拓 InkTuo" },
      tag: { en: "An app by Bluluma", zh: "Bluluma 自己做的 App" },
      heading: { en: "We also made an app for tattoo artists", zh: "我們也為刺青師做了一個 App" },
      body: {
        en: "It's called 拓 (Tuo), the Chinese word for taking a rubbing. Upload a drawing or photo, enter the size the client wants, and it becomes a stencil ready to print.",
        zh: "它叫「拓」，就是拓印的拓。上傳圖稿或照片，輸入客人要的尺寸，就變成可以列印的轉印稿。",
      },
      points: [
        { en: "Starts with the size, in centimetres or inches", zh: "先問尺寸，公分、英吋都可以" },
        { en: "Splits large pieces across pages, with a ruler on each page to check the print", zh: "大圖自動分頁，每頁附校正尺，印出來可以量" },
        { en: "Chinese calligraphy fonts for names and words", zh: "內建中文書法字型，刺名字、刺字都方便" },
        { en: "Client images stay on the artist's own device", zh: "客人的圖留在刺青師自己的裝置上，不會上傳" },
      ],
      link: { href: "https://inktuo.bluluma.com", label: { en: "Try it free during the beta", zh: "測試期間免費試用" } },
      shot: { src: `${IMG}/inktuo-tattoo-stencil-app-en.webp`, srcZh: `${IMG}/inktuo-tattoo-stencil-app-zh.webp`, w: 1600, h: 1000, alt: { en: "InkTuo app turning a moth drawing into a 12 cm wide tattoo stencil", zh: "「拓」把飛蛾圖稿轉成 12 公分寬的刺青轉印稿" } },
    },
    now: {
      heading: { en: "Live on the site today", zh: "網站上現在有的" },
      items: [
        { value: { en: "9", zh: "9" }, label: { en: "artists, each with their own page", zh: "位刺青師，各有自己的頁面" } },
        { value: { en: "107", zh: "107" }, label: { en: "tattoo photos across their portfolios", zh: "張作品照，放在他們的作品集裡" } },
        { value: { en: "3", zh: "3" }, label: { en: "steps to send a booking request", zh: "個步驟送出預約" } },
        { value: { en: "4", zh: "4" }, label: { en: "steps to complete the consent form", zh: "個步驟填好同意書" } },
      ],
    },
    faq: [
      {
        q: { en: "Does each artist need their own page?", zh: "每位刺青師都需要自己的頁面嗎？" },
        a: {
          en: "It helps. Customers compare work before they choose, and a page for each artist gives Google something to show when people search for a name or a style.",
          zh: "有會比較好。客人會先比較作品再決定，而且有人搜尋刺青師的名字或風格時，Google 也有頁面可以顯示。",
        },
      },
      {
        q: { en: "Can customers send reference photos with a booking?", zh: "預約時可以附參考照片嗎？" },
        a: {
          en: "Yes. On this site they can add up to three, along with size, placement and style.",
          zh: "可以。這個網站最多可以附三張，再加上尺寸、位置和風格。",
        },
      },
      {
        q: { en: "Can this work for other shops with a team?", zh: "其他有團隊的店也適用嗎？" },
        a: {
          en: "Yes. Hair salons, clinics and studios have the same question to answer: who should I book with?",
          zh: "適用。髮廊、診所和工作室的客人都會問同一件事：我該約哪一位？",
        },
      },
    ],
    links: [
      { to: "/services/web-design", label: { en: "Website design", zh: "網站設計" } },
      { to: "/case-studies/secret-builders-society", label: { en: "The toy shop that shares the space", zh: "看同一個店面裡的玩具店" } },
    ],
  },
  "ttop-chicken": {
    metaTitle: { en: "Restaurant Website Case Study: TTOP Chicken | Bluluma", zh: "餐廳網站案例：TTOP Chicken｜Bluluma" },
    metaDescription: {
      en: "A three-language website for TTOP Chicken, a Taiwanese restaurant in Richmond, BC, with a photo menu, school lunches, frozen meals and catering.",
      zh: "列治文台灣餐廳 TTOP Chicken 的網站案例：照片菜單、學校午餐、冷凍料理包和外燴，英文、繁體、簡體三種語言。",
    },
    title: { en: "One kitchen, four kinds of customer", zh: "一個廚房，四種客人" },
    lead: {
      en: "TTOP Chicken cooks Taiwanese bentos and chicken pot in Richmond, BC. It also feeds schools, caters for groups and sells frozen meals. We designed a website where each of those customers finds their own way in.",
      zh: "TTOP Chicken 在列治文做台式便當和花雕雞鍋，也供應學校午餐、接外燴，還賣冷凍料理包。我們設計的網站，讓每一種客人都能很快找到自己要的。",
    },
    facts: [
      { label: { en: "Client", zh: "客戶" }, value: { en: "TTOP Chicken", zh: "TTOP Chicken" } },
      { label: { en: "Restaurant", zh: "餐廳" }, value: { en: "Cambie Road, Richmond, BC", zh: "列治文 Cambie Road" } },
      { label: { en: "Our work", zh: "我們負責" }, value: { en: "Website design, photo menu, inquiry forms", zh: "網站設計、照片菜單、詢問表單" } },
      { label: { en: "Languages", zh: "語言" }, value: { en: "English, Traditional and Simplified Chinese", zh: "英文、繁體中文、簡體中文" } },
    ],
    hero: [
      { name: { en: "Home page", zh: "首頁" }, url: "https://ttopchicken.com", desktop: { src: `${IMG}/ttop-chicken-taiwanese-bento-website-en.webp`, srcZh: `${IMG}/ttop-chicken-taiwanese-bento-website-zh.webp`, w: 1500, h: 937, alt: { en: "TTOP Chicken home page with a crispy chicken leg bento and Taiwanese side dishes", zh: "TTOP Chicken 首頁，酥炸雞腿便當和台式配菜" } } },
      { name: { en: "Menu", zh: "菜單" }, url: "https://ttopchicken.com/menu", desktop: { src: `${IMG}/ttop-chicken-photo-menu-en.webp`, srcZh: `${IMG}/ttop-chicken-photo-menu-zh.webp`, w: 1500, h: 937, alt: { en: "TTOP Chicken menu page with a spread of Taiwanese bentos", zh: "TTOP Chicken 菜單頁，滿桌的台式便當" } } },
    ],
    problem: {
      heading: { en: "The challenge", zh: "要解決的事" },
      body: [
        {
          en: "Someone picking a lunch, a school planning meals for the month and a family filling the freezer all have different questions. On one long page, they would all have to dig.",
          zh: "有人想買今天的午餐，有學校要排整個月的供餐，也有家庭想買料理包放冰箱。大家要問的事都不一樣，全部擠在同一頁，誰都不好找。",
        },
        {
          en: "Language matters too. The same dishes have to make sense to someone trying Taiwanese food for the first time and to someone who grew up with it.",
          zh: "語言也很重要。第一次吃台灣菜的人要看得懂，從小吃到大的人也要覺得對味。",
        },
      ],
    },
    work: [
      {
        heading: { en: "A menu you can see", zh: "看得到菜的菜單" },
        body: {
          en: "All 17 bentos have their own photo, item number and price. Buttons at the top jump straight to bentos, rice bowls, single dishes or frozen packs, and the order button stays in the header.",
          zh: "17 款便當都有自己的照片、編號和價錢。上方的按鈕可以直接跳到便當、蓋飯、單點或冷凍料理包，訂餐按鈕也一直都在最上面。",
        },
        desktop: { src: `${IMG}/ttop-chicken-bento-menu-photos-en.webp`, srcZh: `${IMG}/ttop-chicken-bento-menu-photos-zh.webp`, w: 1500, h: 937, alt: { en: "Bento section of the TTOP Chicken menu with a photo of every dish", zh: "TTOP Chicken 菜單的便當區，每一款都有照片" } },
      },
      {
        heading: { en: "Schools get their own page", zh: "學校有專屬的頁面" },
        body: {
          en: "A school needs more than a menu before it says yes. This page answers the practical questions first: how lunches are labelled, how they reach each class and how allergens are handled.",
          zh: "學校要決定合作，光看菜單不夠。這一頁先回答最實際的問題：餐盒怎麼標示、怎麼送到各班、過敏原怎麼處理。",
        },
        points: [
          { en: "Photos of the lunch boxes", zh: "午餐餐盒的照片" },
          { en: "A list of partner schools and comments from six of them", zh: "合作學校名單，還有其中六所學校的回饋" },
          { en: "A separate page for Montessori and daycare, with sample monthly menus to open", zh: "蒙特梭利和幼兒園另有一頁，可以打開每月菜單範例" },
        ],
        desktop: { src: `${IMG}/ttop-chicken-school-hot-lunch-en.webp`, srcZh: `${IMG}/ttop-chicken-school-hot-lunch-zh.webp`, w: 1500, h: 937, alt: { en: "School hot lunch page on the TTOP Chicken website with photos of lunch boxes", zh: "TTOP Chicken 學校熱午餐頁面，餐盒照片" } },
      },
      {
        heading: { en: "The restaurant, in a freezer", zh: "把餐廳搬進冰箱" },
        body: {
          en: "The frozen meals have a shop page of their own. Each pack is shown next to the finished dish, with its size and a description, and the page explains how to thaw and heat them.",
          zh: "冷凍料理包有自己的選購頁。每一包都和煮好的樣子放在一起，旁邊寫清楚份量和口味，同一頁也教客人怎麼解凍、加熱。",
        },
        desktop: { src: `${IMG}/ttop-chicken-frozen-meals-en.webp`, srcZh: `${IMG}/ttop-chicken-frozen-meals-zh.webp`, w: 1500, h: 937, alt: { en: "Frozen Taiwanese meals on the TTOP Chicken website, shown beside the finished dishes", zh: "TTOP Chicken 網站的冷凍料理包，和煮好的成品放在一起" } },
      },
      {
        heading: { en: "Forms that ask the right things", zh: "表單先問對問題" },
        body: {
          en: "A school and an office party need different answers, so they fill in different forms. The restaurant gets the details it needs to reply by email.",
          zh: "學校供餐和公司聚餐要問的事不一樣，所以表單也分開。餐廳收到信的時候，回覆需要的資料都在裡面了。",
        },
        points: [
          { en: "Schools: program, how often and number of students", zh: "學校：方案、供餐頻率、學生人數" },
          { en: "Catering: date, number of guests, pickup or delivery, dietary needs", zh: "外燴：日期、人數、自取或外送、飲食需求" },
        ],
        phones: [
          { src: `${IMG}/ttop-chicken-school-meal-form-mobile-en.webp`, srcZh: `${IMG}/ttop-chicken-school-meal-form-mobile-zh.webp`, w: 780, h: 1568, alt: { en: "School meal program form on a phone", zh: "手機上的學校供餐詢問表單" } },
          { src: `${IMG}/ttop-chicken-catering-form-mobile-en.webp`, srcZh: `${IMG}/ttop-chicken-catering-form-mobile-zh.webp`, w: 780, h: 1568, alt: { en: "Catering inquiry form on a phone", zh: "手機上的外燴詢問表單" } },
        ],
      },
      {
        heading: { en: "Three languages, one website", zh: "三種語言，同一個網站" },
        body: {
          en: "Every page comes in English, Traditional Chinese and Simplified Chinese, and each version has its own address that can be shared or found on Google. Switch languages and you stay on the same page.",
          zh: "每一頁都有英文、繁體和簡體，各有自己的網址，可以直接分享，Google 也找得到。切換語言時會留在同一頁，不用重新找。",
        },
      },
    ],
    now: {
      heading: { en: "Live on the site today", zh: "網站上現在有的" },
      items: [
        { value: { en: "17", zh: "17" }, label: { en: "bentos, each with a photo", zh: "款便當，每款都有照片" } },
        { value: { en: "19", zh: "19" }, label: { en: "partner schools listed", zh: "所合作學校列在網站上" } },
        { value: { en: "13", zh: "13" }, label: { en: "frozen packs to take home", zh: "款冷凍料理包可以帶回家" } },
        { value: { en: "3", zh: "3" }, label: { en: "languages on every page", zh: "種語言，每一頁都有" } },
      ],
    },
    faq: [
      {
        q: { en: "Can we keep the ordering system we already use?", zh: "可以保留現在用的訂餐系統嗎？" },
        a: {
          en: "Yes. TTOP's order buttons open the system the restaurant already uses, and the footer links to its DoorDash, Uber Eats and Fantuan pages.",
          zh: "可以。TTOP 的訂餐按鈕會打開餐廳原本在用的系統，頁尾也有 DoorDash、Uber Eats 和飯團外賣的連結。",
        },
      },
      {
        q: { en: "Why not just post a PDF menu?", zh: "放一份 PDF 菜單不就好了嗎？" },
        a: {
          en: "A PDF is hard to read on a phone. A menu built into the page fits the screen, can be translated and gives Google text to read.",
          zh: "PDF 在手機上要一直放大才看得清楚。做成網頁的菜單會配合螢幕大小，可以翻譯，Google 也讀得到內容。",
        },
      },
      {
        q: { en: "Does a restaurant need more than one page?", zh: "餐廳需要很多頁嗎？" },
        a: {
          en: "Only if it has more than one kind of customer. If you do catering or wholesale as well, a page for each keeps the answers easy to find.",
          zh: "看客人有幾種。如果除了內用外帶，還有外燴或批發，各做一頁，客人會比較好找。",
        },
      },
    ],
    links: [
      { to: "/services/web-design", label: { en: "Website design", zh: "網站設計" } },
      { to: "/case-studies/secret-builders-society", label: { en: "See an online store we built", zh: "看我們做的網路商店" } },
    ],
  },
  "lume-initial-bisou-hair-salons": {
    metaTitle: { en: "Hair Salon Website Case Study: LUME, Initial, Bisou | Bluluma", zh: "髮廊網站案例：LUME、Initial、Bisou｜Bluluma" },
    metaDescription: {
      en: "Three hair salon websites for one owner in Richmond and Burnaby, BC. Each has its own look, its own team pages and its own search setup.",
      zh: "同一位老闆在列治文和本拿比的三家髮廊：LUME、Initial、Bisou。三個網站各有風格、團隊介紹和 SEO 設定。",
    },
    title: { en: "One owner, three salons, three looks", zh: "一位老闆，三家髮廊，三種樣子" },
    lead: {
      en: "LUME, Initial and Bisou belong to the same owner, but nobody would mix them up in person. We designed three websites that keep it that way, and that are still easy to run as a group.",
      zh: "LUME、Initial 和 Bisou 是同一位老闆的店，但走進去絕對不會搞混。我們設計的三個網站也一樣，各有各的樣子，老闆管理起來又很一致。",
    },
    facts: [
      { label: { en: "Clients", zh: "客戶" }, value: { en: "LUME, Initial and Bisou hair salons", zh: "LUME、Initial、Bisou 三家髮廊" } },
      { label: { en: "Locations", zh: "地點" }, value: { en: "Richmond and Burnaby, BC", zh: "列治文、本拿比" } },
      { label: { en: "Our work", zh: "我們負責" }, value: { en: "Three website designs, SEO", zh: "三個網站設計、SEO" } },
      { label: { en: "New websites", zh: "新網站上線" }, value: { en: "December 2026", zh: "2026 年 12 月" } },
    ],
    hero: [
      { name: { en: "LUME", zh: "LUME" }, url: "https://lumehair.ca", desktop: { src: `${IMG}/lume-hair-salon-richmond-website-en.webp`, srcZh: `${IMG}/lume-hair-salon-richmond-website-zh.webp`, w: 1500, h: 828, alt: { en: "LUME Hair Salon home page with a close-up of scissors and a comb in blonde hair", zh: "LUME 髮廊首頁，剪刀和梳子的剪髮近景" } } },
      { name: { en: "Initial", zh: "Initial" }, url: "https://www.initialsalon.ca", desktop: { src: `${IMG}/initial-hair-salon-richmond-website-en.webp`, srcZh: `${IMG}/initial-hair-salon-richmond-website-zh.webp`, w: 1500, h: 828, alt: { en: "Initial Hair Salon home page with the green tiled reception in Richmond, BC", zh: "Initial 髮廊首頁，列治文店面的綠色磁磚櫃台" } } },
      { name: { en: "Bisou", zh: "Bisou" }, url: "https://www.bisouvancouver.com", desktop: { src: `${IMG}/bisou-hair-salon-burnaby-website-en.webp`, srcZh: `${IMG}/bisou-hair-salon-burnaby-website-zh.webp`, w: 1500, h: 828, alt: { en: "Bisou Hair Salon home page with the salon sign at Metrotown in Burnaby, BC", zh: "Bisou 髮廊首頁，本拿比 Metrotown 的店面招牌" } } },
    ],
    problem: {
      heading: { en: "The challenge", zh: "要解決的事" },
      body: [
        {
          en: "The quick way to build three sites for one owner is to make one and change the logo. Customers notice, and the salons end up looking like copies of each other.",
          zh: "同一位老闆要三個網站，最快的做法是做一個，再換 logo。但客人看得出來，三家店也會變得像同一家的複製品。",
        },
        {
          en: "They also offer many of the same services, so each site has to make clear which salon it is, where it is and who works there.",
          zh: "三家的服務又很接近，所以每個網站都要讓人一眼看懂：這是哪一家、在哪裡、有哪些設計師。",
        },
      ],
    },
    work: [
      {
        heading: { en: "The salon sets the style", zh: "風格從店裡來" },
        body: {
          en: "We started with what people see when they walk in, and let each space decide its website.",
          zh: "我們先看客人走進店裡會看到什麼，再讓每個空間決定自己的網站。",
        },
        points: [
          { en: "LUME: warm light, dark backgrounds and Japanese magazine lettering", zh: "LUME：溫暖的光、深色背景，像日本雜誌的字體" },
          { en: "Initial: white space and the green of its tiled front desk", zh: "Initial：大量留白，加上櫃台磁磚的綠色" },
          { en: "Bisou: blue, like the mural inside the salon", zh: "Bisou：藍色，和店裡的大壁畫一樣" },
        ],
        desktop: { src: `${IMG}/lume-hair-salon-stylists-page-en.webp`, srcZh: `${IMG}/lume-hair-salon-stylists-page-zh.webp`, w: 1500, h: 937, alt: { en: "Stylist section of the LUME website with portraits of Hikaso, Emily and Hiro", zh: "LUME 網站的設計師介紹，Hikaso、Emily 和 Hiro 的照片" } },
      },
      {
        heading: { en: "A film instead of a speech", zh: "讓影片來介紹" },
        body: {
          en: "LUME already had a black and white brand film, so we gave it the full width of the page, right below the opening. It plays silently on its own, and one tap turns the sound on.",
          zh: "LUME 本來就有一支黑白形象影片，我們讓它佔滿整個畫面，放在首頁開場的正下方。影片會自己安靜播放，按一下就有聲音。",
        },
        desktop: { src: `${IMG}/lume-hair-salon-brand-film-section-en.webp`, srcZh: `${IMG}/lume-hair-salon-brand-film-section-zh.webp`, w: 1500, h: 852, alt: { en: "Black and white brand film playing across the LUME website", zh: "LUME 網站上滿版播放的黑白形象影片" } },
      },
      {
        heading: { en: "People book a person", zh: "客人選的是設計師" },
        body: {
          en: "So the team comes right after the introduction on all three sites. Each profile links to Instagram or Threads, where customers can see recent work before they choose.",
          zh: "所以三個網站都把團隊放在介紹之後。每份介紹都連到 Instagram 或 Threads，客人可以先看最近的作品再決定。",
        },
        desktop: { src: `${IMG}/initial-hair-salon-stylists-page-en.webp`, srcZh: `${IMG}/initial-hair-salon-stylists-page-zh.webp`, w: 1500, h: 937, alt: { en: "Team section of the Initial Hair Salon website with portraits of its stylists", zh: "Initial 髮廊網站的團隊介紹，設計師照片" } },
      },
      {
        heading: { en: "Real hair, up close", zh: "作品拿近一點看" },
        body: {
          en: "Bisou's portfolio is a wall of colour, cuts and perms, large enough to see the detail. It sits just below the price list, so the next question is already answered.",
          zh: "Bisou 的作品集是一整面牆，染髮、剪髮、燙髮都有，照片夠大，看得到細節。它就放在價目表下面，客人看完價錢，馬上能看到成果。",
        },
        desktop: { src: `${IMG}/bisou-hair-salon-portfolio-en.webp`, srcZh: `${IMG}/bisou-hair-salon-portfolio-zh.webp`, w: 1500, h: 937, alt: { en: "Portfolio wall on the Bisou Hair Salon website showing colour and cut work", zh: "Bisou 髮廊網站的作品牆，染髮和剪髮作品" } },
      },
      {
        heading: { en: "The same tasks, just as easy", zh: "該做的事，一樣簡單" },
        body: {
          en: "The looks are different, but the sites work the same way. Prices are listed, booking opens the system each salon already uses, and stylists looking for a job can apply on the site.",
          zh: "三個網站長得不一樣，用起來卻一樣順。價錢寫清楚，預約直接打開店家原本在用的系統，想應徵的設計師也能在網站上申請。",
        },
        phones: [
          { src: `${IMG}/initial-hair-salon-price-list-mobile-en.webp`, srcZh: `${IMG}/initial-hair-salon-price-list-mobile-zh.webp`, w: 780, h: 1568, alt: { en: "Price list on the Initial Hair Salon website on a phone", zh: "手機上的 Initial 髮廊價目表" } },
          { src: `${IMG}/lume-hair-salon-job-application-mobile-en.webp`, srcZh: `${IMG}/lume-hair-salon-job-application-mobile-zh.webp`, w: 780, h: 1568, alt: { en: "Stylist job application form on the LUME website on a phone", zh: "手機上的 LUME 設計師應徵表單" } },
        ],
      },
      {
        heading: { en: "Found separately, linked together", zh: "各自被找到，又互相連結" },
        body: {
          en: "Each salon is set up for search on its own, so the three don't read as one business with three addresses.",
          zh: "三家髮廊的搜尋設定是分開做的，Google 看到的是三家店，不是同一家店的三個地址。",
        },
        points: [
          { en: "Its own title, description and business details for Google", zh: "各自的標題、介紹，以及給 Google 看的店家資料" },
          { en: "English and Chinese on all three, plus Japanese at LUME and Initial", zh: "三家都有英文和中文，LUME 和 Initial 還有日文" },
          { en: "A link to the two sister salons at the bottom of every site", zh: "每個網站底部都連到另外兩家姊妹店" },
        ],
      },
    ],
    now: {
      heading: { en: "Live on the sites today", zh: "網站上現在有的" },
      items: [
        { value: { en: "3", zh: "3" }, label: { en: "websites, each with its own design", zh: "個網站，各有自己的設計" } },
        { value: { en: "26", zh: "26" }, label: { en: "team profiles with photos", zh: "份團隊介紹，都有照片" } },
        { value: { en: "15", zh: "15" }, label: { en: "photos on Bisou's portfolio wall", zh: "張作品照在 Bisou 的作品牆" } },
        { value: { en: "3", zh: "3" }, label: { en: "languages at LUME and Initial", zh: "種語言，在 LUME 和 Initial" } },
      ],
    },
    faq: [
      {
        q: { en: "Should each location have its own website?", zh: "每家分店都要有自己的網站嗎？" },
        a: {
          en: "If the names, teams and styles are different, yes. If it is one brand with several branches, one website with a page for each branch is usually better.",
          zh: "如果店名、團隊和風格都不同，建議分開做。如果是同一個品牌的幾家分店，通常一個網站、每家店各一頁會比較好。",
        },
      },
      {
        q: { en: "Do we have to change our booking system?", zh: "需要換掉現在的預約系統嗎？" },
        a: {
          en: "No. These three salons still take bookings on Fresha. The website sends customers there with one tap.",
          zh: "不用。這三家髮廊一樣用 Fresha 接預約，客人在網站上按一下就會過去。",
        },
      },
      {
        q: { en: "Can a salon website help with hiring?", zh: "髮廊網站能幫忙找設計師嗎？" },
        a: {
          en: "It can. A stylist who sees the team, the space and the work is better prepared to apply, so we put the application on the site too.",
          zh: "可以。設計師先看過團隊、環境和作品，比較清楚自己適不適合，所以我們把應徵表單也放進網站。",
        },
      },
    ],
    links: [
      { to: "/services/web-design", label: { en: "Website design", zh: "網站設計" } },
      { to: "/case-studies/unity-tattoo", label: { en: "Another shop where people book a person", zh: "看另一家選人預約的店" } },
    ],
  },
};
