import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./styles/hero.css";
import "./styles/branding.css";
import "./styles/ai-team.css";

createRoot(document.getElementById("root")!).render(<App />);
