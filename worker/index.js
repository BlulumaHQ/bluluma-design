// Cloudflare Worker for bluluma.com: contact form, www redirect, app fallbacks, noindex on temporary hosts.
// The form code is the same file Netlify uses, so there is only one version to maintain.
import contact from "../netlify/functions/contact.mts";

/** Static assets answer a Range request with the whole file (200). iPhone Safari needs a 206 to play video, and seeking needs it everywhere. */
async function withRange(request, res) {
  const headers = new Headers(res.headers);
  headers.set("Accept-Ranges", "bytes");
  const m = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range") || "");
  if (request.method !== "GET" || !m || (!m[1] && !m[2])) return new Response(res.body, { status: 200, headers });
  const file = await res.arrayBuffer();
  const size = file.byteLength;
  const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
  const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  if (start >= size || start > end) {
    headers.set("Content-Range", `bytes */${size}`);
    headers.delete("Content-Length");
    return new Response(null, { status: 416, headers });
  }
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(file.slice(start, end + 1), { status: 206, headers });
}

/** Sign-ups from avatar.bluluma.com. Only that Worker can call this (service binding), because no public address has this host name. */
async function avatarLead(request, env) {
  const f = await request.json();
  const s = (v, n) => String(v ?? "").slice(0, n);
  const email = s(f.email, 200);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Bluluma Avatar <noreply@send.bluluma.com>",
      to: ["sony@bluluma.com"],
      reply_to: email,
      subject: `Bluluma Avatar 新登記：${s(f.name, 80).replace(/\s+/g, " ")}`,
      text: `名字：${s(f.name, 120)}\nEmail：${email}\n\n${s(f.message, 5000)}\n\n直接回這封信就會寄給對方。系統已自動寄一封「收到了」給對方（同一個 email 24 小時只寄一次，一天最多 40 封）。`,
    }),
  });
  if (!res.ok) console.error("avatar lead email failed", res.status, await res.text());
  const id = res.ok ? (await res.json()).id : null;
  // The first reply must never change what the form sees.
  try { await avatarFirstReply(env, email, s(f.name, 120), /Page: \/en(\/|$)/m.test(s(f.message, 5000))); }
  catch (e) { console.error("avatar first reply failed", String(e)); }
  return Response.json({ ok: res.ok, id }, { status: res.ok ? 200 : 502 });
}

const AVATAR_DAILY_CAP = 40;
/** The form is public: a "name" with a link or odd characters is left out of the reply. */
function safeName(v) {
  const t = String(v ?? "").replace(/\s+/g, " ").trim();
  return t && t.length <= 30 && /^[\p{L}\p{M}' .-]+$/u.test(t) && !/\.\S/.test(t) ? t : "";
}
function avatarReplyMail(name, en) {
  const n = safeName(name);
  return en
    ? { subject: "We got your message — Bluluma Avatar", text:
`Hi${n ? ` ${n}` : ""},

Thanks for getting in touch about an AI brand ambassador or mascot. We got your message and will reply within one business day.

If you have a logo, photos or a link to your business, just reply to this email.

Bluluma Design
Vancouver, BC, Canada
https://avatar.bluluma.com/en/
` }
    : { subject: "收到你的登記了｜Bluluma Avatar", text:
`${n ? `${n}，` : ""}你好，

謝謝你詢問 AI 品牌代言人／吉祥物設計。你的登記我們收到了，一個工作天內會回覆你。

有 logo、照片或公司網站想先給我們看，直接回這封信就可以。

Bluluma Design
加拿大溫哥華
https://avatar.bluluma.com/
` };
}
/** One reply per address per 24 h (Resend idempotency key, plus KV when bound) and at most 40 a day. */
async function avatarFirstReply(env, email, name, en) {
  if (!env.RESEND_API_KEY || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return;
  const addr = email.trim().toLowerCase();
  const hash = [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(addr)))].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
  const kv = env.LEADS;
  if (kv) {
    if (await kv.get(`avatar-sent:${hash}`)) return;
    const capKey = `avatar-cap:${new Date().toISOString().slice(0, 10)}`;
    const n = Number((await kv.get(capKey)) || 0);
    if (n >= AVATAR_DAILY_CAP) return console.error("avatar first reply: daily cap reached");
    await kv.put(capKey, String(n + 1), { expirationTtl: 2 * 86400 });
    await kv.put(`avatar-sent:${hash}`, "1", { expirationTtl: 86400 });
  }
  const m = avatarReplyMail(name, en);
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json", "Idempotency-Key": `avatar-reply-${hash}` },
    body: JSON.stringify({ from: "Bluluma Avatar <noreply@send.bluluma.com>", to: [addr], reply_to: "sony@bluluma.com", subject: m.subject, text: m.text }),
  });
  if (!r.ok) console.error("avatar first reply email failed", r.status, await r.text());
}


/** Basic security headers on every response. Only our own pages may put this site in a frame. */
const SECURITY = {
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Content-Security-Policy": "frame-ancestors 'self' https://*.bluluma.com",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

/** Pages that exist only in the React app (projects added to the CMS after the last build, redirects). Anything else is a real 404. */
const CLIENT_ROUTE = /^(\/zh|\/zh-cn)?\/(work|portfolio|case-study|start|contact|thank-you|realtor|dentist|insights\/industry|services\/digital-marketing)(\/|$)/;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "avatar-lead.internal") return request.method === "POST" ? avatarLead(request, env) : new Response(null, { status: 405 });
    if (url.hostname === "www.bluluma.com") return Response.redirect("https://bluluma.com" + url.pathname + url.search, 301);
    if (url.pathname === "/.netlify/functions/contact") {
      globalThis.Netlify = { env: { get: (k) => env[k] } };
      return contact(request);
    }
    if (url.hostname === "bluluma.com" && url.protocol === "http:") return Response.redirect("https://bluluma.com" + url.pathname + url.search, 301);
    let res = await env.ASSETS.fetch(request);
    if (res.status === 200 && url.pathname.startsWith("/video/") && url.pathname.endsWith(".mp4")) res = await withRange(request, res);
    // Old /zh-hant/ addresses without their own rule in public/_redirects.
    // As a catch-all there, Cloudflare let it win over the specific /zh-hant/ rules.
    if (res.status === 404 && url.pathname.startsWith("/zh-hant/")) return Response.redirect(url.origin + "/zh", 301);
    if (res.status === 404 && (request.method === "GET" || request.method === "HEAD")) {
      const page = /^\/zh-cn(\/|$)/.test(url.pathname) ? "/zh-cn" : /^\/zh(\/|$)/.test(url.pathname) ? "/zh" : "/";
      const shell = await env.ASSETS.fetch(new Request(new URL(page, url), request));
      res = new Response(shell.body, { status: CLIENT_ROUTE.test(url.pathname) ? 200 : 404, headers: shell.headers });
    }
    res = new Response(res.body, res);
    for (const [k, v] of Object.entries(SECURITY)) res.headers.set(k, v);
    if (/\.(workers|designpreview)\.dev$/.test(url.hostname)) {
      res.headers.set("X-Robots-Tag", "noindex, nofollow");
    }
    return res;
  },
};
