import {
  DEFAULT_LOCALE,
  LOCALE_CONFIG,
  SUPPORTED_LOCALES,
} from "@/i18n/config";
import type { Locale } from "@/i18n/translations";
import { localePath, stripLocalePrefix } from "@/i18n/utils";

const BASE_URL = "https://informaticidiquartiere.org";

interface SeoParams {
  title: string;
  description: string;
  canonical: string;
  locale?: Locale;
  ogImage?: string;
}

export function seo({
  title,
  description,
  canonical,
  locale = DEFAULT_LOCALE,
  ogImage,
}: SeoParams) {
  const image = ogImage ?? `${BASE_URL}/logo.webp`;
  const url = `${BASE_URL}${canonical}`;
  const ogLocale = LOCALE_CONFIG[locale].ogLocale;

  const basePath = stripLocalePrefix(canonical);
  const hreflangLinks = SUPPORTED_LOCALES.map((l) => ({
    rel: "alternate" as const,
    hreflang: l,
    href: `${BASE_URL}${localePath(basePath, l)}`,
  }));

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: image },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: ogLocale },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [
      { rel: "canonical", href: url },
      ...hreflangLinks,
      {
        rel: "alternate" as const,
        hreflang: "x-default",
        href: `${BASE_URL}${localePath(basePath, DEFAULT_LOCALE)}`,
      },
    ],
  };
}

export function getOrganizationJsonLd(description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Informatici di Quartiere",
    url: BASE_URL,
    logo: `${BASE_URL}/logo.webp`,
    description,
    sameAs: [
      "https://www.youtube.com/@informaticidiquartiere",
      "https://www.instagram.com/informaticidiquartiere",
      "https://www.tiktok.com/@informaticidiquartiere",
      "https://informaticidiquartiere.substack.com/",
    ],
  };
}
