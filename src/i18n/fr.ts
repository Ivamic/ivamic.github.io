import type { Strings } from './types';

export const fr: Strings = {
  languageName: 'Français',
  meta: {
    title: 'Ivamic — compagnons open source pour Immich',
    description:
      'Steward et Showrunner : des applications compagnons pour Immich, gratuites et auto-hébergées. Remettez vos photos sans GPS sur la carte et regardez vos albums comme des séries dans Jellyfin et Kodi.',
  },
  translationNote:
    'Cette page a été traduite avec l’aide de l’IA. La version anglaise fait foi.',
  nav: {
    label: 'Menu principal',
    projects: 'Projets',
    principles: 'Principes',
    support: 'Soutenir',
    contact: 'Contact',
    github: 'GitHub',
    menu: 'Menu',
    language: 'Langue',
  },
  hero: {
    eyebrow: 'Open source · Auto-hébergé · Pour Immich',
    title: 'Chaque souvenir à sa place\u00a0— et à portée de main.',
    lead: 'Des applications compagnons pour Immich : l’une remet vos photos sur la carte, l’autre amène vos vidéos personnelles sur la télévision, pour toute la famille. Elles tournent sur votre propre serveur — vos photos ne le quittent jamais.',
    primary: 'Voir les projets',
    secondary: 'Suivre sur GitHub',
  },
  projects: {
    title: 'Projets',
    lead: 'Deux applications indépendantes. Installez-en une, ou les deux, à côté d’Immich avec Docker Compose.',
    latestRelease: 'Dernière version',
    viewOnGithub: 'Voir sur GitHub',
    install: 'Installer',
    items: {
      steward: {
        tagline:
          'Remettez vos photos sans GPS sur la carte — plusieurs indices indépendants, une seule carte, à vous de choisir.',
        features: [
          { title: 'Voisines dans le temps', text: 'Le trajet entre les photos prises juste avant et juste après.' },
          { title: 'GeoCLIP', text: 'Géolocalisation dans le monde entier par un réseau de neurones, sur CPU ou GPU.' },
          { title: 'Photos similaires', text: 'Le même endroit dans votre propre bibliothèque, sous un autre angle ou en une autre saison.' },
          { title: 'Comparaison des détails', text: 'Les suggestions confirmées étaient justes à 1 km près 95 fois sur 100.' },
        ],
        imageAlt:
          'GeoCLIP et les voisines dans le temps sur une même carte satellite : une zone, le trajet entre les photos, une carte de chaleur',
        heroImageAlt:
          'Steward : des photos similaires du même endroit, confirmées par la comparaison des détails, sur une carte satellite',
      },
      showrunner: {
        tagline:
          'Vos albums Immich comme séries dans Jellyfin et Kodi — chaque vidéo un épisode, aucun fichier copié.',
        features: [
          { title: 'Album = série', text: 'Partagez un album dans Immich, et il apparaît sur la télévision.' },
          { title: 'Ses propres affiches', text: 'Dessinées à partir d’images des vidéos, en neuf styles, visages en vue.' },
          { title: 'Diaporamas des photos', text: 'Une vidéo par année, en musique, les photos changent en rythme.' },
          { title: 'Les personnes d’Immich', text: 'Visages et noms, tenus à l’écart de votre filmothèque.' },
        ],
        imageAlt: 'Un même album dessiné dans chacun des neuf styles d’image',
        heroImageAlt: 'Showrunner : des albums Immich comme séries dans Jellyfin, avec des affiches dessinées',
      },
    },
  },
  principles: {
    title: 'Construits sur les mêmes promesses',
    items: [
      {
        title: 'Le local d’abord',
        text: 'Tout tourne sur votre matériel. Ce qui enverrait une photo à l’extérieur ne s’exécute que si vous le demandez.',
      },
      {
        title: 'Vous gardez la main',
        text: 'Rien n’est écrit dans Immich sans votre confirmation, et chaque changement peut être annulé.',
      },
      {
        title: 'Aucune copie',
        text: 'Votre bibliothèque est lue, jamais déplacée ni dupliquée. Les dossiers générés peuvent être reconstruits à tout moment.',
      },
      {
        title: 'Ouvert à tous',
        text: 'AGPL-3.0, gratuit, en cinq langues, pensé pour des bibliothèques du monde entier.',
      },
    ],
  },
  support: {
    title: 'Soutenir les projets',
    text: 'Steward et Showrunner sont gratuits et développés sur le temps libre. S’ils vous ont fait gagner des heures, un don en cryptomonnaie aide les deux : les adresses sont les mêmes pour tous les projets.',
    textOther: 'Une étoile sur un dépôt, des rapports de bugs et parler des projets autour de vous aident aussi.',
    tableLabel: 'Adresses pour les dons',
    wallets: {
      trx: { currency: 'USDT', network: 'TRON (TRC-20)' },
      evm: {
        currency: 'ETH, USDT et autres jetons',
        network: 'Ethereum et réseaux EVM (Base, Polygon, Arbitrum…)',
      },
      sol: { currency: 'SOL', network: 'Solana' },
      btc: { currency: 'BTC', network: 'Bitcoin' },
    },
    copy: 'Copier',
    copied: 'Copié',
    copyAria: 'Copier l’adresse {network}',
    warning:
      'Vérifiez bien le réseau avant l’envoi : des fonds envoyés sur un autre réseau peuvent être perdus.',
  },
  contact: {
    title: 'Dites bonjour',
    text: 'Les bugs et les idées ont leur place dans les issues et les discussions, où la réponse aide aussi les autres. Pour tout ce qui est privé, écrivez par e-mail.',
    support: 'Soutenir les projets',
  },
  footer: {
    madeBy: 'Fait par Ivamic, sur son temps libre. Sans lien avec Immich, Jellyfin ou Kodi.',
  },
  notFound: {
    title: 'Page introuvable',
    text: 'Cette page n’existe pas, ou elle a été déplacée.',
    home: 'Aller à l’accueil',
  },
};
