import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [
    react(),
    {
      name: "development-csp",
      apply: "serve",
      transformIndexHtml(html) {
        return html.replace(
          /<meta\s+http-equiv=["']Content-Security-Policy["'][^>]*>/i,
          ""
        );
      },
    },
  ],
  esbuild: { drop: ["console", "debugger"], legalComments: "none" },
  build: { target: "es2020", sourcemap: false, cssCodeSplit: false, modulePreload: { polyfill: false } }
});
