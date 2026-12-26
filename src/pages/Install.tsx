import { useEffect, useState, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { useLang } from "@/lib/i18n";

type Bi = { en: string; zh: string };
type Platform = "ios" | "android" | "desktop";
type ArtKind = "ios-share" | "ios-menu" | "ios-add" | "and-menu" | "and-install" | "and-confirm" | "desk-icon" | "desk-confirm" | "done";

/** Platform guess from the browser. iPadOS 13+ reports itself as a Mac with touch. */
function detectPlatform(): Platform {
  if (typeof navigator === "undefined") return "ios";
  const ua = navigator.userAgent || "";
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "desktop";
}

/** `?app=` is shown as text only: trimmed, control characters stripped, max 40 characters. */
function cleanAppName(raw: string | null): string {
  if (!raw) return "";
  // eslint-disable-next-line no-control-regex
  return raw.replace(/[\u0000-\u001f\u007f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 40);
}

/* ---------- Step illustrations (inline SVG, 160x120, decorative) ---------- */
const OUT = "stroke-muted-foreground";
const Phone = ({ children }: { children?: ReactNode }) => (
  <>
    <rect x="42" y="4" width="76" height="112" rx="12" className={`fill-background ${OUT}`} strokeWidth="1.5" />
    <rect x="70" y="8" width="20" height="4" rx="2" className="fill-muted" />
    {children}
  </>
);
const Hi = ({ cx, cy, r = 10 }: { cx: number; cy: number; r?: number }) => (
  <circle cx={cx} cy={cy} r={r} className="fill-primary/10 stroke-primary" strokeWidth="1.5" />
);
const Row = ({ y, on, w = 56 }: { y: number; on?: boolean; w?: number }) => (
  <>
    <rect x="50" y={y} width="60" height="16" rx="4" className={on ? "fill-primary/10 stroke-primary" : "fill-muted stroke-transparent"} strokeWidth="1.5" />
    <rect x="56" y={y + 6} width={w - 22} height="4" rx="2" className={on ? "fill-primary" : "fill-muted-foreground/40"} />
  </>
);
const ShareGlyph = ({ x, y, on }: { x: number; y: number; on?: boolean }) => (
  <g className={on ? "stroke-primary" : OUT} fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${x} ${y})`}>
    <path d="M-5 -1v7h10v-7" />
    <path d="M0 4v-11M-3 -4l3 -3 3 3" />
  </g>
);
const Dots = ({ x, y, on }: { x: number; y: number; on?: boolean }) => (
  <g className={on ? "fill-primary" : "fill-muted-foreground"}>
    <circle cx={x} cy={y - 4} r="1.4" />
    <circle cx={x} cy={y} r="1.4" />
    <circle cx={x} cy={y + 4} r="1.4" />
  </g>
);

const Art = ({ kind }: { kind: ArtKind }) => {
  let body: ReactNode;
  switch (kind) {
    case "ios-share":
      body = (
        <Phone>
          <rect x="50" y="20" width="60" height="50" rx="4" className="fill-muted" />
          <line x1="42" y1="92" x2="118" y2="92" className="stroke-border" strokeWidth="1" />
          <path d="M56 104l-4 -4 4 -4" fill="none" className={OUT} strokeWidth="1.5" strokeLinecap="round" />
          <Hi cx={80} cy={103} />
          <ShareGlyph x={80} y={102} on />
          <rect x="102" y="98" width="9" height="9" rx="2" fill="none" className={OUT} strokeWidth="1.5" />
        </Phone>
      );
      break;
    case "ios-menu":
      body = (
        <Phone>
          <Row y={22} w={50} />
          <Row y={44} w={56} />
          <Row y={66} on w={60} />
          <rect x="53" y="69" width="10" height="10" rx="2.5" fill="none" className="stroke-primary" strokeWidth="1.5" />
          <path d="M58 71.5v5M55.5 74h5" className="stroke-primary" strokeWidth="1.5" strokeLinecap="round" />
          <Row y={88} w={46} />
        </Phone>
      );
      break;
    case "ios-add":
      body = (
        <Phone>
          <rect x="48" y="20" width="20" height="5" rx="2.5" className="fill-muted-foreground/40" />
          <rect x="88" y="16" width="26" height="13" rx="6.5" className="fill-primary" />
          <rect x="95" y="21.5" width="12" height="3" rx="1.5" className="fill-primary-foreground" />
          <rect x="52" y="44" width="26" height="26" rx="7" className="fill-primary" />
          <rect x="84" y="48" width="26" height="4" rx="2" className="fill-foreground/70" />
          <rect x="84" y="58" width="20" height="3" rx="1.5" className="fill-muted-foreground/40" />
          <rect x="52" y="82" width="58" height="3" rx="1.5" className="fill-muted" />
          <rect x="52" y="90" width="44" height="3" rx="1.5" className="fill-muted" />
          <circle cx="101" cy="22.5" r="14" fill="none" className="stroke-primary" strokeWidth="1.5" />
        </Phone>
      );
      break;
    case "and-menu":
      body = (
        <Phone>
          <rect x="48" y="16" width="64" height="14" rx="7" className="fill-muted" />
          <rect x="56" y="21" width="32" height="4" rx="2" className="fill-muted-foreground/40" />
          <Hi cx={104} cy={23} r={9} />
          <Dots x={104} y={23} on />
          <rect x="48" y="40" width="64" height="48" rx="4" className="fill-muted" />
        </Phone>
      );
      break;
    case "and-install":
      body = (
        <Phone>
          <rect x="52" y="14" width="58" height="92" rx="6" className="fill-background stroke-border" strokeWidth="1" />
          <Row y={20} w={44} />
          <Row y={42} w={50} />
          <Row y={64} on w={58} />
          <Row y={86} w={40} />
        </Phone>
      );
      break;
    case "and-confirm":
      body = (
        <Phone>
          <rect x="42" y="4" width="76" height="112" rx="12" className="fill-foreground/10" />
          <rect x="50" y="38" width="60" height="50" rx="8" className="fill-background stroke-border" strokeWidth="1" />
          <rect x="56" y="46" width="14" height="14" rx="4" className="fill-primary" />
          <rect x="75" y="48" width="28" height="4" rx="2" className="fill-foreground/70" />
          <rect x="75" y="55" width="20" height="3" rx="1.5" className="fill-muted-foreground/40" />
          <rect x="82" y="70" width="22" height="12" rx="6" className="fill-primary" />
          <circle cx="93" cy="76" r="13" fill="none" className="stroke-primary" strokeWidth="1.5" />
        </Phone>
      );
      break;
    case "desk-icon":
      body = (
        <>
          <rect x="10" y="12" width="140" height="96" rx="8" className={`fill-background ${OUT}`} strokeWidth="1.5" />
          <line x1="10" y1="34" x2="150" y2="34" className="stroke-border" strokeWidth="1" />
          <circle cx="22" cy="23" r="2.5" className="fill-muted-foreground/40" />
          <circle cx="31" cy="23" r="2.5" className="fill-muted-foreground/40" />
          <circle cx="40" cy="23" r="2.5" className="fill-muted-foreground/40" />
          <rect x="50" y="17" width="82" height="12" rx="6" className="fill-muted" />
          <Hi cx={124} cy={23} r={9} />
          <rect x="119" y="19.5" width="10" height="7" rx="1.5" fill="none" className="stroke-primary" strokeWidth="1.3" />
          <path d="M124 21v3.4M122.4 23l1.6 1.6 1.6 -1.6" fill="none" className="stroke-primary" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="22" y="46" width="116" height="50" rx="4" className="fill-muted" />
        </>
      );
      break;
    case "desk-confirm":
      body = (
        <>
          <rect x="10" y="12" width="140" height="96" rx="8" className={`fill-background ${OUT}`} strokeWidth="1.5" />
          <line x1="10" y1="34" x2="150" y2="34" className="stroke-border" strokeWidth="1" />
          <rect x="74" y="38" width="68" height="62" rx="8" className="fill-background stroke-border" strokeWidth="1.2" />
          <rect x="82" y="46" width="14" height="14" rx="4" className="fill-primary" />
          <rect x="101" y="48" width="30" height="4" rx="2" className="fill-foreground/70" />
          <rect x="101" y="55" width="22" height="3" rx="1.5" className="fill-muted-foreground/40" />
          <rect x="108" y="80" width="26" height="12" rx="6" className="fill-primary" />
          <rect x="82" y="80" width="22" height="12" rx="6" className="fill-muted" />
          <circle cx="121" cy="86" r="14" fill="none" className="stroke-primary" strokeWidth="1.5" />
        </>
      );
      break;
    case "done":
      body = (
        <Phone>
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => {
              const hit = r === 1 && c === 2;
              return <rect key={`${r}${c}`} x={52 + c * 20} y={24 + r * 22} width="14" height="14" rx="4" className={hit ? "fill-primary" : "fill-muted"} />;
            }),
          )}
          <circle cx="109" cy="53" r="12" fill="none" className="stroke-primary" strokeWidth="1.5" />
          <rect x="52" y="92" width="58" height="16" rx="8" className="fill-muted" />
        </Phone>
      );
      break;
  }
  return (
    <svg viewBox="0 0 160 120" width="160" height="120" aria-hidden="true" focusable="false" className="block h-auto w-full max-w-[160px]">
      {body}
    </svg>
  );
};

/* ---------- Copy (EN + 繁中) ---------- */
type Step = { art: ArtKind; title: Bi; text: Bi };
const GUIDES: Record<Platform, { name: Bi; where: Bi; steps: Step[] }> = {
  ios: {
    name: { en: "iPhone and iPad (Safari)", zh: "iPhone 與 iPad（Safari）" },
    where: { en: "Open the app's web address in Safari.", zh: "先用 Safari 開啟這個 App 的網址。" },
    steps: [
      { art: "ios-share", title: { en: "Tap Share", zh: "點「分享」" }, text: { en: "Tap the Share button, the square with an arrow pointing up, in the bottom bar (on iPad, at the top).", zh: "點下方工具列的「分享」按鈕（方框加向上箭頭；iPad 在畫面上方）。" } },
      { art: "ios-menu", title: { en: "Choose Add to Home Screen", zh: "選「加入主畫面」" }, text: { en: "Scroll the list and tap Add to Home Screen. If you don't see it, scroll to the bottom and tap Edit Actions, or check that you are in Safari.", zh: "在清單中往下捲，點「加入主畫面」。找不到的話，捲到最底看「編輯動作」，或確認你是在 Safari 裡。" } },
      { art: "ios-add", title: { en: "Tap Add", zh: "點「新增」" }, text: { en: "Check the name, then tap Add in the top right corner.", zh: "確認名稱後，點右上角的「新增」。" } },
      { art: "done", title: { en: "Open it from your home screen", zh: "從主畫面打開" }, text: { en: "The new icon sits on your home screen. Tap it and the app opens full screen, with no browser bars.", zh: "主畫面會出現新圖示。點開它，App 會全螢幕開啟，沒有瀏覽器的網址列。" } },
    ],
  },
  android: {
    name: { en: "Android (Chrome)", zh: "Android（Chrome）" },
    where: { en: "Open the app's web address in Chrome.", zh: "先用 Chrome 開啟這個 App 的網址。" },
    steps: [
      { art: "and-menu", title: { en: "Tap the menu", zh: "點右上角選單" }, text: { en: "Tap the three dots in the top right corner of Chrome.", zh: "點 Chrome 右上角的三個點。" } },
      { art: "and-install", title: { en: "Choose Install app", zh: "選「安裝應用程式」" }, text: { en: "Tap Install app. On some phones it reads Add to Home screen.", zh: "點「安裝應用程式」；部分手機顯示為「加到主畫面」。" } },
      { art: "and-confirm", title: { en: "Confirm", zh: "確認" }, text: { en: "Tap Install, then Add if your phone asks about placing the icon.", zh: "點「安裝」；如果手機問要不要放到主畫面，再點「新增」。" } },
      { art: "done", title: { en: "Open it from your home screen", zh: "從主畫面打開" }, text: { en: "Find the icon on your home screen or in the app drawer. It opens full screen like any other app.", zh: "在主畫面或應用程式清單找到圖示，點開後會像一般 App 一樣全螢幕開啟。" } },
    ],
  },
  desktop: {
    name: { en: "Computer (Chrome or Edge)", zh: "電腦（Chrome 或 Edge）" },
    where: { en: "Open the app's web address in Chrome or Edge.", zh: "先用 Chrome 或 Edge 開啟這個 App 的網址。" },
    steps: [
      { art: "desk-icon", title: { en: "Click the install icon", zh: "點網址列的安裝圖示" }, text: { en: "Look at the right end of the address bar for a small monitor with a down arrow, and click it. If you don't see it, open the browser menu and choose Install or Save and share.", zh: "看網址列最右邊，有一個螢幕加向下箭頭的小圖示，點它。沒看到的話，打開瀏覽器選單，找「安裝」或「儲存並分享」。" } },
      { art: "desk-confirm", title: { en: "Click Install", zh: "點「安裝」" }, text: { en: "Confirm in the small window that appears. The app opens in its own window.", zh: "在跳出的小視窗按「安裝」，App 會在自己的視窗中開啟。" } },
    ],
  },
};
const ORDER: Platform[] = ["ios", "android", "desktop"];

const FAQ: { q: Bi; a: Bi }[] = [
  {
    q: { en: "I can't find the option", zh: "找不到這個選項" },
    a: { en: "Use Safari on iPhone and iPad, and Chrome on Android. If you opened the link inside Facebook, Instagram, LINE or WeChat, open the menu there and choose Open in browser first.", zh: "iPhone 與 iPad 請用 Safari，Android 請用 Chrome。如果你是在 Facebook、Instagram、LINE 或微信裡點開連結，請先從該 App 的選單選「用瀏覽器開啟」。" },
  },
  {
    q: { en: "Does it cost anything or need the App Store?", zh: "要付費或透過 App Store 嗎？" },
    a: { en: "No. The app is a website you save to your home screen, so there is no store download and no extra fee. It updates itself.", zh: "不用。這個 App 是你存到主畫面的網站，不需要從商店下載，也沒有額外費用，更新會自動完成。" },
  },
  {
    q: { en: "How do I remove it?", zh: "怎麼移除？" },
    a: { en: "Press and hold the icon, then choose Remove (iPhone) or Uninstall (Android). Your account and data are not deleted.", zh: "長按圖示，選「移除」（iPhone）或「解除安裝」（Android）。你的帳號與資料不會被刪除。" },
  },
];

const Install = () => {
  const { lang } = useLang();
  const t = (x: Bi) => (lang === "zh" ? x.zh : x.en);
  const [params] = useSearchParams();
  const app = cleanAppName(params.get("app"));
  const [mine, setMine] = useState<Platform>("ios");
  const [known, setKnown] = useState(false);

  useEffect(() => {
    setMine(detectPlatform());
    setKnown(true);
  }, []);

  const order = known ? [mine, ...ORDER.filter((p) => p !== mine)] : ORDER;

  const title = app
    ? lang === "zh" ? `把「${app}」加到主畫面` : `Add ${app} to your home screen`
    : lang === "zh" ? "把 App 加到主畫面" : "Add the app to your home screen";

  return (
    <div className="site-page site-page-install">
      <section className="site-page-hero isolate section-border relative overflow-hidden">
        <div className="section-container py-16 md:py-24">
          <h1 className="text-4xl md:text-5xl font-bold">{title}</h1>
          <p className="mt-4 max-w-2xl">
            {lang === "zh"
              ? "不用下載、不用經過 App Store。加到主畫面後，它會像一般 App 一樣全螢幕開啟。大約 20 秒。"
              : "No download and no App Store. Once it is on your home screen, it opens full screen like any other app. It takes about 20 seconds."}
          </p>
        </div>
      </section>

      <section>
        <div className="section-container section-padding">
          <div className="max-w-4xl space-y-14">
            {order.map((p, idx) => {
              const g = GUIDES[p];
              const first = known && idx === 0;
              return (
                <div key={p} id={p} className="scroll-mt-28">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="!text-2xl md:!text-3xl !leading-snug font-bold text-foreground">{t(g.name)}</h2>
                    {first && (
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                        {lang === "zh" ? "你的裝置" : "Your device"}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-muted-foreground">{t(g.where)}</p>
                  <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                    {g.steps.map((s, i) => (
                      <li key={s.title.en} className="site-page-card flex items-start gap-4 p-5">
                        <div className="w-[104px] shrink-0 sm:w-[128px]">
                          <Art kind={s.art} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-primary">{lang === "zh" ? `步驟 ${i + 1}` : `Step ${i + 1}`}</p>
                          <h3 className="!text-lg !leading-snug text-foreground">{t(s.title)}</h3>
                          <p className="mt-1 text-[15px] text-muted-foreground">{t(s.text)}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section>
        <div className="section-container section-padding">
          <div className="max-w-3xl">
            <h2 className="!text-2xl md:!text-3xl !leading-snug font-bold text-foreground">{lang === "zh" ? "常見問題" : "Common questions"}</h2>
            <div className="mt-6 space-y-6">
              {FAQ.map((f) => (
                <div key={f.q.en}>
                  <h3 className="text-foreground">{t(f.q)}</h3>
                  <p className="mt-1 text-muted-foreground">{t(f.a)}</p>
                </div>
              ))}
            </div>
            <p className="mt-10 text-muted-foreground">
              {lang === "zh" ? "還是卡住？請來信：" : "Still stuck? Email "}
              <a href="mailto:support@bluluma.com" className="text-foreground underline">support@bluluma.com</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Install;
