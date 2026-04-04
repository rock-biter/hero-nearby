import { it } from "./locales/it";
import { en } from "./locales/en";

export type Locale = "it" | "en";
export type Translations = typeof it;

export const translations: Record<Locale, Translations> = { it, en };
