import type { Strings } from './types';

export const en: Strings = {
  languageName: 'English',
  meta: {
    title: 'Ivamic — open-source companions for Immich',
    description:
      'Steward and Showrunner: free, self-hosted companion apps for Immich. Put photos without GPS back on the map and watch your albums as TV shows in Jellyfin and Kodi.',
  },
  translationNote: '',
  nav: {
    label: 'Main',
    projects: 'Projects',
    principles: 'Principles',
    support: 'Support',
    contact: 'Contact',
    github: 'GitHub',
    menu: 'Menu',
    language: 'Language',
  },
  hero: {
    eyebrow: 'Open source · Self-hosted · For Immich',
    title: 'Every memory in its place\u00a0— and within reach.',
    lead: 'Companion apps for Immich: one puts your photos back on the map, the other brings your home videos to the TV for the whole family. They run on your own hardware — your photos are never sent to outside services.',
    primary: 'See the projects',
    secondary: 'Follow on GitHub',
  },
  projects: {
    title: 'Projects',
    lead: 'Two independent apps. Install one, or both, next to Immich 3 or 4 with Docker Compose.',
    latestRelease: 'Latest release',
    viewOnGithub: 'View on GitHub',
    install: 'Install',
    items: {
      steward: {
        tagline:
          'Find out where your photos without GPS were taken. Steward suggests the place, you confirm it, Immich gets the location.',
        features: [
          { title: 'Time neighbors', text: 'The route between photos taken just before and after.' },
          { title: 'GeoCLIP', text: 'Worldwide geolocation by a neural network, on CPU or GPU.' },
          { title: 'Similar photos', text: 'The same place in your own library, another angle or season.' },
          { title: 'Matching details', text: 'On the author’s family library, confirmed suggestions were right within 1 km 95 times out of 100.' },
          { title: 'GPS tracks (beta)', text: 'Where a logger, watch or phone was at that time: GPX, KML, Google Timeline and more.' },
          { title: 'The Day (beta)', text: 'The photos of all your cameras on one map and one time scale, even if a clock was wrong.' },
        ],
        imageAlt:
          'Similar photos, GeoCLIP and time neighbors on one satellite map: areas, the route between photos, a heat map',
        heroImageAlt:
          'Steward: similar photos of the same place, confirmed by matching details, on a satellite map',
      },
      showrunner: {
        tagline:
          'Your Immich albums as TV shows in Jellyfin and Kodi — every video an episode, no files copied.',
        features: [
          { title: 'Album = show', text: 'Share an album in Immich, and it appears on the TV.' },
          { title: 'Posters of its own', text: 'Drawn from video frames in nine styles, faces kept in view.' },
          { title: 'Photo slideshows', text: 'The best photos of each year set to music: they change along with it, tilted horizons are levelled.' },
          { title: 'People from Immich', text: 'Faces and names, kept apart from your film library.' },
        ],
        imageAlt: 'One album drawn in each of the nine picture styles',
        heroImageAlt: 'Showrunner: Immich albums as shows in Jellyfin, with drawn posters',
      },
    },
  },
  principles: {
    title: 'Built on the same promises',
    items: [
      {
        title: 'Local first',
        text: 'The neural networks run on your own computers, and your photos are never sent to outside services.',
      },
      {
        title: 'You stay in charge',
        text: 'No location is written to Immich until you confirm it, and every location written can be undone.',
      },
      {
        title: 'No copies',
        text: 'Your library is read, never moved or duplicated. Generated folders can be rebuilt any time.',
      },
      {
        title: 'Open for everyone',
        text: 'AGPL-3.0, free, in five languages, made for libraries from anywhere in the world.',
      },
    ],
  },
  support: {
    title: 'Support the projects',
    text: 'Steward and Showrunner are free and made in spare time. If they saved you hours, a donation in cryptocurrency helps both: the addresses are the same for every project.',
    textOther: 'Starring a repository, reporting bugs and telling others about the projects help too.',
    tableLabel: 'Donation addresses',
    wallets: {
      trx: { currency: 'USDT', network: 'TRON (TRC-20)' },
      evm: {
        currency: 'ETH, USDT and other tokens',
        network: 'Ethereum and EVM networks (Base, Polygon, Arbitrum…)',
      },
      sol: { currency: 'SOL', network: 'Solana' },
      btc: { currency: 'BTC', network: 'Bitcoin' },
    },
    copy: 'Copy',
    copied: 'Copied',
    copyAria: 'Copy the {network} address',
    warning:
      'Please double-check the network before sending: funds sent over a different network may be lost.',
  },
  contact: {
    title: 'Say hello',
    text: 'Bugs and ideas are best in issues and discussions, where the answer helps others too. For anything private, write by email.',
    support: 'Support the projects',
  },
  footer: {
    madeBy: 'Made by Ivamic, in spare time. Not affiliated with Immich, Jellyfin or Kodi.',
  },
  notFound: {
    title: 'Page not found',
    text: 'This page does not exist, or it has moved.',
    home: 'Go to the home page',
  },
};
