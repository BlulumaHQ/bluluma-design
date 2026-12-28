// Apps portfolio (Dec 2026): products Bluluma designed and built itself.
// Screens are real app screens captured in each app's own demo mode (made-up sample data).
// Images live in public/images/apps/. Keep zh in Taiwan wording; /zh-cn is generated.
import type { Bi } from './brandingProjects';

/** Planned hub for every self-serve app (HQ: apps.bluluma.com). */
export const APPS_HUB = 'https://apps.bluluma.com';

export type AppIndustry = 'collectors' | 'real-estate' | 'travel' | 'family' | 'ecommerce';
export const APP_INDUSTRIES: { slug: AppIndustry; name: Bi }[] = [
  { slug: 'family', name: { en: 'Family & kids', zh: '家庭親子' } },
  { slug: 'real-estate', name: { en: 'Real estate', zh: '房地產' } },
  { slug: 'collectors', name: { en: 'Collectors', zh: '玩家收藏' } },
  { slug: 'travel', name: { en: 'Travel', zh: '旅遊' } },
  { slug: 'ecommerce', name: { en: 'E-commerce', zh: '電商' } },
];

export interface AppScreen { key: string; title: Bi; body: Bi }
export interface AppProject {
  slug: string;
  name: string;
  industry: AppIndustry;
  /** Colour behind the screens, taken from the app itself. */
  tint: string;
  dark?: boolean;
  /** The interface is bilingual on every screen, so one set of screens serves all languages. */
  oneSet?: boolean;
  headline: Bi;
  line: Bi;
  forWho: Bi;
  problem: Bi;
  does: Bi;
  screens: [AppScreen, AppScreen, AppScreen, AppScreen];
  facts: { label: Bi; value: Bi }[];
  site: Bi;
  demo: string;
  demoNote?: Bi;
}

const STATUS: Bi = { en: 'Status', zh: '目前狀態' };
const LANGS: Bi = { en: 'Languages', zh: '介面語言' };
const RUNS: Bi = { en: 'Runs on', zh: '怎麼使用' };
const BETA: Bi = { en: 'Public beta', zh: '公開測試版' };
const BROWSER: Bi = { en: 'Any browser, or saved to the home screen', zh: '用瀏覽器開，也可以加到手機主畫面' };

export const appIcon = (slug: string) => `/images/apps/${slug}-app-icon.webp`;
export const appScreen = (a: AppProject, key: string, zh: boolean) => `/images/apps/${a.slug}-app-${key}-${zh && !a.oneSet ? 'zh' : 'en'}.webp`;
export const appBySlug = (slug?: string) => APPS.find(a => a.slug === slug);

