/*!
 * Bluluma install-guide.js: "Add to home screen" banner for web apps.
 * Dependency-free, about 11 KB. Copy this file into any app and include it:
 *
 *   <script src="/install-guide.js" defer
 *           data-app-name="Housvis"></script>
 *
 * Optional data- attributes on the script tag:
 *   data-app-name     name shown in the banner and passed to the help page (?app=)
 *   data-help-url     help page, default https://bluluma.com/install ("/zh/install" is used for Chinese)
 *   data-delay        ms before the banner appears, default 3000
 *   data-snooze-days  days to stay hidden after dismissal, default 14
 *   data-lang         force "en" or "zh" (default: <html lang>)
 *   data-accent       button colour, default #2f55c4
 *
 * Any element with a data-install-guide attribute re-opens the guide when clicked.
 * API: window.InstallGuide.show() / .hide() / .reset()
 */
(function () {
  "use strict";
  if (window.InstallGuide || typeof document === "undefined") return;

  var script = document.currentScript;
  function opt(name, fallback) {
    var v = script && script.getAttribute("data-" + name);
    return v == null || v === "" ? fallback : v;
  }
  var KEY = "install-guide-dismissed";
  var delay = parseInt(opt("delay", "3000"), 10);
  var snoozeMs = parseFloat(opt("snooze-days", "14")) * 864e5;
  var accent = opt("accent", "#2f55c4");
  var lang = /^zh/i.test(opt("lang", document.documentElement.lang || "en")) ? "zh" : "en";
  var appName = opt("app-name", document.title.split(/[|–—-]/)[0].trim() || (lang === "zh" ? "這個 App" : "this app"));
  var helpBase = opt("help-url", "https://bluluma.com/install");
  if (lang === "zh" && !script.hasAttribute("data-help-url")) helpBase = "https://bluluma.com/zh/install";
  var helpUrl = helpBase + (helpBase.indexOf("?") < 0 ? "?" : "&") + "app=" + encodeURIComponent(appName);

  var TEXT = {
    en: {
      title: "Install " + appName,
      sub: "Opens full screen from your home screen, like a real app.",
      install: "Install",
      how: "Show me how",
      later: "Not now",
      close: "Close",
      sheet: "Add " + appName + " to your home screen",
      s1: "Tap the Share button in Safari.",
      s2: "Scroll and tap Add to Home Screen.",
      s3: "Tap Add in the top right corner.",
      safari: "Use Safari. If this page is open inside another app, open it in Safari first.",
      more: "More help"
    },
    zh: {
      title: "安裝 " + appName,
      sub: "加到主畫面後，會像真的 App 一樣全螢幕開啟。",
      install: "安裝",
      how: "怎麼做",
      later: "先不要",
      close: "關閉",
      sheet: "把 " + appName + " 加到主畫面",
      s1: "點 Safari 的「分享」按鈕。",
      s2: "往下捲，點「加入主畫面」。",
      s3: "點右上角的「新增」。",
      safari: "請用 Safari。如果這頁是在其他 App 裡開啟，請先改用 Safari 開啟。",
      more: "更多說明"
    }
  }[lang];

  /* ---- environment ---- */
  function standalone() {
    try {
      if (window.navigator.standalone === true) return true;
      var q = ["standalone", "fullscreen", "minimal-ui", "window-controls-overlay"];
      for (var i = 0; i < q.length; i++) {
        if (window.matchMedia && window.matchMedia("(display-mode: " + q[i] + ")").matches) return true;
      }
    } catch (e) {}
    return false;
  }
  var ua = navigator.userAgent || "";
  var isIOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  // Safari only: Chrome/Firefox/Edge on iOS and in-app browsers have different menus.
  var isIOSSafari = isIOS && /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|FBAN|FBAV|Instagram|Line\/|MicroMessenger/i.test(ua);

  function snoozed() {
    try {
      var t = parseInt(localStorage.getItem(KEY) || "0", 10);
      return t > 0 && Date.now() - t < snoozeMs;
    } catch (e) { return false; }
  }
  function snooze() {
    try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
  }

  /* ---- UI (shadow DOM so the host app's CSS cannot break it) ---- */
  var host, root, banner, sheet, deferred = null, timer = null, lastFocus = null;
  var CSS =
    ":host{all:initial}*{box-sizing:border-box}" +
    ".b{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));max-width:480px;margin:0 auto;z-index:2147483000;" +
    "display:flex;gap:12px;align-items:center;padding:12px 12px 12px 14px;border-radius:16px;background:#fff;color:#161b26;" +
    "border:1px solid #d9dde6;box-shadow:0 8px 28px rgba(16,24,40,.18);font:15px/1.4 system-ui,-apple-system,'Segoe UI','Noto Sans TC',sans-serif;" +
    "animation:in .25s ease-out}" +
    ".t{flex:1;min-width:0}.t b{display:block;font-weight:700}.t span{display:block;color:#566074;font-size:13px}" +
    "button,a.l{font:inherit;cursor:pointer;min-height:44px;min-width:44px;border-radius:10px;border:0;padding:0 14px;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}" +
    ".p{background:" + accent + ";color:#fff;font-weight:600}.g{background:transparent;color:#566074}" +
    "button:focus-visible,a.l:focus-visible{outline:3px solid " + accent + ";outline-offset:2px}" +
    ".o{position:fixed;inset:0;z-index:2147483001;background:rgba(10,14,22,.5);display:flex;align-items:flex-end;justify-content:center}" +
    ".s{width:100%;max-width:480px;background:#fff;color:#161b26;border-radius:20px 20px 0 0;padding:20px 20px calc(20px + env(safe-area-inset-bottom));" +
    "font:15px/1.5 system-ui,-apple-system,'Segoe UI','Noto Sans TC',sans-serif;animation:up .25s ease-out}" +
    ".s h2{margin:0 0 12px;font-size:18px;line-height:1.3}.s ol{margin:0 0 12px;padding-left:22px}.s li{margin:8px 0}" +
    ".s svg{vertical-align:-4px;margin:0 2px}.s p{margin:8px 0;color:#566074;font-size:13px}.r{display:flex;gap:8px;justify-content:space-between;align-items:center;margin-top:12px}" +
    "@keyframes in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}@keyframes up{from{transform:translateY(24px)}to{transform:none}}" +
    "@media (prefers-reduced-motion:reduce){.b,.s{animation:none}}" +
    "@media (prefers-color-scheme:dark){.b,.s{background:#1b2130;color:#f1f3f8;border-color:#343c50}.t span,.s p,.g{color:#aab3c5}}";

  var SHARE_SVG = '<svg width="18" height="18" viewBox="-9 -9 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M-5 -1v7h10v-7M0 4v-11M-3 -4l3 -3 3 3"/></svg>';

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function ensureHost() {
    if (host) return;
    host = document.createElement("div");
    host.setAttribute("data-install-guide-root", "");
    root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
    var st = document.createElement("style");
    st.textContent = CSS;
    root.appendChild(st);
    document.body.appendChild(host);
  }

  function hideBanner() { if (banner) { banner.remove(); banner = null; } }
  function closeSheet() {
    if (!sheet) return;
    sheet.remove(); sheet = null;
    document.removeEventListener("keydown", onKey, true);
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
  }
  function onKey(e) { if (e.key === "Escape") closeSheet(); }

  function openSheet() {
    ensureHost();
    closeSheet();
    lastFocus = document.activeElement;
    sheet = el("div", "o");
    var html =
      '<div class="s" role="dialog" aria-modal="true" aria-labelledby="ig-h"><h2 id="ig-h">' + esc(TEXT.sheet) + "</h2>" +
      "<ol><li>" + esc(TEXT.s1) + " " + SHARE_SVG + "</li><li>" + esc(TEXT.s2) + "</li><li>" + esc(TEXT.s3) + "</li></ol>" +
      (isIOS && !isIOSSafari ? "<p>" + esc(TEXT.safari) + "</p>" : "") +
      '<div class="r"><a class="l g" href="' + esc(helpUrl) + '" target="_blank" rel="noopener">' + esc(TEXT.more) + "</a>" +
      '<button type="button" class="p" data-close>' + esc(TEXT.close) + "</button></div></div>";
    sheet.innerHTML = html;
    sheet.addEventListener("click", function (e) {
      if (e.target === sheet || (e.target.closest && e.target.closest("[data-close]"))) closeSheet();
    });
    root.appendChild(sheet);
    document.addEventListener("keydown", onKey, true);
    var b = sheet.querySelector("[data-close]");
    if (b) b.focus();
  }

  function showBanner() {
    if (banner || standalone()) return;
    var canPrompt = !!deferred;
    if (!canPrompt && !isIOS) return; // nothing useful to offer (e.g. Firefox desktop)
    ensureHost();
    banner = el("div", "b");
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", TEXT.title);
    banner.innerHTML =
      '<div class="t"><b>' + esc(TEXT.title) + "</b><span>" + esc(TEXT.sub) + "</span></div>" +
      '<button type="button" class="g" data-later>' + esc(TEXT.later) + "</button>" +
      '<button type="button" class="p" data-go>' + esc(canPrompt ? TEXT.install : TEXT.how) + "</button>";
    banner.addEventListener("click", function (e) {
      var t = e.target.closest && e.target.closest("button");
      if (!t) return;
      if (t.hasAttribute("data-later")) { snooze(); hideBanner(); }
      else if (t.hasAttribute("data-go")) { hideBanner(); trigger(); }
    });
    root.appendChild(banner);
  }

  function trigger() {
    if (standalone()) return;
    if (deferred) {
      var d = deferred;
      deferred = null;
      d.prompt();
      if (d.userChoice && d.userChoice.then) {
        d.userChoice.then(function (c) { if (c && c.outcome === "dismissed") snooze(); }, function () {});
      }
    } else if (isIOS) {
      openSheet();
    } else {
      window.open(helpUrl, "_blank", "noopener");
    }
  }

  /* ---- wiring ---- */
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
    if (!snoozed() && !standalone()) schedule();
  });
  window.addEventListener("appinstalled", function () { deferred = null; hideBanner(); snooze(); });

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(showBanner, isNaN(delay) ? 3000 : delay);
  }
  function ready(fn) {
    if (document.body) fn(); else document.addEventListener("DOMContentLoaded", fn);
  }
  ready(function () {
    document.addEventListener("click", function (e) {
      var t = e.target.closest && e.target.closest("[data-install-guide]");
      if (t && !standalone()) { e.preventDefault(); trigger(); }
    });
    if (isIOS && !standalone() && !snoozed()) schedule();
  });

  window.InstallGuide = {
    show: function () { if (!standalone()) { if (deferred || isIOS) showBanner(); } },
    hide: function () { hideBanner(); closeSheet(); },
    reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} }
  };
})();
