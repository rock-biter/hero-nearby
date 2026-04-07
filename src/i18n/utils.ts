import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from "./config";
import type { Locale } from "./translations";

/** Build a locale-prefixed path. `path` must start with `/`. */
export function localePath(path: string, locale: Locale): string {
  if (import.meta.env.DEV && !path.startsWith("/")) {
    console.warn(
      `[i18n] localePath() expects path starting with "/", got "${path}"`,
    );
  }
  if (locale === DEFAULT_LOCALE) return path;
  return `/${locale}${path === "/" ? "" : path}`;
}

export function resolveLocale(param: string | undefined): Locale {
  if (param && SUPPORTED_LOCALES.includes(param as Locale)) {
    return param as Locale;
  }
  return DEFAULT_LOCALE;
}

export function isValidLocale(value: string | undefined): boolean {
  return value === undefined || SUPPORTED_LOCALES.includes(value as Locale);
}

export function localeFromPathname(pathname: string): Locale {
  const segment = pathname.split("/")[1];
  return resolveLocale(segment);
}

export function stripLocalePrefix(path: string): string {
  for (const locale of SUPPORTED_LOCALES) {
    if (locale === DEFAULT_LOCALE) continue;
    if (path === `/${locale}`) return "/";
    if (path.startsWith(`/${locale}/`)) return path.slice(locale.length + 1);
  }
  return path;
}
