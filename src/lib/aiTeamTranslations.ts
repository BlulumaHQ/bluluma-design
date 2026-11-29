import type { Lang } from './i18n';

/** Homepage (AI team for one-person companies), consultation form and new nav labels. */
export const aiTeamTranslations: Record<string, Record<Lang, string>> = {
  // Nav
  'nav.aiTeam': { en: 'AI Team', zh: 'AI 團隊' },
  'nav.websites': { en: 'Websites', zh: '網站設計' },
  'nav.websiteServices': { en: 'Website quote', zh: '網站報價' },
  'nav.consult': { en: 'Free Consultation', zh: '免費諮詢' },

  // Hero
  'ait.hero.eyebrow': { en: 'AI TEAM FOR ONE-PERSON COMPANIES', zh: '一人公司的 AI 團隊' },
  'ait.hero.title1': { en: 'Run a one\u2011person company', zh: '一個人開公司，' },
  'ait.hero.title2': { en: 'like you have a full team.', zh: '也像有一整個團隊。' },
  'ait.hero.body': {
    en: 'We set up AI employees that answer your calls, follow up with leads, post your marketing and keep your books — so you only make the decisions.',
    zh: '我們幫你建立 AI 員工：接電話、跟進客人、發行銷貼文、整理帳目。你只需要做決定。',
  },
  'ait.hero.cta': { en: 'Book a free consultation', zh: '預約免費諮詢' },
  'ait.hero.cta2': { en: 'Meet your AI team', zh: '認識你的 AI 團隊' },
  'ait.hero.note': { en: 'No hiring. No payroll. Works 24/7.', zh: '不用請人，不用發薪水，24 小時上班。' },

  // Dashboard mockup
  'ait.dash.title': { en: 'Your AI Team · Today', zh: '你的 AI 團隊 · 今天' },
  'ait.dash.live': { en: 'Live', zh: '運作中' },
  'ait.dash.r1.role': { en: 'Receptionist', zh: '接待員' },
  'ait.dash.r1.stat': { en: 'Answered 12 calls, booked 4', zh: '接了 12 通電話，訂了 4 個預約' },
  'ait.dash.r2.role': { en: 'Sales', zh: '業務' },
  'ait.dash.r2.stat': { en: 'Followed up 7 new leads', zh: '跟進了 7 個新客人' },
  'ait.dash.r3.role': { en: 'Marketing', zh: '行銷' },
  'ait.dash.r3.stat': { en: '3 posts scheduled this week', zh: '本週已排好 3 篇貼文' },
  'ait.dash.r4.role': { en: 'Assistant', zh: '助理' },
  'ait.dash.r4.stat': { en: '2 invoices sent, receipts filed', zh: '寄出 2 張發票，收據已歸檔' },
  'ait.dash.r5.role': { en: 'General Manager', zh: '總經理' },
  'ait.dash.r5.stat': { en: 'Morning report ready', zh: '晨報已準備好' },
  'ait.dash.report.time': { en: '7:30 AM · Morning report', zh: '早上 7:30 · 晨報' },
  'ait.dash.report.body': { en: '2 decisions need you today.', zh: '今天有 2 件事需要你決定。' },
  'ait.dash.report.btn': { en: 'Approve', zh: '批准' },
  'ait.dash.aria': { en: 'Example dashboard of an AI team at work', zh: 'AI 團隊工作中的儀表板範例' },

  // Pain
  'ait.pain.title': { en: 'How many jobs are you doing right now?', zh: '你現在一個人\n在做幾份工作？' },
  'ait.pain.body': {
    en: 'You started a business to do the work you are good at. Instead, most of your day goes to everything around it.',
    zh: '你開公司，是想做自己擅長的事。結果每天大部分時間，都花在其他雜事上。',
  },
  'ait.pain.j1': { en: 'Receptionist', zh: '接待員' },
  'ait.pain.j2': { en: 'Salesperson', zh: '業務' },
  'ait.pain.j3': { en: 'Marketer', zh: '行銷' },
  'ait.pain.j4': { en: 'Bookkeeper', zh: '會計' },
  'ait.pain.j5': { en: 'Admin', zh: '行政' },
  'ait.pain.j6': { en: 'Manager', zh: '經理' },
  'ait.pain.closing': { en: 'Keep the work you love. Hand the rest to your AI team.', zh: '留下你喜歡的工作，其他的交給 AI 團隊。' },

  // Team
  'ait.team.title': { en: 'Your AI team', zh: '你的 AI 團隊' },
  'ait.team.body': { en: 'Start with one employee or hire the whole team. Each one is set up around how your business actually works.', zh: '可以先請一位，也可以整個團隊一起上班。每一位都會按照你公司實際的運作方式來設定。' },
  'ait.team.1.title': { en: 'AI Receptionist', zh: 'AI 接待員' },
  'ait.team.1.body': { en: 'Answers calls, website chat and messages day and night, and books appointments straight into your calendar.', zh: '24 小時接電話、回網站和訊息，直接把預約排進你的行事曆。' },
  'ait.team.2.title': { en: 'AI Sales', zh: 'AI 業務' },
  'ait.team.2.body': { en: 'Captures every lead, sends quotes and follows up until they reply, so no inquiry goes cold.', zh: '收集每一個客人資料、寄報價、持續跟進到對方回覆，不會漏掉任何詢問。' },
  'ait.team.3.title': { en: 'AI Marketing', zh: 'AI 行銷' },
  'ait.team.3.body': { en: 'Plans and schedules your social posts, writes email campaigns and keeps your ads on track.', zh: '規劃和排程社群貼文、寫 Email 行銷，盯好你的廣告成效。' },
  'ait.team.4.title': { en: 'AI Assistant', zh: 'AI 助理' },
  'ait.team.4.body': { en: 'Sends invoices, files receipts, organizes documents and reminds you before anything is due.', zh: '寄發票、整理收據和文件，到期前提醒你。' },
  'ait.team.5.title': { en: 'AI General Manager', zh: 'AI 總經理' },
  'ait.team.5.body': { en: 'One dashboard for your whole business, plus a morning report on your phone. You approve, it gets done.', zh: '一個儀表板看全公司，每天早上把晨報送到你手機。你按批准，事情就完成。' },

  // Proof
  'ait.proof.title': { en: 'We run our own company this way.', zh: '我們自己的公司就是這樣運作的。' },
  'ait.proof.body': {
    en: 'Bluluma is run by one founder, Sony Lin, with an AI team handling support, marketing, research, quality checks and bookkeeping across four brands. What we set up for you is what we use every day.',
    zh: 'Bluluma 由創辦人 Sony Lin 一個人經營，客服、行銷、研發、品管和記帳都交給 AI 團隊，同時管理四個品牌。我們幫你建的系統，就是我們自己每天在用的。',
  },
  'ait.proof.s1': { en: 'brands', zh: '個品牌' },
  'ait.proof.s2': { en: 'founder', zh: '位創辦人' },
  'ait.proof.s3': { en: 'AI departments', zh: '個 AI 部門' },
  'ait.proof.s4': { en: 'always working', zh: '全天候運作' },
  'ait.proof.link': { en: 'Meet Sony →', zh: '認識 Sony →' },

  // Process
  'ait.process.title': { en: 'How it works', zh: '合作流程' },
  'ait.process.1.title': { en: 'Free consultation', zh: '免費諮詢' },
  'ait.process.1.body': { en: 'Tell us how your day runs and what slows you down.', zh: '告訴我們你每天怎麼工作、哪裡最卡。' },
  'ait.process.2.title': { en: 'Workload map', zh: '工作量分析' },
  'ait.process.2.body': { en: 'We show which tasks AI can take over and how many hours you get back.', zh: '我們列出哪些工作可以交給 AI，每個月能幫你省多少時間。' },
  'ait.process.3.title': { en: 'Build your team', zh: '建立團隊' },
  'ait.process.3.body': { en: 'We set up each AI employee, connect your tools and test everything.', zh: '我們設定好每一位 AI 員工，接上你現有的工具，全部測試完成。' },
  'ait.process.4.title': { en: 'Ongoing management', zh: '持續管理' },
  'ait.process.4.body': { en: 'We keep improving it every month, with a clear report of what it did.', zh: '每個月持續優化，並給你一份清楚的成果報告。' },

  // Pricing
  'ait.pricing.title': { en: 'Every business runs differently.', zh: '每間公司的運作方式都不一樣。' },
  'ait.pricing.body': {
    en: 'There is no one-size price. After a free consultation, we quote a setup fee and a monthly plan based on the employees you actually need.',
    zh: '所以沒有固定價錢。免費諮詢之後，我們會依照你真正需要的 AI 員工，報一個導入費和月費方案。',
  },
  'ait.pricing.solo.title': { en: 'Working on your own', zh: '一個人在做' },
  'ait.pricing.solo.body': { en: 'Start with the one or two jobs that take most of your time, then add more as you grow.', zh: '先從最花時間的一兩份工作開始，公司成長了再加人。' },
  'ait.pricing.owner.title': { en: 'Already running a team?', zh: '已經有員工了？' },
  'ait.pricing.owner.body': { en: 'We automate businesses with staff too — fewer repetitive tasks, lower payroll, faster service.', zh: '有員工的公司我們也做：減少重複工作、降低人事成本、服務更快。' },
  'ait.pricing.cta': { en: 'Contact for pricing', zh: '洽詢價格' },

  // Add-ons
  'ait.addons.title': { en: 'Need a storefront for your system? We build that too.', zh: '系統需要一個門面？我們也做。' },
  'ait.addons.body': { en: 'Add-ons that plug straight into your AI team.', zh: '這些加購服務，都能直接接上你的 AI 團隊。' },
  'ait.addons.1': { en: 'Websites', zh: '網站' },
  'ait.addons.2': { en: 'Branding & logo', zh: '品牌與 Logo' },
  'ait.addons.3': { en: 'Video', zh: '影片' },
  'ait.addons.4': { en: 'Ads', zh: '廣告' },
  'ait.addons.5': { en: 'SEO', zh: 'SEO' },
  'ait.addons.6': { en: 'Social media', zh: '社群經營' },
  'ait.addons.work': { en: 'See our website work →', zh: '看我們的網站作品 →' },
  'ait.addons.services': { en: 'All services →', zh: '所有服務 →' },

  // Final CTA
  'ait.final.title': { en: 'Stop doing everything yourself.', zh: '不要再什麼都自己來了。' },
  'ait.final.body': { en: 'Book a free consultation. We reply within 1 business day.', zh: '預約免費諮詢，我們會在 1 個工作天內回覆。' },

  // Consultation page
  'consult.label': { en: 'FREE CONSULTATION', zh: '免費諮詢' },
  'consult.title': { en: 'Tell us how your business runs.', zh: '告訴我們你的公司怎麼運作。' },
  'consult.body': {
    en: 'A few details is all we need. We reply within 1 business day with what AI can take over and how we would set it up.',
    zh: '填幾個基本資料就好。我們會在 1 個工作天內回覆，告訴你哪些工作可以交給 AI，以及要怎麼建立。',
  },
  'consult.name': { en: 'Full name *', zh: '姓名 *' },
  'consult.business': { en: 'Business name', zh: '公司名稱' },
  'consult.email': { en: 'Email *', zh: '電子郵件 *' },
  'consult.phone': { en: 'Phone', zh: '電話' },
  'consult.industry': { en: 'Industry', zh: '行業' },
  'consult.industryPh': { en: 'e.g. real estate, coaching, clinic, online store', zh: '例如：房地產、教練、診所、網店' },
  'consult.team': { en: 'Team size *', zh: '員工人數 *' },
  'consult.team.1': { en: 'Just me', zh: '只有我自己' },
  'consult.team.2': { en: '2–5', zh: '2–5 人' },
  'consult.team.3': { en: '6–20', zh: '6–20 人' },
  'consult.team.4': { en: '20+', zh: '20 人以上' },
  'consult.areas': { en: 'What would you automate first?', zh: '最想先自動化哪些事？' },
  'consult.area.1': { en: 'Calls & messages', zh: '接電話與回訊息' },
  'consult.area.2': { en: 'Lead follow-up', zh: '業務跟進' },
  'consult.area.3': { en: 'Social & marketing', zh: '社群與行銷' },
  'consult.area.4': { en: 'Invoices & bookkeeping', zh: '發票與記帳' },
  'consult.area.5': { en: 'Something else', zh: '其他' },
  'consult.pain': { en: 'What is your biggest headache right now? *', zh: '你現在最煩惱的是什麼？ *' },
  'consult.painPh': { en: 'e.g. I miss calls while I am with clients and spend every evening on admin.', zh: '例如：見客人的時候常常漏接電話，每天晚上都在處理行政工作。' },
  'consult.submit': { en: 'Send', zh: '送出' },
  'consult.sending': { en: 'Sending…', zh: '送出中…' },
  'consult.error': { en: 'Something went wrong. Please try again.', zh: '發生錯誤，請再試一次。' },
  'consult.network': { en: 'Network error. Please try again.', zh: '網路連線錯誤，請再試一次。' },
  'consult.hp': { en: 'Leave this field empty', zh: '請勿填寫此欄位' },
  'consult.side.title': { en: 'What happens next', zh: '接下來會怎麼做' },
  'consult.side.1': { en: 'We read your answers and reply within 1 business day.', zh: '我們看完你的回答，1 個工作天內回覆。' },
  'consult.side.2': { en: 'A short call to understand how your day runs.', zh: '簡短通話，了解你每天怎麼工作。' },
  'consult.side.3': { en: 'A clear plan: which AI employees, hours saved, setup and monthly price.', zh: '一份清楚的方案：需要哪些 AI 員工、能省多少時間、導入費和月費。' },
  'consult.side.web': { en: 'Only need a website?', zh: '只需要網站？' },
  'consult.side.webLink': { en: 'Request a website proposal →', zh: '申請網站提案 →' },
};
