import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  useRouter,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import type { Locale } from "@/i18n/translations";
import { translations } from "@/i18n/translations";
import { localeFromPathname, localePath } from "@/i18n/utils";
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
      } as any,
      {
        rel: "preload",
        href: "/logo.webp",
        as: "image",
        type: "image/webp",
      } as any,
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

function useLocaleFromPath(): Locale {
  const pathname = useRouter().state.location.pathname;
  return localeFromPathname(pathname);
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  const locale = useLocaleFromPath();
  const t = translations[locale];

  return (
    <html lang={locale}>
      <head>
        <HeadContent />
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
  const locale = useLocaleFromPath();
  const t = translations[locale];

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">
          {t.common.notFound}
        </p>
        <a
          href={localePath("/", locale)}
          className="text-primary underline hover:text-primary/80"
        >
          {t.common.backToHome}
        </a>
      </div>
    </div>
  );
}
