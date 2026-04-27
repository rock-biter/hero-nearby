import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  useParams,
} from "@tanstack/react-router";
import { type ReactNode, Suspense } from "react";
import { DinoGame } from "@/components/game/DinoGame";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DEFAULT_LOCALE } from "@/i18n/config";
import type { Locale } from "@/i18n/translations";
import { translations } from "@/i18n/translations";
import { localePath, resolveLocale } from "@/i18n/utils";
import appCss from "@/index.css?url";
export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { name: "theme-color", content: "#ffffff" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "preload",
        href: "/poster.webp",
        as: "image",
        type: "image/webp",
        fetchPriority: "high",
      },
      {
        rel: "preload",
        href: "/logo.webp",
        as: "image",
        type: "image/webp",
      },
      {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: "/apple-touch-icon.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "32x32",
        href: "/favicon-32x32.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "16x16",
        href: "/favicon-16x16.png",
      },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "preconnect", href: "https://i.ytimg.com" },
      { rel: "dns-prefetch", href: "https://i.ytimg.com" },
      { rel: "preconnect", href: "https://vibej.am" },
      { rel: "dns-prefetch", href: "https://vibej.am" },
    ],
  }),
  notFoundComponent: NotFound,
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

function useRouteLocale(): Locale {
  const params = useParams({ strict: false, shouldThrow: false });
  const localeParam =
    params && "locale" in params && typeof params.locale === "string"
      ? params.locale
      : undefined;

  return localeParam ? resolveLocale(localeParam) : DEFAULT_LOCALE;
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  const locale = useRouteLocale();
  const t = translations[locale];

  return (
    <html lang={locale}>
      <head>
        <HeadContent />
        {/* <script async src="https://vibej.am/2026/widget.js" /> */}
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only border-0 focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:border-2 focus:border-black focus:font-bold"
        >
          {t.common.skipToContent}
        </a>
        <TooltipProvider>{children}</TooltipProvider>
        <Scripts />
      </body>
    </html>
  );
}

function NotFound() {
  const locale = useRouteLocale();
  const t = translations[locale];

  return (
    <div
      className="relative flex h-dvh flex-col-reverse overflow-hidden"
      style={{ background: "#A1DCFA" }}
    >
      <div className="fixed w-full top-[20%] md:top-20 z-20 flex flex-col items-end md:items-center justify-between px-2 py-4">
        <h1 className="font-['Press_Start_2P'] text-4xl text-white drop-shadow-md md:text-8xl">
          {t.common.notFound}
        </h1>
        <a
          href={localePath("/", locale)}
          className="font-['Press_Start_2P'] text-sm text-white underline drop-shadow-md hover:text-yellow-200 md:text-lg"
        >
          {t.common.backToHome}
        </a>
      </div>
      <div className="relative z-10 mt-auto">
        <Suspense fallback={null}>
          <DinoGame fullscreen locale={locale} />
        </Suspense>
      </div>
    </div>
  );
}
