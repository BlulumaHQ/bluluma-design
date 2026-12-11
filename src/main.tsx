import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./styles/hero.css";
import "./styles/branding.css";
import "./styles/ai-team.css";
import { setHansConverter, variantFromPath } from "./lib/locale";

async function start() {
  // /zh-cn/ = Traditional content converted to Simplified. The OpenCC dictionary is a
  // separate chunk that only these pages download; load it before the first render.
  if (variantFromPath(window.location.pathname) === "zh-cn") {
    try {
      const { Converter } = await import("opencc-js/t2cn");
      setHansConverter(Converter({ from: "twp", to: "cn" }));
    } catch {
      /* falls back to Traditional text rather than a blank page */
    }
  }
  createRoot(document.getElementById("root")!).render(<App />);
  if (variantFromPath(window.location.pathname) === "zh-cn") {
    const { installHansDom } = await import("./lib/hansDom");
    installHansDom();
  }
}

void start();
