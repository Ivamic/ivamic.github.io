import type { ImageMetadata } from 'astro';
import stewardHero from '../assets/images/steward-confirmed-by-details.webp';
import stewardShot from '../assets/images/steward-several-modules.webp';
import showrunnerHero from '../assets/images/showrunner-jellyfin-artwork-shows.webp';
import showrunnerShot from '../assets/images/showrunner-artwork-styles.webp';

export type ProjectId = 'steward' | 'showrunner';
export type Accent = 'blue' | 'orange' | 'pink' | 'teal';

export interface Project {
  id: ProjectId;
  name: string;
  owner: string;
  repo: string;
  /** Used when the GitHub API is unavailable at build time. */
  fallbackVersion: string;
  logo: string;
  license: string;
  languages: string;
  /** Accent color of each of the four features, in the same order as the texts. */
  featureAccents: readonly [Accent, Accent, Accent, Accent];
  heroImage: ImageMetadata;
  image: ImageMetadata;
}

export const projects: readonly Project[] = [
  {
    id: 'steward',
    name: 'Steward for Immich',
    owner: 'Ivamic',
    repo: 'immich-steward',
    fallbackVersion: 'v0.14.0',
    logo: '/images/steward-logo.svg',
    license: 'AGPL-3.0',
    languages: 'en, de, fr, it, ru',
    featureAccents: ['blue', 'orange', 'pink', 'teal'],
    heroImage: stewardHero,
    image: stewardShot,
  },
  {
    id: 'showrunner',
    name: 'Showrunner for Immich',
    owner: 'Ivamic',
    repo: 'immich-showrunner',
    fallbackVersion: 'v0.4.1',
    logo: '/images/showrunner-logo.svg',
    license: 'AGPL-3.0',
    languages: 'en, de, fr, it, ru',
    featureAccents: ['orange', 'blue', 'pink', 'teal'],
    heroImage: showrunnerHero,
    image: showrunnerShot,
  },
];

export const repoUrl = (p: Project): string => `https://github.com/${p.owner}/${p.repo}`;

export const GITHUB_PROFILE = 'https://github.com/Ivamic';
export const CONTACT_EMAIL = 'ivamic@proton.me';
