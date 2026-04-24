import { Link, useRouter } from "@tanstack/react-router";
import { SUPPORTED_LOCALES } from "@/i18n/config";
import { useTranslation } from "@/i18n/context";
import { localePath, stripLocalePrefix } from "@/i18n/utils";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale } = useTranslation();
  const pathname = useRouter().state.location.pathname;

  const currentIndex = SUPPORTED_LOCALES.indexOf(locale);
  const targetLocale =
    SUPPORTED_LOCALES[(currentIndex + 1) % SUPPORTED_LOCALES.length];

  const basePath = stripLocalePrefix(pathname);
  const targetPath = localePath(basePath, targetLocale);

  return (
    <Link
      to={targetPath}
      className={cn(
        "px-3 py-1.5 font-display text-sm uppercase border-2 border-black bg-white hover:bg-muted transition-colors font-black tracking-wider",
        className,
      )}
    >
      {targetLocale.toUpperCase()}
    </Link>
  );
}
