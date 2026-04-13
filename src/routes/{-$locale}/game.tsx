import { createFileRoute } from "@tanstack/react-router";
import { Suspense } from "react";
import { DinoGame } from "@/components/game/DinoGame";
import { useTranslation } from "@/i18n/context";
import { translations } from "@/i18n/translations";
import { localePath, resolveLocale } from "@/i18n/utils";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/{-$locale}/game")({
  head: ({ params }) => {
    const locale = resolveLocale(params.locale);
    const t = translations[locale];
    return {
      ...seo({
        title: t.seo.gameTitle,
        description: t.seo.gameDescription,
        canonical: localePath("/game", locale),
        locale,
      }),
    };
  },
  component: GamePage,
});

function GamePage() {
  const { locale, t } = useTranslation();

  return (
    <main id="main-content" className="relative h-dvh overflow-hidden">
      <a
        href={localePath("/", locale)}
        className="fixed top-4 md:top-20 left-4 z-20 font-['Press_Start_2P'] text-sm text-white underline drop-shadow-md hover:text-yellow-200 md:text-lg"
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        {t.common.backToHome}
      </a>
      <Suspense fallback={null}>
        <DinoGame fullscreen locale={locale} />
      </Suspense>
    </main>
  );
}
