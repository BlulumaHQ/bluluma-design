// node static-pages/trades/build.mjs → writes public/trades/<slug>/index.html (EN) and public/zh/trades/<slug>/index.html (繁中). No dependencies.
// Only Crew Clock may be called live; everything else stays "coming soon" until Sony confirms.
import { mkdirSync, writeFileSync } from "node:fs"; import { dirname, join } from "node:path"; import { fileURLToPath } from "node:url";
import { trades } from "./data.mjs"; import { art, signature } from "./art.mjs";
const OUT = join(dirname(fileURLToPath(import.meta.url)), "../../public");
const esc = s => s.replace(/<[^>]+>/g,"").replace(/&(?!amp;)/g,"&amp;").replace(/"/g,"&quot;");
const slugs = Object.keys(trades), SITE = "https://bluluma.com";
const SOC = [["Instagram","https://www.instagram.com/bluluma.ai/"],["Facebook","https://www.facebook.com/1455466597651994"],["LinkedIn","https://www.linkedin.com/in/sony-lin-5b498a234/"],["YouTube","https://www.youtube.com/@blulumadesign"]];
for (const lang of [0,1]) {
  const t = (en,zh) => lang ? zh : en, T = a => a[lang], base = lang ? "/zh/trades/" : "/trades/", other = lang ? "/trades/" : "/zh/trades/";
  const L = a => T(a).replace(/&(?!\w+;)/g,"&amp;");
  const shell = (slug,title,desc,main,nav) => `<!DOCTYPE html>
<html lang="${t("en","zh-Hant")}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${base}${slug?slug+"/":""}">
<link rel="alternate" hreflang="en" href="${SITE}/trades/${slug?slug+"/":""}"><link rel="alternate" hreflang="zh-Hant" href="${SITE}/zh/trades/${slug?slug+"/":""}"><link rel="alternate" hreflang="x-default" href="${SITE}/trades/${slug?slug+"/":""}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${base}${slug?slug+"/":""}"><meta property="og:image" content="${SITE}/og/bluluma-og.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.png" type="image/png">
<link rel="preload" href="/trades/assets/fraunces-latin-opsz-normal.woff2" as="font" type="font/woff2" crossorigin>
${lang?'<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;600;700&family=Noto+Serif+TC:wght@500;600&display=swap">\n':""}<link rel="stylesheet" href="/trades/assets/trades.css"></head><body>
<div class="beta">${t("Free beta for BC builders and trades this winter.","今年冬天，BC 營造和工程業免費測試。")} <a href="#demo">${t("Join the beta","加入測試")}</a></div>
<header><div class="w"><a class="logo" href="${base}"><img src="/trades/assets/bluluma-logo.svg" alt="Bluluma" width="146" height="58"><span>Build</span></a>${nav?`<nav>${nav.map(([h,n])=>`<a href="${h}">${n}</a>`).join("")}</nav>`:""}<a class="lang" href="${other}${slug?slug+"/":""}" lang="${t("zh-Hant","en")}">${t("中文","EN")}</a><a class="btn" href="#demo">${t("Book a free demo","預約免費示範")}</a></div></header>
<main>${main}</main>
<footer><div class="w"><div class="c"><div><img src="/trades/assets/logo-white.svg" alt="Bluluma" width="156" height="62"><p style="margin-top:12px;color:#C9C1B3">${t("Apps for construction and trades.<br>Vancouver, BC","營造和工程業的 App。<br>溫哥華，BC")}</p></div>
<ul>${slugs.map(s=>`<li><a href="${base}${s}/">${L(trades[s].name)}</a></li>`).join("")}</ul>
<ul><li><a href="https://bluluma.com${t("","/zh")}">bluluma.com</a></li><li><a href="mailto:sony@bluluma.com">sony@bluluma.com</a></li>${SOC.map(([n,u])=>`<li><a href="${u}" rel="noopener">${n}</a></li>`).join("")}</ul></div>
<p class="big" aria-hidden="true">Build<em>.</em></p><small>© 2026 Bluluma Design · ${t("Free beta","免費測試中")}</small></div></footer>
<div class="mcta"><a class="btn" href="#demo">${t("Book a free demo","預約免費示範")}</a></div>
<script src="/trades/assets/trades.js" defer></script></body></html>`;
  const demo = (h,p,ask) => `<section class="w"><div class="demo" id="demo"><div><h2>${h}</h2><p class="lead">${p}</p></div><form method="post" action="/.netlify/functions/contact" data-lang="${t("en","zh")}">
<input type="hidden" name="source" value="Bluluma Build trades page"><input type="hidden" name="_t"><input class="hp" name="website_hp" tabindex="-1" autocomplete="off" aria-hidden="true">
<label>${t("Name","姓名")}<input name="name" autocomplete="name" required></label>${ask}
<label>Email<input name="email" type="email" autocomplete="email" required></label>
<label>${t("Phone (optional)","電話（可不填）")}<input name="phone" type="tel" autocomplete="tel"></label>
<div class="ts"></div>
<button class="btn" type="submit">${t("Book a free demo","預約免費示範")}</button><p class="err" role="alert" hidden></p><small>${t("Or write to","也可以直接寫到")} <a href="mailto:sony@bluluma.com">sony@bluluma.com</a>${t(". No obligation.","，不需承諾。")}</small></form></div></section>`;
  const write = (p,html) => { mkdirSync(join(OUT,p),{recursive:true}); writeFileSync(join(OUT,p,"index.html"),html); };
  for (const slug of slugs) { const d = trades[slug];
    const cap = `<p class="cap"><span class="tag soon">${t("Coming soon","即將推出")}</span>${t("Example with made-up jobs, to show the idea. Not a screenshot.","用虛構案子說明構想，不是實際畫面。")}</p>`;
    const txt = `<div class="txt"><h1>${L(d.h1)}</h1><div><p>${L(d.sub)}</p><div class="act"><a class="btn" href="#demo">${t("Book a free demo","預約免費示範")}</a><a class="btn o" href="#clock">${t("See what's live","看現在能用的")}</a></div><p class="now">${L(d.now)}</p></div></div>`;
    const pic = `<div><div class="art">${art[slug](t)}</div>${cap}</div>`;
    const [ph,ps,a,b] = d.phone;
    const map = `<svg class="map" viewBox="0 0 300 228" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="228" fill="#E4DDCF"/><g stroke="#fff" stroke-width="13"><path d="M-10 60L310 30M-10 178L310 150M66-10L96 240M222-10L250 240"/></g><circle cx="156" cy="108" r="62" fill="#2F6A46" fill-opacity=".2" stroke="#2F6A46" stroke-width="3"/><rect x="132" y="88" width="46" height="38" fill="#fff" stroke="#1F1E1B" stroke-width="2" transform="rotate(-5 155 107)"/><circle cx="184" cy="132" r="9" fill="#5887DA" stroke="#fff" stroke-width="3"/></svg>`;
    const main = `<div class="${slug==="architects"?"arch":""}"><div class="w"><p class="crumb"><a href="${base}">${t("Trades","行業")}</a> / ${L(d.name)}</p>
<section class="hero ${d.layout.includes("stack")?"stack":"split"}">${d.layout==="split rev"?pic.replace("<div>",'<div class="revp">')+txt:txt+pic}</section></div></div>
<section class="sec"><div class="w"><ul class="pain">${d.pains.map(([h,p])=>`<li><h3>${L(h)}</h3><p>${L(p)}</p></li>`).join("")}</ul></div></section>
${signature[slug](t)}
<section class="sec" id="help"><div class="w"><h2>${t("What works now, <em>and what's next.</em>","現在能用的，<em>和接下來要做的。</em>")}</h2><ul class="feat">${d.feats.map(([h,p],i)=>`<li><span class="tag ${i?"soon":"live"}" style="justify-self:start">${i?t("Coming soon","即將推出"):t("Available now","現已推出")}</span><h3>${L(h)}</h3><p>${L(p)}</p></li>`).join("")}</ul></div></section>
<section class="clock" id="clock"><div class="w"><div><h2>${L(d.clockH)}</h2><ol>${d.clock.map(([h,p],i)=>`<li><i>${i+1}</i><span><b>${L(h)}</b> ${L(p)}</span></li>`).join("")}</ol><p class="note">${L(d.clockNote)}</p></div>
<div><div class="phone">${map}<div class="b"><strong>${L(ph)}</strong><span>${L(ps)}</span><div class="in">${t("Clock in","上班打卡")}</div><dl><div><dt>${L(a[0])}</dt><dd>${a[1]}</dd></div><div><dt>${L(b[0])}</dt><dd>${b[1]}</dd></div></dl></div></div><p class="cap">${t("Crew Clock, drawn with sample data. Not a screenshot.","Crew Clock 示意圖，資料是範例，不是實際畫面。")}</p></div></div></section>
<section class="sec" id="start"><div class="w"><h2>${t("How to start","怎麼開始")}</h2><ol class="steps"><li><b>${t("Book a free demo.","預約免費示範。")}</b><p>${t("No obligation.","不需承諾。")}</p></li><li><b>${slug==="architects"?t("Tell us how your studio works today.","告訴我們事務所現在怎麼運作。"):t("Tell us how your crew works today.","告訴我們你的工班現在怎麼運作。")}</b><p>${L(d.ask)}</p></li><li><b>${t("We set up Crew Clock for your team.","我們為你的團隊設定 Crew Clock。")}</b><p>${t("Try it on one site first.","先在一個地點試用。")}</p></li></ol></div></section>
<section class="sec" id="faq"><div class="w faq"><h2>${t("Straight <em>answers.</em>","常見問題")}</h2><div>${d.faq.map(([q,x],i)=>`<details${i?"":" open"}><summary>${L(q)}</summary><p>${L(x)}</p></details>`).join("")}</div></div></section>
${demo(L(d.askH),slug==="architects"?t("We'll look at it with your studio in mind and show you what Crew Clock does today.","用你自己的事務所來看看，我們示範 Crew Clock 現在能做什麼。"):t("See it with your own crew in mind. We'll show you what Crew Clock does today.","用你自己的工班來看看，我們示範 Crew Clock 現在能做什麼。"),`<label>${L(d.size)}<input name="Team size" inputmode="numeric"></label><label>${L(d.ask)}<select name="Works today with">${d.opts.map(o=>`<option>${L(o)}</option>`).join("")}</select></label>`)}
<section class="w" style="padding-bottom:88px"><h3>${t("Other trades","其他行業")}</h3><div class="others">${slugs.filter(s=>s!==slug).map(s=>`<a href="${base}${s}/">${L(trades[s].name)}</a>`).join("")}</div></section>`;
    write((lang?"zh/trades/":"trades/")+slug, shell(slug,T(d.title),T(d.desc),main,[["#help",t("What helps","功能")],["#clock","Crew Clock"],["#start",t("How to start","怎麼開始")],["#faq",t("FAQ","常見問題")]]));
  }
  write(lang?"zh/trades":"trades", shell("",t("Pick your trade | Bluluma Build","選你的行業｜Bluluma Build"),t("Bluluma Build pages for architects, plumbing, electrical, kitchen and cabinets, and HVAC companies in BC.","Bluluma Build 給 BC 建築師、水管、電工、廚櫃和暖通公司的頁面。"),
    `<section class="hero"><div class="w"><h1>${t("Pick your <em>trade.</em>","選你的<em>行業。</em>")}</h1><ul class="pick" style="margin-top:44px">${slugs.map(s=>`<li><a href="${base}${s}/">${L(trades[s].name)}</a><p>${L(trades[s].sub)}</p><span class="tag live" style="justify-self:start">${t("Crew Clock live","Crew Clock 已推出")}</span></li>`).join("")}</ul></div></section>${demo(t("See it with your own crew <em>in mind.</em>","用你自己的工班<em>來看看。</em>"),t("Book a free demo. No obligation.","預約免費示範，不需承諾。"),`<label>${t("Your trade","你的行業")}<input name="Trade"></label>`)}`));
}
console.log("built", slugs.length*2+2, "pages");
