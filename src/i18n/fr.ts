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
    lead: 'Des applications compagnons pour Immich : l’une remet vos photos sur la carte, l’autre amène vos vidéos personnelles sur la télévision, pour toute la famille. Elles tournent sur votre propre matériel — vos photos ne sont jamais envoyées à des services extérieurs.',
    primary: 'Voir les projets',
    secondary: 'Suivre sur GitHub',
  },
  projects: {
    title: 'Projets',
    lead: 'Deux applications indépendantes. Installez-en une, ou les deux, à côté d’Immich 3 ou 4 avec Docker Compose.',
    latestRelease: 'Dernière version',
    viewOnGithub: 'Voir sur GitHub',
    install: 'Installer',
    items: {
      steward: {
        tagline:
          'Découvrez où ont été prises vos photos sans GPS. Steward propose le lieu, vous le confirmez, Immich reçoit la position.',
        features: [
          { title: 'Voisines dans le temps', text: 'Le trajet entre les photos prises juste avant et juste après.' },
          { title: 'GeoCLIP', text: 'Géolocalisation dans le monde entier par un réseau de neurones, sur CPU ou GPU.' },
          { title: 'Photos similaires', text: 'Le même endroit dans votre propre bibliothèque, sous un autre angle ou en une autre saison.' },
          { title: 'Comparaison des détails', text: 'Dans la photothèque familiale de l’auteur, les suggestions confirmées étaient justes à moins de 1 km 95 fois sur 100.' },
          { title: 'Traces GPS (bêta)', text: 'Où se trouvait un enregistreur, une montre ou un téléphone à ce moment : GPX, KML, Google Timeline et d’autres.' },
          { title: 'Le Jour (bêta)', text: 'Les photos de tous vos appareils sur une seule carte et une seule échelle de temps, même si une horloge était fausse.' },
        ],
        imageAlt:
          'Les photos similaires, GeoCLIP et les voisines dans le temps sur une même carte satellite : des zones, le trajet entre les photos, une carte de chaleur',
        heroImageAlt:
          'Steward : des photos similaires du même endroit, confirmées par la comparaison des détails, sur une carte satellite',
      },
      showrunner: {
        tagline:
          'Vos albums Immich comme séries dans Jellyfin et Kodi — chaque vidéo un épisode, aucun fichier copié.',
        features: [
          { title: 'Album = série', text: 'Partagez un album dans Immich, et il apparaît sur la télévision.' },
          { title: 'Ses propres affiches', text: 'Dessinées à partir d’images des vidéos, en neuf styles, visages en vue.' },
          { title: 'Diaporamas des photos', text: 'Les meilleures photos de chaque année en musique : elles changent avec elle, les horizons penchés sont redressés.' },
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
        text: 'Les réseaux de neurones tournent sur vos propres ordinateurs, et vos photos ne sont jamais envoyées à des services extérieurs.',
      },
      {
        title: 'Vous gardez la main',
        text: 'Aucun lieu n’est écrit dans Immich avant que vous le confirmiez, et chaque lieu écrit peut être annulé.',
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
