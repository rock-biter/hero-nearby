const BASE_URL = "https://informaticidiquartiere.it";

interface SeoParams {
  title: string;
  description: string;
  canonical: string;
  ogImage?: string;
}

export function seo({ title, description, canonical, ogImage }: SeoParams) {
  const image = ogImage ?? `${BASE_URL}/logo.jpeg`;
  const url = `${BASE_URL}${canonical}`;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: image },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "it_IT" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Informatici di Quartiere",
  url: BASE_URL,
  logo: `${BASE_URL}/logo.jpeg`,
  description:
    "Portiamo le competenze digitali dove servono, per un impatto concreto sul territorio.",
  sameAs: [
    "https://www.youtube.com/@informaticidiquartiere",
    "https://www.instagram.com/informaticidiquartiere",
    "https://www.tiktok.com/@informaticidiquartiere",
    "https://informaticidiquartiere.substack.com/",
  ],
};
