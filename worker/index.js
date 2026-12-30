// Cloudflare Worker for bluluma.com: contact form, www redirect, app fallbacks, noindex on temporary hosts.
// The form code is the same file Netlify uses, so there is only one version to maintain.
import contact from "../netlify/functions/contact.mts";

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
