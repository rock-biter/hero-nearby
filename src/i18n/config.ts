import { enUS, it } from "date-fns/locale";
import type { Locale as DateFnsLocale } from "date-fns";
import type { Locale } from "./translations";

interface LocaleConfig {
  ogLocale: string;
  dateFnsLocale: DateFnsLocale;
  label: string;
}

export const LOCALE_CONFIG: Record<Locale, LocaleConfig> = {
  it: { ogLocale: "it_IT", dateFnsLocale: it, label: "Italiano" },
  en: { ogLocale: "en_US", dateFnsLocale: enUS, label: "English" },
};

export const SUPPORTED_LOCALES = Object.keys(LOCALE_CONFIG) as Locale[];
export const DEFAULT_LOCALE: Locale = "it";