export const APPS: AppProject[] = [
  {
    slug: 'toyscope',
    name: 'ToyScope',
    industry: 'collectors',
    tint: '#C9D4F3',
    headline: { en: 'Know what a toy is worth before you put it down.', zh: '拍一張，就知道這隻玩具值多少。' },
    line: { en: 'Scan a toy, see its price range, keep or sell it.', zh: '拍玩具、看行情、收藏或賣掉。' },
    forWho: { en: 'Toy collectors who hunt at flea markets, shops and online groups.', zh: '常逛跳蚤市場、玩具店和網路社團的玩具收藏家。' },
    problem: {
      en: 'You find an old robot with no box and no name on it. The seller wants an answer now, and you are still typing guesses into a search bar.',
      zh: '在攤位上看到一隻沒盒、沒寫名字的老機器人，老闆等你決定，你還在手機上猜關鍵字。',
    },
    does: {
      en: 'Take a photo. ToyScope names the toy, gives a price range and saves the scan. Mark it as yours, file it in a folder, or list it for other collectors.',
      zh: '拍一張照片，ToyScope 告訴你它是什麼、行情大約多少，並把這次掃描留下來。可以記成自己的收藏、放進資料夾，或直接刊登給其他收藏家。',
    },
    screens: [
      { key: 'saved', title: { en: 'What your shelf is worth', zh: '收藏櫃現在值多少' }, body: { en: 'Everything you own and every recent scan, with its price range.', zh: '你擁有的、最近掃描過的，都附上行情範圍。' } },
      { key: 'marketplace', title: { en: 'Toys for sale', zh: '正在賣的玩具' }, body: { en: 'Filter by series, condition or budget.', zh: '依系列、品況或預算篩選。' } },
      { key: 'listing', title: { en: 'Honest listings', zh: '品況寫清楚' }, body: { en: 'Paint wear and missing parts are on the page before you message the seller.', zh: '掉漆、缺件先寫出來，再聯絡賣家。' } },
      { key: 'showcase', title: { en: 'Other people’s shelves', zh: '看別人的收藏櫃' }, body: { en: 'Collectors post what they own, for sale or not.', zh: '收藏家分享自己的收藏，不一定要賣。' } },
    ],
    facts: [{ label: STATUS, value: BETA }, { label: LANGS, value: { en: '7 languages', zh: '7 種語言' } }, { label: RUNS, value: BROWSER }],
    site: { en: 'https://toyscope.app', zh: 'https://toyscope.app' },
    demo: 'https://app.toyscope.app/?demo=1',
  },
  {
    slug: 'housvis',
    name: 'Housvis',
    industry: 'real-estate',
    tint: '#35204F',
    dark: true,
    headline: { en: 'Never let a client slip through again.', zh: '今天該打給誰，打開就知道。' },
    line: { en: 'A Realtor’s follow-ups, clients and showings in one place.', zh: '房仲的跟進、客戶和看房，一個地方管好。' },
    forWho: { en: 'Realtors who work alone or in a small team.', zh: '一個人或小團隊工作的房仲。' },
    problem: {
      en: 'After three showings in a row, who was it that needed a double garage? The note is in one app, the text thread in another, and the follow-up is only in your head.',
      zh: '連跑三場看房，剛剛說一定要雙車位的是哪一組？筆記在一個 App，訊息在另一個，要跟進的事只記在腦子裡。',
    },
    does: {
      en: 'Talk into the mic after a showing. Housvis files it under the right client, turns it into tasks and drafts the follow-up message. You read it and send it yourself.',
      zh: '看完房對著手機講一段話，Housvis 把內容歸到對的客戶、變成待辦，並先寫好跟進訊息。你看過，自己按送出。',
    },
    screens: [
      { key: 'today', title: { en: 'Who to call today', zh: '今天要打給誰' }, body: { en: 'Overdue follow-ups, new leads and showings, sorted when you wake up.', zh: '逾期的跟進、新客人、今天的看房，早上打開就排好。' } },
      { key: 'clients', title: { en: 'Every client, by priority', zh: '客戶照輕重排好' }, body: { en: 'Stage, area and next step on one line.', zh: '進度、地區和下一步，一行看完。' } },
      { key: 'preferences', title: { en: 'What they actually want', zh: '他們真正要什麼' }, body: { en: 'Must-haves and deal breakers, pulled from your voice notes.', zh: '一定要的、絕對不要的，從你的語音筆記整理出來。' } },
      { key: 'schedule', title: { en: 'The day at a glance', zh: '一天的行程' }, body: { en: 'Calls, showings and listing appointments on one timeline.', zh: '電話、看房、上市會面，排在同一條時間線。' } },
    ],
    facts: [{ label: STATUS, value: BETA }, { label: LANGS, value: { en: 'English and Chinese', zh: '中文、英文' } }, { label: RUNS, value: BROWSER }],
    site: { en: 'https://housvis.bluluma.com', zh: 'https://housvis.bluluma.com/zh/' },
    demo: 'https://housvis.bluluma.com/app/?demo=1',
  },
  {
    slug: 'wayline',
    name: 'Wayline',
    industry: 'travel',
    tint: '#C5D8D5',
    headline: { en: 'Plan the trip, split the bill, stay friends.', zh: '行程排好，帳也分清楚。' },
    line: { en: 'Itinerary, expenses and who owes whom, in one trip.', zh: '行程、記帳、誰欠誰，同一趟旅程裡看。' },
    forWho: { en: 'Friends and families who travel together and share the costs.', zh: '一起出國、一起分帳的朋友和家人。' },
    problem: {
      en: 'One person paid for the hotel, another for the train, a third for lunch in yen. On the last night somebody opens a spreadsheet.',
      zh: '飯店是你刷的，車票是他買的，午餐又有人付日幣。最後一晚，大家圍著試算表算到半夜。',
    },
    does: {
      en: 'Put each day’s plan and each expense into the same trip. Wayline keeps the exchange rate from the day you paid and works out the fewest transfers to settle up.',
      zh: '每天的行程和每筆花費都記在同一趟旅程裡。Wayline 記住付款當下的匯率，最後算出最少要轉幾次帳。',
    },
    screens: [
      { key: 'itinerary', title: { en: 'Day by day', zh: '一天一天排' }, body: { en: 'Drag to reorder, with the day’s budget on top.', zh: '拖拉就能換順序，上面看得到當天預算。' } },
      { key: 'expenses', title: { en: 'Where the money went', zh: '錢花到哪裡' }, body: { en: 'Flights, stays and food by category.', zh: '機票、住宿、吃飯，分類看。' } },
      { key: 'split', title: { en: 'Settle up', zh: '分帳結清' }, body: { en: 'Two transfers and everyone is even.', zh: '兩筆轉帳，大家互不相欠。' } },
      { key: 'checklist', title: { en: 'Before you go', zh: '出發前' }, body: { en: 'Documents, money and luggage on one checklist.', zh: '證件、金錢、行李，一張清單。' } },
    ],
    facts: [{ label: STATUS, value: BETA }, { label: LANGS, value: { en: 'English, Traditional and Simplified Chinese, Japanese, Korean', zh: '繁中、簡中、英、日、韓' } }, { label: RUNS, value: BROWSER }],
    site: { en: 'https://wayline.bluluma.com', zh: 'https://wayline.bluluma.com' },
    demo: 'https://wayline-app.bluluma.com/app?demo=1',
  },
  {
    slug: 'little-landing',
    name: 'Little Landing',
    industry: 'family',
    tint: '#5FB9BD',
    oneSet: true,
    headline: { en: 'The English a new kid needs at recess.', zh: '下課時間，孩子開得了口。' },
    line: { en: 'An English adventure for kids who just moved here.', zh: '給剛移民的孩子，邊玩邊開口的英文冒險。' },
    forWho: { en: 'Chinese-speaking kids aged 6 to 13 who are new to an English-speaking country, and their parents.', zh: '6 到 13 歲、剛到英語國家的華語孩子，還有他們的爸媽。' },
    problem: {
      en: 'First week at a new school, and your child doesn’t know how to ask for the washroom. A vocabulary app teaches them “elephant”.',
      zh: '新學校第一週，孩子連想上廁所都不知道怎麼開口。背單字的 App，教的卻是「大象」。',
    },
    does: {
      en: 'Kids walk through a town and talk their way through everyday places: school, a friend’s house, the grocery store. Each phrase they learn goes into a backpack they can replay.',
      zh: '孩子在小鎮裡一站一站走，在學校、朋友家、超市這些地方開口過關。學會的句子收進背包，隨時可以重聽。',
    },
    screens: [
      { key: 'map', title: { en: 'A town to explore', zh: '一座可以探險的小鎮' }, body: { en: 'Each building is a place kids really go.', zh: '每棟房子，都是孩子真的會去的地方。' } },
      { key: 'lesson', title: { en: 'Listen, then choose', zh: '先聽，再選' }, body: { en: 'Every line can be played again, slowly, with Chinese beside it.', zh: '每一句都能放慢重聽，旁邊有中文。' } },
      { key: 'stickers', title: { en: 'Stickers to earn', zh: '過關拿貼紙' }, body: { en: 'One for each place they finish.', zh: '走完一個地方，就多一張。' } },
      { key: 'backpack', title: { en: 'Phrases to keep', zh: '學會的句子' }, body: { en: '“May I go to the washroom?” is in there.', zh: '「我可以去洗手間嗎？」也在裡面。' } },
    ],
    facts: [{ label: STATUS, value: BETA }, { label: LANGS, value: { en: 'English lessons with Chinese help', zh: '英文教學，中文輔助' } }, { label: RUNS, value: BROWSER }],
    site: { en: 'https://littlelanding.bluluma.com/en', zh: 'https://littlelanding.bluluma.com' },
    demo: 'https://littlelanding-app.bluluma.com/play?demo=1',
  },
  {
    slug: 'plumpot',
    name: 'Plumpot',
    industry: 'family',
    tint: '#FBCDBB',
    headline: { en: 'Dinner is decided before anyone asks.', zh: '「今晚吃什麼？」早就排好了。' },
    line: { en: 'The week’s menu, the shopping and when to start cooking.', zh: '一週菜單、買菜清單、幾點開始煮。' },
    forWho: { en: 'Busy households, from a couple to a full house.', zh: '忙碌的家庭，兩個人或一大家子都適合。' },
    problem: {
      en: 'It is 5:30. Everyone is hungry, the fridge has half a cabbage, and nobody planned anything.',
      zh: '下午五點半，全家都餓了，冰箱剩半顆高麗菜，沒有人想過今晚要煮什麼。',
    },
    does: {
      en: 'Tell Plumpot how many people eat, what they like and when they get home. It plans the week, makes the list for each grocery trip and works out when to start cooking.',
      zh: '告訴 Plumpot 幾個人吃、喜歡什麼、幾點到家。它排好一週菜單，列出每一趟要買什麼，也算好幾點該開始煮。',
    },
    screens: [
      { key: 'tonight', title: { en: 'Tonight’s timeline', zh: '今晚的時間軸' }, body: { en: 'Which dish to start first so everything lands hot.', zh: '哪一道先下鍋，才能一起熱騰騰上桌。' } },
      { key: 'groceries', title: { en: 'What you spent on food', zh: '這個月買菜花多少' }, body: { en: 'Snap a receipt and see what is left of the budget.', zh: '拍收據就記帳，看得到預算還剩多少。' } },
      { key: 'recipe', title: { en: 'Recipes with the details', zh: '寫到細節的食譜' }, body: { en: 'Amounts, heat and timing for the number of people eating.', zh: '份量、火候、時間，照吃飯人數算好。' } },
      { key: 'schedule', title: { en: 'Dinner around real life', zh: '配合全家作息' }, body: { en: 'Work, school and practice set the dinner time.', zh: '上班、上課、練球，決定幾點開飯。' } },
    ],
    facts: [{ label: STATUS, value: BETA }, { label: LANGS, value: { en: 'English, Chinese, Korean, Japanese, Hindi, French', zh: '中、英、韓、日、印地、法文' } }, { label: RUNS, value: BROWSER }],
    site: { en: 'https://plumpot.bluluma.com', zh: 'https://plumpot.bluluma.com' },
    demo: 'https://plumpot-app.bluluma.com/?demo=1',
  },
  {
    slug: 'nightclerk',
    name: 'NightClerk',
    industry: 'ecommerce',
    tint: '#18213A',
    dark: true,
    headline: { en: 'You close the shop. He starts his shift.', zh: '你打烊，他上班。' },
    line: { en: 'Stock, reorders and prices for Shopify stores.', zh: '幫 Shopify 商店看庫存、進貨和定價。' },
    forWho: { en: 'Shopify store owners who still update stock and prices by hand.', zh: '還在自己動手改庫存、改價格的 Shopify 店主。' },
    problem: {
      en: 'Your best seller runs out in 12 days and takes 10 to arrive. You find out on day 11.',
      zh: '賣最好的商品 12 天後賣完，到貨要 10 天。你到第 11 天才發現。',
    },
    does: {
      en: 'NightClerk checks stock, suppliers and competitors overnight and leaves you a short list in the morning: what to order, which price to change, what to stop buying. You approve, he does it.',
      zh: 'NightClerk 晚上檢查庫存、供應商和對手價格，早上留給你一張短短的清單：該進什麼貨、哪個價格要改、哪些別再進。你同意，他去做。',
    },
    screens: [
      { key: 'today', title: { en: 'Today’s decisions', zh: '今天要決定的事' }, body: { en: 'Each one says what it costs you to wait.', zh: '每一件都寫清楚，拖著會少賺多少。' } },
      { key: 'stock', title: { en: 'Stock in one place', zh: '庫存一次看完' }, body: { en: 'Your shelf and your suppliers’, added up.', zh: '自己倉庫和供應商的貨，加在一起看。' } },
      { key: 'reorder', title: { en: 'When and how many', zh: '什麼時候訂、訂幾個' }, body: { en: 'Based on weekly sales and delivery time.', zh: '照每週銷量和到貨天數算。' } },
      { key: 'prices', title: { en: 'Your price against theirs', zh: '你的價格和對手' }, body: { en: 'With your margin, so you know when not to follow.', zh: '旁邊就是毛利，知道什麼時候不用跟。' } },
    ],
    facts: [{ label: STATUS, value: { en: 'Open for new stores', zh: '接受新店家' } }, { label: LANGS, value: { en: 'English and Chinese', zh: '中文、英文' } }, { label: RUNS, value: { en: 'Your existing Shopify store', zh: '你現有的 Shopify 商店' } }],
    site: { en: 'https://nightclerk.ca', zh: 'https://nightclerk.ca/zh' },
    demo: 'https://nightclerk.ca/demo/',
    demoNote: { en: 'The demo shows how the back office looks and works. It is not connected to a real store.', zh: '示範後台只讓你看介面怎麼用，沒有連到真的商店。' },
  },
];

