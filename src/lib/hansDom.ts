// Safety net for /zh-cn/: most copy is converted inside t(), but some pages build Chinese
// strings inline or take them from the CMS. This converts whatever text is left on screen
// (text nodes, a few attributes, the document title) and keeps doing so as React re-renders.
// Anything inside [data-keep-script] (the language switcher) is left alone.
import { toHans } from "./locale";

const ATTRS = ["alt", "title", "placeholder", "aria-label"];
const SKIP = "script,style,noscript,[data-keep-script]";
const HAS_CJK = /[㐀-鿿]/;

const convertText = (node: Text) => {
  const v = node.nodeValue;
  if (!v || !HAS_CJK.test(v)) return;
  if (node.parentElement?.closest(SKIP)) return;
  const out = toHans(v);
  if (out !== v) node.nodeValue = out;
};

const convertAttrs = (el: Element) => {
  if (el.closest("[data-keep-script]")) return;
  for (const a of ATTRS) {
    const v = el.getAttribute(a);
    if (v && HAS_CJK.test(v)) {
      const out = toHans(v);
      if (out !== v) el.setAttribute(a, out);
    }
  }
};

const convertTree = (root: Node) => {
  if (root.nodeType === Node.TEXT_NODE) return convertText(root as Text);
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  convertAttrs(root as Element);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (n.nodeType === Node.TEXT_NODE) convertText(n as Text);
    else convertAttrs(n as Element);
  }
};

export function installHansDom() {
  const run = () => {
    convertTree(document.body);
    if (HAS_CJK.test(document.title)) {
      const t = toHans(document.title);
      if (t !== document.title) document.title = t;
    }
  };
  run();
  new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === "characterData") convertText(r.target as Text);
      else if (r.type === "attributes") convertAttrs(r.target as Element);
      else r.addedNodes.forEach(convertTree);
    }
    if (HAS_CJK.test(document.title)) {
      const t = toHans(document.title);
      if (t !== document.title) document.title = t;
    }
  }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
}
