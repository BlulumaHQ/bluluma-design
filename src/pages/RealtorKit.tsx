import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { useDocumentMeta } from "@/lib/useDocumentMeta";
import { REALTOR_KIT } from "@/lib/realtorKit";

type Bi = { en: string; zh: string };

const COPY = {
  title: { en: "Free AI Prompts for BC Realtors | Bluluma", zh: "BC 地產經紀免費 AI Prompt｜Bluluma" },
  description: {
    en: "Ten ready-to-use AI prompts for BC realtors, with examples and compliance reminders. Free PDF in English and Chinese.",
    zh: "十個 BC 地產經紀可直接使用的 AI prompt，附範例與合規提醒。免費 PDF，中英文版。",
  },
  eyebrow: { en: "Free kit for BC realtors", zh: "BC 地產經紀免費小幫手包" },
  h1: { en: "10 AI prompts for BC realtors", zh: "給 BC 地產經紀的 10 個 AI prompt" },
  sub: {
    en: "Listing copy, open house invitations, follow-ups and market updates. Ready to paste, with examples, in English and Chinese.",
    zh: "Listing 文案、開放日邀請、跟進訊息、市場更新。直接貼上就能用，附範例，中英文都有。",
  },
  cta: { en: "Send me the free kit", zh: "寄給我免費小幫手包" },
  trust: {
    en: "Written with BCFSA advertising rules in mind. Free PDF, no card needed.",
    zh: "撰寫時已考慮 BCFSA 的廣告規定。免費 PDF，不需要信用卡。",
  },
  facts: [
    { en: "10 prompts", zh: "10 個 prompt" },
    { en: "English + 中文", zh: "英文 + 中文" },
    { en: "Free PDF", zh: "免費 PDF" },
  ] as Bi[],
  benefitsH: { en: "What you get", zh: "你會得到什麼" },
  benefits: [
    {
      h: { en: "Save writing time", zh: "省下寫字的時間" },
      p: {
        en: "Ten prompts for the messages you write every week, each with a sample input and output.",
        zh: "十個每週都會寫的訊息，每個都附範例輸入與輸出。",
      },
    },
    {
      h: { en: "Stay careful", zh: "保持謹慎" },
      p: {
        en: "Every prompt reminds you to verify facts, keep client details out of AI tools, and label edited images.",
        zh: "每個 prompt 都提醒你查證事實、不要把客戶資料貼進 AI、修過的圖要標示。",
      },
    },
    {
      h: { en: "Use it your way", zh: "照你的方式用" },
      p: {
        en: "English and Chinese versions side by side, so you can write for your own clients.",
        zh: "中英文並列，方便你寫給自己的客戶。",
      },
    },
  ],
  insideH: { en: "What is inside", zh: "內容" },
  inside: [
    { en: "Listing description", zh: "Listing 文案" },
    { en: "Open house invitation", zh: "開放日邀請" },
    { en: "Open house follow-up", zh: "開放日後跟進" },
    { en: "Past inquiry check-in", zh: "舊詢問再聯絡" },
    { en: "Monthly market update", zh: "每月市場更新" },
    { en: "New listing post", zh: "新上市貼文" },
    { en: "Just sold post", zh: "成交貼文" },
    { en: "Buyer question reply", zh: "買家問題回覆" },
    { en: "Seller consultation follow-up", zh: "賣家面談後跟進" },
    { en: "Photo captions with edit notes", zh: "照片說明與修圖標示" },
  ] as Bi[],
  insideNote: { en: "Plus a short guide on how to use them.", zh: "另附簡短使用說明。" },
  formH: { en: "Where should we send it?", zh: "要寄到哪裡？" },
  name: { en: "Name", zh: "姓名" },
  email: { en: "Email", zh: "Email" },
  brokerage: { en: "Brokerage", zh: "所屬公司" },
  consent: REALTOR_KIT.consentText,
  errName: { en: "Please enter your name", zh: "請輸入你的姓名" },
  errEmail: { en: "Please enter a valid email", zh: "請輸入有效的 email" },
  errBrokerage: { en: "Please enter your brokerage", zh: "請輸入你所屬的公司" },
  errConsent: { en: "Please tick the box to get the kit", zh: "請勾選同意才能寄送小幫手包" },
  sending: { en: "Sending...", zh: "傳送中…" },
  failed: {
    en: "That did not go through. Please try again later or write to",
    zh: "這次沒有送出。請稍後再試，或寫信到",
  },
  privacy: { en: "Privacy policy", zh: "隱私權政策" },
  pendingH: { en: "Preview only: not connected yet", zh: "預覽版：尚未接上" },
  pendingP: {
    en: "Your entries passed the checks, but the form is not connected yet. Nothing was saved and no email was sent.",
    zh: "你填的內容通過了檢查，但表單還沒有接上。沒有任何資料被儲存，也沒有寄出任何信。",
  },
  pendingBack: { en: "Edit my entries", zh: "回去修改" },
  savedH: { en: "We have your request", zh: "已收到你的申請" },
  savedP: {
    en: "Your details are saved, but the kit is not being emailed yet. No email has been sent. Questions:",
    zh: "你的資料已記錄，但小幫手包目前還沒有開放自動寄送，尚未寄出任何 email。有問題請寫信到",
  },
  doneH: { en: "Check your inbox", zh: "請查看收件匣" },
  doneP: {
    en: "The kit is on its way from Bluluma. If you do not see it in a few minutes, look in Promotions or Spam. Questions:",
    zh: "小幫手包已從 Bluluma 寄出。幾分鐘內沒看到，請檢查「促銷」或垃圾郵件匣。有問題請寫信到",
  },
  faqH: { en: "Questions", zh: "常見問題" },
  faq: [
    {
      q: { en: "Is it really free?", zh: "真的免費嗎？" },
      a: { en: "Yes. You get the PDF by email. There is nothing to buy.", zh: "是的。PDF 會寄到你的 email，不需要購買任何東西。" },
    },
    {
      q: { en: "Which AI tool do I need?", zh: "我需要哪一種 AI 工具？" },
      a: { en: "Any of them: Claude, ChatGPT or Gemini. The prompts are plain text.", zh: "都可以：Claude、ChatGPT 或 Gemini。Prompt 是純文字。" },
    },
    {
      q: { en: "Can I just copy the output and publish it?", zh: "輸出可以直接複製發布嗎？" },
      a: {
        en: "No. Read it, verify every fact against your own documents, and follow your brokerage's advertising policy. The kit is a writing aid, not legal or compliance advice.",
        zh: "不行。請先閱讀，對照自己的文件查證每個事實，並遵守所屬公司的廣告政策。小幫手包是寫作輔助，不是法律或合規建議。",
      },
    },
    {
      q: { en: "What will you do with my email?", zh: "你們會怎麼用我的 email？" },
      a: {
        en: "Send you the kit, then a few short emails over about a week with tips and a note about Bluluma's tools. You can unsubscribe in one click at any time.",
        zh: "先寄小幫手包，之後約一週內寄幾封簡短的 email，內容是使用技巧和 Bluluma 工具的介紹。隨時可以一鍵取消訂閱。",
      },
    },
    {
      q: { en: "Who made this?", zh: "這是誰做的？" },
      a: {
        en: "Bluluma Design, a Vancouver studio that builds websites and AI tools for small businesses and realtors.",
        zh: "Bluluma Design，溫哥華的設計工作室，為小型企業與地產經紀做網站和 AI 工具。",
      },
    },
  ],
  hvLabel: { en: "Also from Bluluma", zh: "Bluluma 的另一個工具" },
  hvH: { en: "Housvis: notes and follow-ups without the typing", zh: "Housvis：不用打字的客戶記錄與跟進" },
  hvP: {
    en: "Housvis is an AI assistant for BC realtors, now in beta. After a showing or a call, tap the mic and talk. It files the note to the right client and sets tomorrow's follow-up. Drafts come in English, Chinese or Korean, and it opens your own text or email so you press send.",
    zh: "Housvis 是給 BC 地產經紀用的 AI 助理，目前為 beta 版。看完房或講完電話，點一下麥克風說出來，它會把內容記到對的客戶檔案，並排好隔天的跟進。草稿有英文、中文、韓文，並會開啟你自己的簡訊或 email，由你按下送出。",
  },
  hvCta: { en: "Learn about Housvis", zh: "了解 Housvis" },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const inputClass =
  "w-full border border-border px-4 py-3 text-base bg-background text-foreground rounded-lg focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground aria-[invalid=true]:border-destructive";

type Errors = Partial<Record<"name" | "email" | "brokerage" | "consent", string>>;
type Phase = "form" | "pending" | "saved" | "done";

const RealtorKit = () => {
  const { lang, variant } = useLang();
  const zh = lang === "zh";
  const tx = (b: Bi) => (zh ? b.zh : b.en);

  useDocumentMeta({ title: tx(COPY.title), description: tx(COPY.description) });

  const [errors, setErrors] = useState<Errors>({});
  const [phase, setPhase] = useState<Phase>("form");
  const [submitting, setSubmitting] = useState(false);
  const [sendError, setSendError] = useState(false);
  const [loadedAt] = useState(() => String(Date.now()));

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSendError(false);
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const brokerage = String(fd.get("brokerage") ?? "").trim();
    const consent = fd.get("casl_consent") === "yes";
    const next: Errors = {};
    if (!name) next.name = tx(COPY.errName);
    if (!EMAIL_RE.test(email)) next.email = tx(COPY.errEmail);
    if (!brokerage) next.brokerage = tx(COPY.errBrokerage);
    if (!consent && REALTOR_KIT.consentRequired) next.consent = tx(COPY.errConsent);
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${first === "consent" ? "casl_consent" : first}"]`)?.focus();
      return;
    }
    setSubmitting(true);
    try {
      fd.set("consent_text_version", REALTOR_KIT.consentTextVersion);
      fd.set("consent_language", variant);
      const res = await fetch("/.netlify/functions/realtor-kit", { method: "POST", body: fd, headers: { Accept: "application/json" } });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok) setPhase(data.sent ? "done" : "saved");
      // No backend on this host, or storage not set up yet: say so, nothing was saved.
      else if (res.status === 404 || res.status === 503) setPhase("pending");
      else setSendError(true);
    } catch {
      setSendError(true);
    }
    setSubmitting(false);
  };

  const fieldErr = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`rk-${k}-err`} role="alert" className="mt-1.5">
        {errors[k]}
      </p>
    ) : null;

  return (
    <div className="site-page site-page-realtor-kit">
      {/* Hero + form */}
      <section className="site-page-hero section-dark section-border relative overflow-hidden">
        <div className="section-container relative z-10 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-start py-12 md:py-16">
          <div className="lg:pt-6">
            <p className="text-label mb-4">{tx(COPY.eyebrow)}</p>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.08]">{tx(COPY.h1)}</h1>
            <p className="mt-6 text-lg max-w-xl leading-relaxed">{tx(COPY.sub)}</p>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold" style={{ color: "hsl(var(--dark-fg))" }}>
              {COPY.facts.map((f) => (
                <li key={f.en} className="flex items-center gap-2">
                  <Check size={16} strokeWidth={2.6} aria-hidden="true" style={{ color: "hsl(var(--cta))" }} />
                  {tx(f)}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-base max-w-xl">{tx(COPY.trust)}</p>
            <a href="#kit-form" className="mt-8 inline-flex lg:hidden items-center gap-2 site-button text-sm font-semibold">
              {tx(COPY.cta)}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div id="kit-form" className="rk-card scroll-mt-24 rounded-2xl bg-background text-foreground p-6 md:p-8 shadow-xl">
            {phase === "form" && (
              <form onSubmit={onSubmit} noValidate>
                <h2 className="text-2xl font-extrabold mb-5">{tx(COPY.formH)}</h2>
                <input type="hidden" name="source" value="bluluma realtor-kit" />
                <input type="hidden" name="_t" value={loadedAt} />
                <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}>
                  <label htmlFor="rk-hp">Leave this field empty</label>
                  <input type="text" id="rk-hp" name="website_hp" tabIndex={-1} autoComplete="off" defaultValue="" />
                </div>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="rk-name" className="text-sm font-medium block mb-1.5">{tx(COPY.name)} *</label>
                    <input id="rk-name" name="name" type="text" autoComplete="name" maxLength={100} className={inputClass}
                      aria-invalid={!!errors.name} aria-describedby={errors.name ? "rk-name-err" : undefined} />
                    {fieldErr("name")}
                  </div>
                  <div>
                    <label htmlFor="rk-email" className="text-sm font-medium block mb-1.5">{tx(COPY.email)} *</label>
                    <input id="rk-email" name="email" type="email" autoComplete="email" maxLength={255} className={inputClass}
                      aria-invalid={!!errors.email} aria-describedby={errors.email ? "rk-email-err" : undefined} />
                    {fieldErr("email")}
                  </div>
                  <div>
                    <label htmlFor="rk-brokerage" className="text-sm font-medium block mb-1.5">{tx(COPY.brokerage)} *</label>
                    <input id="rk-brokerage" name="brokerage" type="text" autoComplete="organization" maxLength={150} className={inputClass}
                      aria-invalid={!!errors.brokerage} aria-describedby={errors.brokerage ? "rk-brokerage-err" : undefined} />
                    {fieldErr("brokerage")}
                  </div>
                  <div>
                    <label htmlFor="rk-consent" className="flex items-start gap-3 text-sm leading-relaxed cursor-pointer">
                      <input id="rk-consent" name="casl_consent" type="checkbox" value="yes"
                        className="mt-1 h-5 w-5 shrink-0 accent-[hsl(var(--primary))]"
                        aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "rk-consent-err" : undefined} />
                      <span>{tx(COPY.consent)}</span>
                    </label>
                    {fieldErr("consent")}
                  </div>
                </div>
                <Button variant="ghost" type="submit" disabled={submitting} className="mt-6 w-full site-button text-base font-semibold disabled:opacity-50">
                  {submitting ? tx(COPY.sending) : tx(COPY.cta)}
                </Button>
                {sendError && (
                  <p role="alert" className="mt-3">
                    {tx(COPY.failed)} <a className="underline" href={`mailto:${REALTOR_KIT.contactEmail}`}>{REALTOR_KIT.contactEmail}</a>
                  </p>
                )}
                <p className="rk-small mt-4 leading-relaxed">
                  Bluluma Design, {REALTOR_KIT.mailingAddress}, <a className="underline" href={`mailto:${REALTOR_KIT.contactEmail}`}>{REALTOR_KIT.contactEmail}</a>.{" "}
                  <Link to="/privacy" className="underline">{tx(COPY.privacy)}</Link>
                </p>
              </form>
            )}
            {phase === "pending" && (
              <div role="status">
                <h2 className="text-2xl font-extrabold mb-3">{tx(COPY.pendingH)}</h2>
                <p className="leading-relaxed">{tx(COPY.pendingP)}</p>
                <Button variant="ghost" type="button" onClick={() => setPhase("form")} className="mt-6 site-button text-sm font-semibold">
                  {tx(COPY.pendingBack)}
                </Button>
              </div>
            )}
            {phase === "saved" && (
              <div role="status">
                <h2 className="text-2xl font-extrabold mb-3">{tx(COPY.savedH)}</h2>
                <p className="leading-relaxed">
                  {tx(COPY.savedP)} <a className="underline" href={`mailto:${REALTOR_KIT.contactEmail}`}>{REALTOR_KIT.contactEmail}</a>
                </p>
              </div>
            )}
            {phase === "done" && (
              <div role="status">
                <h2 className="text-2xl font-extrabold mb-3">{tx(COPY.doneH)}</h2>
                <p className="leading-relaxed">
                  {tx(COPY.doneP)} <a className="underline" href={`mailto:${REALTOR_KIT.contactEmail}`}>{REALTOR_KIT.contactEmail}</a>
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section>
        <div className="section-container section-padding">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-10 max-w-2xl">{tx(COPY.benefitsH)}</h2>
          <ol className="divide-y divide-border border-y border-border">
            {COPY.benefits.map((b, i) => (
              <li key={b.h.en} className="grid grid-cols-[48px_1fr] md:grid-cols-[72px_minmax(0,320px)_1fr] gap-x-4 gap-y-1 py-6 md:py-8 items-baseline">
                <span className="home-step-number">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-bold">{tx(b.h)}</h3>
                <p className="col-start-2 md:col-start-3 text-base text-muted-foreground leading-relaxed">{tx(b.p)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What is inside */}
      <section>
        <div className="section-container section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold">{tx(COPY.insideH)}</h2>
              <p className="mt-4 text-muted-foreground">{tx(COPY.insideNote)}</p>
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
              {COPY.inside.map((it, i) => (
                <li key={it.en} className="flex items-baseline gap-4 border-b border-border py-3.5">
                  <span className="text-sm font-bold tabular-nums text-primary w-6 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-base font-medium">{tx(it)}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <div className="section-container section-padding">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-8">{tx(COPY.faqH)}</h2>
          <div className="max-w-3xl divide-y divide-border border-y border-border">
            {COPY.faq.map((f) => (
              <details key={f.q.en} className="group py-4">
                <summary className="flex min-h-[44px] cursor-pointer items-center justify-between gap-4 text-lg font-bold list-none [&::-webkit-details-marker]:hidden">
                  {tx(f.q)}
                  <span aria-hidden="true" className="text-2xl leading-none text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2 pb-2 text-base text-muted-foreground leading-relaxed">{tx(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Housvis */}
      <section className="site-page-cta section-dark relative overflow-hidden">
        <div className="section-container py-14 md:py-20 relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-center">
          <div className="max-w-3xl">
            <p className="text-label mb-3">{tx(COPY.hvLabel)}</p>
            <h2 className="text-2xl md:text-4xl font-extrabold leading-tight">{tx(COPY.hvH)}</h2>
            <p className="mt-5 text-lg leading-relaxed">{tx(COPY.hvP)}</p>
          </div>
          <a href={REALTOR_KIT.housvisUrl} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 site-button site-button-light text-sm font-semibold">
            {tx(COPY.hvCta)}
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default RealtorKit;
