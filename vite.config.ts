import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import prerenderPlugin from "./scripts/prerenderPlugin";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger(), prerenderPlugin()].filter(Boolean),
  build: {
    manifest: true, // scripts/prerenderPlugin.ts reads it to preload each page's chunk, then deletes it
    cssCodeSplit: false, // one stylesheet: the pre-rendered HTML must be styled before any JS runs
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
