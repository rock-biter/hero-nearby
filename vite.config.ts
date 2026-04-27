import fs from "node:fs";
import path from "node:path";
import netlify from "@netlify/vite-plugin-tanstack-start";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from "./src/i18n/config";

const BASE_URL = "https://informaticidiquartiere.org";

/** Pages defined as base paths (without locale prefix). */
const PAGES = ["/", "/manifesto", "/game", "/bacheca"];

function localePath(pagePath: string, locale: string): string {
  if (locale === DEFAULT_LOCALE) return pagePath;
  return `/${locale}${pagePath === "/" ? "" : pagePath}`;
}

const PRERENDER_ROUTES = PAGES.flatMap((page) =>
  SUPPORTED_LOCALES.map((locale) => localePath(page, locale)),
);

const PRERENDER_PAGES = PRERENDER_ROUTES.map((route) => ({ path: route }));

function sitemapPlugin(): Plugin {
  return {
    name: "generate-sitemap",
    closeBundle() {
      const today = new Date().toISOString().split("T")[0];
      const urls = PAGES.flatMap((page) =>
        SUPPORTED_LOCALES.map((locale) => {
          const loc = `${BASE_URL}${localePath(page, locale)}`;
          const hreflangs = SUPPORTED_LOCALES.map(
            (l) =>
              `    <xhtml:link rel="alternate" hreflang="${l}" href="${BASE_URL}${localePath(page, l)}" />`,
          ).join("\n");
          const xDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE_URL}${localePath(page, DEFAULT_LOCALE)}" />`;
          const priority =
            page === "/"
              ? locale === DEFAULT_LOCALE
                ? "1.0"
                : "0.9"
              : locale === DEFAULT_LOCALE
                ? "0.8"
                : "0.7";
          const changefreq = page === "/" ? "weekly" : "monthly";
          return `  <url>\n    <loc>${loc}</loc>\n${hreflangs}\n${xDefault}\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
        }),
      );

      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;

      const outDir = path.resolve(__dirname, "dist/client");
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, "sitemap.xml"), xml);
    },
  };
}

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
      pages: PRERENDER_PAGES,
      prerender: {
        enabled: true,
        crawlLinks: false,
        autoStaticPathsDiscovery: false,
      },
    }),
    ...(command === "build" ? [netlify(), sitemapPlugin()] : []),
    tailwindcss(),
    react(),
  ],
}));
