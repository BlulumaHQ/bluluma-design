import type { Lang } from './i18n';

/** Homepage keyword marquee (src/components/HomeMarquee.tsx). */
export const motionHomeTranslations: Record<string, Record<Lang, string>> = {
  'film.title': { en: 'See how one person runs like a team.', zh: '一個人，\n怎麼像一間公司？' },
  'film.body': { en: 'Calls, bookings, invoices and follow-ups, handled while you get on with the work only you can do.', zh: '接電話、排預約、寄發票、跟進客人，都交給系統。你專心做只有你能做的事。' },
  'film.play': { en: 'Watch the film (0:49)', zh: '看 49 秒影片' },
  'film.alt': { en: 'Bluluma intro film: an AI team that answers calls, books clients, sends invoices and follows up for a one-person business', zh: 'Bluluma 介紹影片：AI 團隊幫一個人的公司接電話、排預約、寄發票、跟進客人' },
  'film.end': { en: 'Which job would you hand off first?', zh: '哪一件事，你最想先交出去？' },
  'film.replay': { en: 'Watch again', zh: '再看一次' },
  'mh.marquee': { en: 'Receptionist|Sales|Marketing|Bookkeeping|SEO & AEO|Lead Funnels|Websites|Branding', zh: '接待|業務|行銷|記帳|SEO & AEO|廣告漏斗|網站|品牌' },
};
