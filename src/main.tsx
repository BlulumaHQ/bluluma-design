import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./styles/hero.css";
import "./styles/branding.css";
import "./styles/ai-team.css";
import "./styles/apps.css";
import { preloadRoute } from "./lib/lazyPage";
import { setHansConverter, variantFromPath } from "./lib/locale";

async function start() {
  const pageReady = preloadRoute(window.location.pathname).catch(() => {});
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
  // The pre-rendered page stays on screen until this route's chunk is ready.
  await pageReady;
  createRoot(document.getElementById("root")!).render(<App />);
  if (variantFromPath(window.location.pathname) === "zh-cn") {
    const { installHansDom } = await import("./lib/hansDom");
    installHansDom();
  }
}

void start();
