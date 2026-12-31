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

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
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
      res = await env.ASSETS.fetch(new Request(new URL(page, url), request));
    }
    if (/\.(workers|designpreview)\.dev$/.test(url.hostname)) {
      res = new Response(res.body, res);
      res.headers.set("X-Robots-Tag", "noindex, nofollow");
    }
    return res;
  },
};
