import path from "node:path";
import netlify from "@netlify/vite-plugin-tanstack-start";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vite";
import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from "./src/i18n/config";

export default defineConfig(({ command }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  plugins: [
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        routes: SUPPORTED_LOCALES.map((l) =>
          l === DEFAULT_LOCALE ? "/" : `/${l}`,
        ),
      },
    }),
    ...(command === "build" ? [netlify()] : []),
    tailwindcss(),
    react(),
  ],
}));
