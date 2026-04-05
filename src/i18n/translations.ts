import { en } from "./locales/en";
import { it } from "./locales/it";

export type Locale = "it" | "en";

/** Recursively widen string literals to `string` while keeping the structural shape. */
type DeepStringify<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly DeepStringify<U>[]
    : T extends object
      ? { [K in keyof T]: DeepStringify<T[K]> }
      : T;

export type Translations = DeepStringify<typeof it>;

export const translations: Record<Locale, Translations> = { it, en };
