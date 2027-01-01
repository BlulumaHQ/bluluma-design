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
      text: `名字：${s(f.name, 120)}\nEmail：${email}\n\n${s(f.message, 5000)}\n\n直接回這封信就會寄給對方。系統沒有自動回信。`,
    }),
  });
  if (!res.ok) console.error("avatar lead email failed", res.status, await res.text());
  const id = res.ok ? (await res.json()).id : null;
  return Response.json({ ok: res.ok, id }, { status: res.ok ? 200 : 502 });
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
