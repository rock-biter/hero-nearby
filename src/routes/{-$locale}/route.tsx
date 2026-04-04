import { Outlet, createFileRoute, notFound } from "@tanstack/react-router";
import { I18nProvider } from "@/i18n/context";
import { translations } from "@/i18n/translations";
import { isValidLocale, resolveLocale } from "@/i18n/utils";
import { getOrganizationJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/{-$locale}")({
  beforeLoad: ({ params }) => {
    if (!isValidLocale(params.locale)) {
      throw notFound();
    }
  },
  head: ({ params }) => {
    const locale = resolveLocale(params.locale);
    const t = translations[locale];
    const jsonLd = getOrganizationJsonLd(t.seo.organizationDescription);
    return {
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        },
      ],
    };
  },
  component: LocaleLayout,
});

function LocaleLayout() {
  const { locale: localeParam } = Route.useParams();
  const locale = resolveLocale(localeParam);

  return (
    <I18nProvider locale={locale}>
      <Outlet />
    </I18nProvider>
  );
}
