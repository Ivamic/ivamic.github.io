import type { WalletId } from '../data/wallets';

export const locales = ['en', 'de', 'fr', 'it', 'ru'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

type Four<T> = readonly [T, T, T, T];
type Six<T> = readonly [T, T, T, T, T, T];

export interface Feature {
  title: string;
  text: string;
}

export interface ProjectStrings<Features extends readonly Feature[]> {
  tagline: string;
  features: Features;
  imageAlt: string;
  heroImageAlt: string;
}

export interface Strings {
  /** Native name of the language, shown in the language switcher. */
  languageName: string;
  meta: { title: string; description: string };
  /** Shown on translated pages only. */
  translationNote: string;
  nav: {
    label: string;
    projects: string;
    principles: string;
    support: string;
    contact: string;
    github: string;
    menu: string;
    language: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primary: string;
    secondary: string;
  };
  projects: {
    title: string;
    lead: string;
    latestRelease: string;
    viewOnGithub: string;
    install: string;
    items: {
      steward: ProjectStrings<Six<Feature>>;
      showrunner: ProjectStrings<Four<Feature>>;
    };
  };
  principles: {
    title: string;
    items: Four<Feature>;
  };
  support: {
    title: string;
    text: string;
    textOther: string;
    tableLabel: string;
    wallets: Record<WalletId, { currency: string; network: string }>;
    copy: string;
    copied: string;
    /** "{network}" is replaced with the network name. */
    copyAria: string;
    warning: string;
  };
  contact: {
    title: string;
    text: string;
    support: string;
  };
  footer: {
    madeBy: string;
  };
  notFound: {
    title: string;
    text: string;
    home: string;
  };
}
