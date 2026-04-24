import { createFileRoute } from "@tanstack/react-router";
import { ProgressBoard } from "@/components/ProgressBoard";
import { translations } from "@/i18n/translations";
import { localePath, resolveLocale } from "@/i18n/utils";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/{-$locale}/progress")({
  head: ({ params }) => {
    const locale = resolveLocale(params.locale);
    const t = translations[locale];

    return {
      ...seo({
        title: t.progress.seo.title,
        description: t.progress.seo.description,
        canonical: localePath("/progress", locale),
        locale,
      }),
    };
  },
  component: ProgressPage,
});

function ProgressPage() {
  return <ProgressBoard />;
}
