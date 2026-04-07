import { createContext, useContext } from "react";
import { DEFAULT_LOCALE } from "./config";
import { type Locale, type Translations, translations } from "./translations";

interface I18nContextValue {
  locale: Locale;
  t: Translations;
}

const NO_PROVIDER = Symbol("NO_PROVIDER");

const I18nContext = createContext<
  I18nContextValue & { _brand?: typeof NO_PROVIDER }
>({
  locale: DEFAULT_LOCALE,
  t: translations[DEFAULT_LOCALE],
  _brand: NO_PROVIDER,
});

export function I18nProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const t = translations[locale];
  return (
    <I18nContext.Provider value={{ locale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  const ctx = useContext(I18nContext);
  if (import.meta.env.DEV && ctx._brand === NO_PROVIDER) {
    console.warn(
      "[i18n] useTranslation() called outside I18nProvider — using default locale. " +
        "Wrap your component tree with <I18nProvider>.",
    );
  }
  return ctx;
}