export const appsCopy: Record<string, Bi> = {
  title: { en: 'Apps we build and run', zh: '我們自己做的 App' },
  body: { en: 'Our own products, designed and built in-house. Open any demo and click around: it is filled with sample data.', zh: '從設計到開發都是自己做的產品。每一個都能打開示範版，裡面有範例資料，隨便點。' },
  section: { en: 'We also build our own apps.', zh: '我們也做自己的 App。' },
  sectionBody: { en: 'Six products, each made for one kind of person with one daily headache.', zh: '六個產品，每一個都只幫一種人，解決一件每天遇到的麻煩。' },
  all: { en: 'All', zh: '全部' },
  filter: { en: 'Filter by industry', zh: '依產業篩選' },
  hub: { en: 'See all apps', zh: '看全部 App' },
  demo: { en: 'Open the demo', zh: '打開示範版' },
  site: { en: 'Visit the site', zh: '看介紹網站' },
  who: { en: 'Who it’s for', zh: '給誰用' },
  problem: { en: 'The headache', zh: '他們的麻煩' },
  does: { en: 'What it does', zh: '它做什麼' },
  screens: { en: 'Inside the app', zh: '打開來看' },
  sample: { en: 'Real app screens with made-up sample data.', zh: '真實 App 畫面，內容是虛構的範例資料。' },
  more: { en: 'More apps', zh: '其他 App' },
  cta: { en: 'Need an app like this for your business?', zh: '你的生意也需要一個這樣的 App？' },
};
