// Branding portfolio (Nov 2026). Boards are rendered from each client's original logo files.
// Images live in public/images/branding/. Keep zh in Taiwan wording.

export interface Bi { en: string; zh: string }

export interface BrandColor { hex: string; name: Bi }

export interface BrandingProject {
  slug: string;
  name: string;
  industry: Bi;
  location?: Bi;
  summary: Bi;
  challenge: Bi;
  delivered: Bi[];
  colors: BrandColor[];
  fonts: string[];
  /** Original logo files: [file, background] — background decides the tile colour. */
  logos: { src: string; bg: string; alt: Bi }[];
  gallery?: { src: string; w: number; h: number; alt: Bi }[];
  website?: { label: Bi; href: string };
  /** Short line used on cards. */
  tag: Bi;
}

const IMG = '/images/branding';
export const boardImage = (slug: string, small = false) => `${IMG}/${slug}-brand-identity-board${small ? '-sm' : ''}.webp`;

export const BRANDING: BrandingProject[] = [
  {
    slug: 'accuqi-wellness',
    name: 'AccuQi Wellness',
    industry: { en: 'Wellness & massage therapy', zh: '養生與按摩療程' },
    location: { en: 'Port Moody, BC', zh: '卑詩省高貴林港' },
    tag: { en: 'Logo, brand guide, signage', zh: 'Logo、品牌手冊、招牌' },
    summary: {
      en: 'A calm, premium identity for a new wellness studio: a Q that doubles as a caring hand, a deep-teal palette and a full guide for signage, print and staff apparel.',
      zh: '為新開幕的養生工作室打造沉穩、有質感的品牌：Q 同時是一隻呵護的手，搭配深青綠色系，並延伸到招牌、印刷品和員工制服的完整品牌手冊。',
    },
    challenge: {
      en: 'The studio needed to feel trustworthy and high-end from the street, before anyone walked in.',
      zh: '工作室需要在客人走進門之前，就從街上看起來值得信任、有高級感。',
    },
    delivered: [
      { en: 'Logo and icon system', zh: 'Logo 與圖示系統' },
      { en: 'Mini brand guide', zh: '精簡品牌手冊' },
      { en: 'Storefront signage and window graphics', zh: '店面招牌與櫥窗設計' },
      { en: 'Business cards and merchandise', zh: '名片與周邊商品' },
    ],
    colors: [
      { hex: '#034969', name: { en: 'Deep Teal', zh: '深青藍' } },
      { hex: '#579E9E', name: { en: 'Sage Teal', zh: '鼠尾草青' } },
      { hex: '#343A40', name: { en: 'Charcoal', zh: '炭灰' } },
      { hex: '#F7F8F5', name: { en: 'Linen', zh: '亞麻白' } },
    ],
    fonts: ['Cormorant Garamond', 'Lato'],
    logos: [
      { src: `${IMG}/accuqi-wellness-logo.svg`, bg: '#F7F8F5', alt: { en: 'AccuQi Wellness logo', zh: 'AccuQi Wellness Logo' } },
      { src: `${IMG}/accuqi-wellness-mark.svg`, bg: '#0E0F10', alt: { en: 'AccuQi icon', zh: 'AccuQi 圖示' } },
    ],
    gallery: [
      { src: `${IMG}/accuqi-wellness-storefront-signage-window-graphics.webp`, w: 1536, h: 1024, alt: { en: 'AccuQi storefront signage and window graphics', zh: 'AccuQi 店面招牌與櫥窗設計' } },
      { src: `${IMG}/accuqi-wellness-logo-variations.webp`, w: 2200, h: 1238, alt: { en: 'AccuQi logo variations', zh: 'AccuQi Logo 變化' } },
      { src: `${IMG}/accuqi-wellness-business-card-design.webp`, w: 1024, h: 1024, alt: { en: 'AccuQi business cards', zh: 'AccuQi 名片設計' } },
    ],
  },
  {
    slug: 'nightclerk',
    name: 'NightClerk',
    industry: { en: 'Shopify automation service', zh: 'Shopify 自動化服務' },
    tag: { en: 'Logo, app icon, mascot', zh: 'Logo、App 圖示、吉祥物' },
    summary: {
      en: 'Our own Shopify automation service, branded around one idea: a clerk that works the night shift. A crescent-moon wordmark, a clock app icon and a friendly robot mascot.',
      zh: '我們自己的 Shopify 自動化服務，品牌只圍繞一個概念：一位幫你上夜班的店員。月牙造型的字標、時鐘 App 圖示，加上一隻友善的機器人吉祥物。',
    },
    challenge: {
      en: 'Automation sounds technical and cold. The brand had to make it feel friendly and reliable to small shop owners.',
      zh: '「自動化」聽起來很技術、很冷。品牌要讓小店老闆覺得它親切又可靠。',
    },
    delivered: [
      { en: 'Wordmark and app icon', zh: '字標與 App 圖示' },
      { en: 'Robot mascot', zh: '機器人吉祥物' },
      { en: 'Dashboard UI', zh: '儀表板介面' },
      { en: 'Landing page', zh: '產品介紹頁' },
    ],
    colors: [
      { hex: '#131B2E', name: { en: 'Midnight', zh: '午夜藍' } },
      { hex: '#F2D68A', name: { en: 'Moonlight', zh: '月光黃' } },
      { hex: '#2F5FC4', name: { en: 'Signal Blue', zh: '訊號藍' } },
      { hex: '#9DBBF5', name: { en: 'Night Sky', zh: '夜空藍' } },
    ],
    fonts: ['Space Grotesk', 'Inter'],
    logos: [
      { src: `${IMG}/nightclerk-app-icon.svg`, bg: '#F2D68A', alt: { en: 'NightClerk app icon', zh: 'NightClerk App 圖示' } },
    ],
  },
  {
    slug: 'friendly-dental',
    name: 'Friendly Dental Centre',
    industry: { en: 'Dental clinic', zh: '牙科診所' },
    location: { en: 'Richmond, BC', zh: '卑詩省列治文' },
    tag: { en: 'Identity, website', zh: '品牌識別、網站' },
    summary: {
      en: 'A bilingual identity that pairs a hand-brushed 友 ("friend") with a clean English wordmark, so the clinic speaks to both its Chinese and English-speaking patients.',
      zh: '中英雙語的品牌識別：手寫筆觸的「友」字，搭配俐落的英文字標，同時照顧到說中文和說英文的病人。',
    },
    challenge: {
      en: 'Patients from two language groups needed to recognise the same clinic at a glance.',
      zh: '兩個語言族群的病人，都要一眼就認出是同一間診所。',
    },
    delivered: [
      { en: 'Bilingual logo system', zh: '雙語 Logo 系統' },
      { en: 'Colour and type', zh: '品牌色與字體' },
      { en: 'Stationery and appointment cards', zh: '文具與預約卡' },
      { en: 'Clinic website', zh: '診所網站' },
    ],
    colors: [
      { hex: '#901917', name: { en: 'Seal Red', zh: '印章紅' } },
      { hex: '#EBC67D', name: { en: 'Brush Gold', zh: '筆墨金' } },
      { hex: '#336699', name: { en: 'Clinic Blue', zh: '診所藍' } },
      { hex: '#686868', name: { en: 'Graphite', zh: '石墨灰' } },
    ],
    fonts: ['Montserrat'],
    logos: [
      { src: `${IMG}/friendly-dental-friendly-logo.svg`, bg: '#F6F1E7', alt: { en: 'Friendly Dental Centre logo', zh: 'Friendly Dental Centre Logo' } },
    ],
    website: { label: { en: 'Visit friendlydental.ca', zh: '前往 friendlydental.ca' }, href: 'https://friendlydental.ca' },
  },
  {
    slug: 'btn-real-estate',
    name: 'BTN Real Estate Services',
    industry: { en: 'Real estate development', zh: '房地產開發' },
    location: { en: 'Vancouver, BC', zh: '卑詩省溫哥華' },
    tag: { en: 'Identity, website', zh: '品牌識別、網站' },
    summary: {
      en: 'A structural, architectural mark built from three interlocking strokes, in a confident navy-to-sky blue range that reads well on hoarding, signage and pitch decks.',
      zh: '以三道互相咬合的線條構成的建築感標誌，搭配從深海軍藍到天空藍的色階，用在工地圍籬、招牌和簡報上都清楚有力。',
    },
    challenge: {
      en: 'A development brand has to look solid enough to earn trust from investors and partners.',
      zh: '開發商的品牌，必須穩重到讓投資人和合作夥伴願意信任。',
    },
    delivered: [
      { en: 'Logo design', zh: 'Logo 設計' },
      { en: 'Colour system', zh: '品牌色系統' },
      { en: 'Stationery and signage', zh: '文具與招牌' },
      { en: 'Company website', zh: '公司網站' },
    ],
    colors: [
      { hex: '#0D3157', name: { en: 'Harbour Navy', zh: '港灣海軍藍' } },
      { hex: '#1E5685', name: { en: 'Steel Blue', zh: '鋼鐵藍' } },
      { hex: '#337DAF', name: { en: 'Sky Blue', zh: '天空藍' } },
      { hex: '#7B7B7B', name: { en: 'Concrete', zh: '水泥灰' } },
    ],
    fonts: ['Inter'],
    logos: [
      { src: `${IMG}/btn-real-estate-btn-logo-main.svg`, bg: '#FFFFFF', alt: { en: 'BTN Real Estate Services logo', zh: 'BTN Real Estate Services Logo' } },
    ],
    website: { label: { en: 'Visit btnpro.ca', zh: '前往 btnpro.ca' }, href: 'https://btnpro.ca' },
  },
  {
    slug: 'kchen-construction',
    name: 'K. Chen Construction',
    industry: { en: 'Construction management', zh: '工程管理' },
    location: { en: 'Vancouver, BC', zh: '卑詩省溫哥華' },
    tag: { en: 'Identity, website', zh: '品牌識別、網站' },
    summary: {
      en: 'A bold bilingual mark where the K carries the Chinese character 權, set in a site-ready green that stays legible on hoarding, hard hats and trucks.',
      zh: '大膽的雙語標誌，K 字裡藏著中文「權」字，搭配適合工地使用的綠色，印在圍籬、安全帽和工程車上都一樣清楚。',
    },
    challenge: {
      en: 'The mark had to work at every size, from a business card to a construction fence seen from across the street.',
      zh: '標誌要在每種尺寸都成立，從名片，到對街就能看見的工地圍籬。',
    },
    delivered: [
      { en: 'Bilingual logo', zh: '雙語 Logo' },
      { en: 'Site signage and hoarding', zh: '工地招牌與圍籬' },
      { en: 'Stationery', zh: '文具' },
      { en: 'Company website', zh: '公司網站' },
    ],
    colors: [
      { hex: '#009444', name: { en: 'Site Green', zh: '工地綠' } },
      { hex: '#414142', name: { en: 'Asphalt', zh: '柏油灰' } },
      { hex: '#595A5C', name: { en: 'Steel', zh: '鋼灰' } },
      { hex: '#F5F4EF', name: { en: 'Plaster', zh: '石膏白' } },
    ],
    fonts: ['DM Sans'],
    logos: [
      { src: `${IMG}/kchen-construction-logo-full-color.svg`, bg: '#FFFFFF', alt: { en: 'K. Chen Construction logo', zh: 'K. Chen Construction Logo' } },
      { src: `${IMG}/kchen-construction-logo-white-footer.svg`, bg: '#009444', alt: { en: 'K. Chen Construction logo, white', zh: 'K. Chen Construction 反白 Logo' } },
    ],
    website: { label: { en: 'Visit kchencm.com', zh: '前往 kchencm.com' }, href: 'https://kchencm.com' },
  },
  {
    slug: 'secret-builders-society',
    name: 'Secret Builders Society',
    industry: { en: 'Model kit & collectibles shop', zh: '模型與收藏品店' },
    tag: { en: 'Logo, brand guide, e-commerce', zh: 'Logo、品牌手冊、電商' },
    summary: {
      en: 'An isometric cube that hides an S, B and S on its three faces — a builder’s puzzle for a shop that sells Gundam, figures and model kits.',
      zh: '一個等角立方體，三個面上藏著 S、B、S 三個字母，像給模型玩家的小謎題，為販售鋼彈、公仔和模型套件的店量身打造。',
    },
    challenge: {
      en: 'Collectors are design-savvy. The brand had to feel like part of the hobby, not a generic store.',
      zh: '收藏玩家很懂設計，品牌必須像是這個圈子的一份子，而不是普通的商店。',
    },
    delivered: [
      { en: 'Logo and cube mark', zh: 'Logo 與立方體標誌' },
      { en: 'Brand guide', zh: '品牌手冊' },
      { en: 'Packaging and stickers', zh: '包裝與貼紙' },
      { en: 'Online store', zh: '網路商店' },
    ],
    colors: [
      { hex: '#A5142D', name: { en: 'Signal Red', zh: '信號紅' } },
      { hex: '#353535', name: { en: 'Gunmetal', zh: '槍鐵灰' } },
      { hex: '#1C1C1C', name: { en: 'Carbon', zh: '碳黑' } },
      { hex: '#F2F0ED', name: { en: 'Primer', zh: '底漆白' } },
    ],
    fonts: ['Space Grotesk', 'Inter'],
    logos: [
      { src: `${IMG}/secret-builders-society-sbs-horizontal-light-bg.svg`, bg: '#F2F0ED', alt: { en: 'Secret Builders Society logo', zh: 'Secret Builders Society Logo' } },
      { src: `${IMG}/secret-builders-society-sbs-horizontal-dark-bg.svg`, bg: '#1C1C1C', alt: { en: 'Secret Builders Society logo on dark', zh: 'Secret Builders Society 深色底 Logo' } },
    ],
  },
];

export const brandingBySlug = (slug?: string) => BRANDING.find(b => b.slug === slug);
