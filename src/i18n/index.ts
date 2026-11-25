import { de } from './de';
import { en } from './en';
import { fr } from './fr';
import { it } from './it';
import { ru } from './ru';
import { defaultLocale, locales, type Locale, type Strings } from './types';

export { defaultLocale, locales, type Locale, type Strings };

const dictionaries: Record<Locale, Strings> = { en, de, fr, it, ru };

export function t(locale: Locale): Strings {
  return dictionaries[locale];
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

/** Home page of a locale: "/" for English, "/de/" and so on for the others. */
export function homePath(locale: Locale): string {
  return locale === defaultLocale ? '/' : `/${locale}/`;
}

export function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? `{${key}}`);
}
