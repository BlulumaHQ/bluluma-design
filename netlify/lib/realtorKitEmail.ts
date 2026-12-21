// Day-0 "here is your kit" email. Nothing here runs unless REALTOR_KIT_SEND_ENABLED is exactly "true".
// Env vars for sending: REALTOR_KIT_SEND_ENABLED, REALTOR_KIT_PDF_URL, RESEND_API_KEY.
// Copy: Drive "11/30 Realtor 小幫手包｜T3 跟進 Email 第 0/3/7 天" (day 0). Days 3 and 7 are not built.
import { REALTOR_KIT } from "../../src/lib/realtorKit";
import { env, leads, type Lead } from "./realtorKitStore";

const FROM = "Sony at Bluluma <kit@send.bluluma.com>";

export const sendingEnabled = () => env("REALTOR_KIT_SEND_ENABLED") === "true";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function buildKitEmail(lead: Lead, name: string, zh: boolean, pdfUrl: string) {
  const prefix = zh ? "/zh" : "";
  const unsubscribePage = `${REALTOR_KIT.siteUrl}${prefix}/realtor-kit/unsubscribe#token=${lead.unsubscribe_token}`;
  const oneClick = `${REALTOR_KIT.siteUrl}/.netlify/functions/realtor-kit-unsubscribe?token=${lead.unsubscribe_token}`;
  const subscribed = lead.consent_given && !lead.unsubscribed_at;

  const body = zh
    ? [
        `${name} 你好，`,
        "謝謝你索取小幫手包。下載連結在這裡：",
        pdfUrl,
        "裡面有十個你每週都會寫的內容的 prompt，例如 listing 文案、開放日邀請和跟進訊息，每個都附範例。",
        "開始的方法：\n1. 先挑一個 prompt，listing 文案很適合第一次試。\n2. 把 [括號] 換成你自己查證過的事實。\n3. 貼到 Claude、ChatGPT 或 Gemini。\n4. 讀過草稿，查證每個事實，再改成你自己的口吻。",
        "三個習慣請保持：事實自己查證、客戶個資不要貼進 AI、修過的照片要標示。",
        "有問題直接回覆這封信，每一封我都會看。",
        "Sony\nBluluma Design",
      ]
    : [
        `Hi ${name},`,
        "Thank you for asking for the kit. Here is the download link:",
        pdfUrl,
        "It has ten prompts for the writing you do every week, such as listing descriptions, open house invitations and follow-ups. Each one has an example.",
        "How to start:\n1. Pick one prompt. The listing description is a good first try.\n2. Replace the [brackets] with your own verified facts.\n3. Paste it into Claude, ChatGPT or Gemini.\n4. Read the draft, check every fact, then make it sound like you.",
        "Three habits to keep: verify facts yourself, never paste client personal details into an AI tool, and label any edited photos.",
        "If you have a question, just reply to this email. I read every reply.",
        "Sony\nBluluma Design",
      ];

  const footer = [
    `Bluluma Design, ${REALTOR_KIT.mailingAddress}, ${REALTOR_KIT.contactEmail}, bluluma.com`,
    subscribed
      ? `${zh ? "取消訂閱：" : "Unsubscribe: "}${unsubscribePage}`
      : zh
        ? "這是你索取小幫手包的一次性信件，你沒有加入任何郵寄名單。"
        : "This is a one-time email with the kit you asked for. You are not on a mailing list.",
  ];

  const text = [...body, "--", ...footer].join("\n\n");
  const paragraph = (s: string) =>
    `<p style="margin:0 0 14px">${esc(s).replace(/https:\/\/[^\s<]+/g, (u) => `<a href="${u}">${u}</a>`).replace(/\n/g, "<br>")}</p>`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#222;max-width:560px">${body.map(paragraph).join("")}<hr style="border:0;border-top:1px solid #ddd;margin:24px 0"><div style="font-size:12px;color:#666">${footer.map(paragraph).join("")}</div></div>`;

  return {
    from: FROM,
    to: [lead.email],
    reply_to: REALTOR_KIT.contactEmail,
    subject: zh ? "你的 Realtor AI 小幫手包" : "Your Realtor AI Starter Kit",
    text,
    html,
    ...(subscribed
      ? {
          headers: {
            "List-Unsubscribe": `<${oneClick}>, <mailto:${REALTOR_KIT.contactEmail}?subject=unsubscribe>`,
            "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
          },
        }
      : {}),
  };
}

/** true = the kit has gone to this address (now or earlier). One day-0 email per address. */
export async function sendKit(lead: Lead, name: string, zh: boolean): Promise<boolean> {
  if (!sendingEnabled()) return false;
  if (lead.email_0_sent_at) return true;
  const key = env("RESEND_API_KEY");
  const pdfUrl = env("REALTOR_KIT_PDF_URL");
  if (!key || !pdfUrl?.startsWith("https://")) {
    console.error("realtor-kit: sending is on but RESEND_API_KEY or REALTOR_KIT_PDF_URL is missing; nothing sent");
    return false;
  }
  // Claim the row first so two submissions at once cannot send twice.
  const claimed = await leads("PATCH", { id: `eq.${lead.id}`, email_0_sent_at: "is.null" }, { email_0_sent_at: new Date().toISOString() });
  if (!claimed.length) return true;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(buildKitEmail(lead, name, zh, pdfUrl)),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`resend_${res.status}`);
    return true;
  } catch (err) {
    await leads("PATCH", { id: `eq.${lead.id}` }, { email_0_sent_at: null });
    throw err;
  }
}
