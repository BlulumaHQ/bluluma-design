// Language lives in the URL: English at "/…", Traditional Chinese at "/zh/…",
// Simplified Chinese at "/zh-cn/…". Simplified is the Traditional (Taiwan wording)
// content run through OpenCC (twp -> cn), so "lang" stays "en" | "zh" for content
// and a separate variant says which script to show.
// Kept free of React/browser imports so the build-time prerender can reuse it.
export type Lang = "en" | "zh";
export type Variant = "en" | "zh" | "zh-cn";

export const SITE = "https://bluluma.com";
export const ZH_PREFIX = "/zh";
export const ZH_CN_PREFIX = "/zh-cn";
export const HREFLANG: Record<Variant, string> = { en: "en", zh: "zh-Hant", "zh-cn": "zh-Hans" };
export const VARIANTS: Variant[] = ["en", "zh", "zh-cn"];
/** Pages with no Chinese version yet (articles marked enOnly): no zh hreflang. */
export const EN_ONLY_PATHS = ["/insights/ai-product-video-without-a-camera"];

const under = (pathname: string, prefix: string) => pathname === prefix || pathname.startsWith(`${prefix}/`);

export const variantFromPath = (pathname: string): Variant =>
  under(pathname, ZH_CN_PREFIX) ? "zh-cn" : under(pathname, ZH_PREFIX) ? "zh" : "en";

export const langFromPath = (pathname: string): Lang => (variantFromPath(pathname) === "en" ? "en" : "zh");

export const variantLang = (v: Variant): Lang => (v === "en" ? "en" : "zh");
export const variantPrefix = (v: Variant): string => (v === "zh-cn" ? ZH_CN_PREFIX : v === "zh" ? ZH_PREFIX : "");

/** Path without the language prefix ("/zh-cn/insights/x" -> "/insights/x", "/zh" -> "/"). */
export const stripLang = (pathname: string): string => {
  const prefix = variantPrefix(variantFromPath(pathname));
  if (!prefix) return pathname || "/";
  const rest = pathname.slice(prefix.length);
  return rest === "" ? "/" : rest;
};

/** Same page in the requested language/variant. */
export const localizePath = (path: string, v: Variant): string => {
  const base = stripLang(path);
  const prefix = variantPrefix(v);
  if (!prefix) return base;
  return base === "/" ? prefix : `${prefix}${base}`;
};

export const absoluteUrl = (path: string, v: Variant): string => {
  const p = localizePath(path, v);
  return `${SITE}${p === "/" ? "/" : p.replace(/\/$/, "")}`;
};

/* Traditional -> Simplified (OpenCC "twp": Taiwan standard + phrases). The converter is
   injected: the prerender sets it from Node, the browser loads it lazily (see main.tsx),
   so the ~100 KB dictionary only ships on /zh-cn pages. */
let converter: ((s: string) => string) | null = null;
export const setHansConverter = (fn: (s: string) => string) => {
  converter = fn;
};
export const hasHansConverter = () => converter !== null;
export const toHans = (s: string): string => (converter ? converter(s) : s);
