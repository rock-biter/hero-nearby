import { useRouter } from "@tanstack/react-router";
import { useTranslation } from "@/i18n/context";
import { SUPPORTED_LOCALES } from "@/i18n/config";
import { localePath, stripLocalePrefix } from "@/i18n/utils";

export function LanguageSwitcher() {
  const { locale } = useTranslation();
  const pathname = useRouter().state.location.pathname;

  const currentIndex = SUPPORTED_LOCALES.indexOf(locale);
  const targetLocale =
    SUPPORTED_LOCALES[(currentIndex + 1) % SUPPORTED_LOCALES.length];

  const basePath = stripLocalePrefix(pathname);
  const targetPath = localePath(basePath, targetLocale);

  return (
    <a
      href={targetPath}
      className="px-3 py-1.5 font-display text-sm uppercase border-2 border-black bg-white hover:bg-muted transition-colors font-black tracking-wider"
    >
      {targetLocale.toUpperCase()}
    </a>
  );
}
