import type { Strings } from './types';

export const it: Strings = {
  languageName: 'Italiano',
  meta: {
    title: 'Ivamic — app open source per Immich',
    description:
      'Steward e Showrunner: app gratuite e self-hosted che affiancano Immich. Rimetti sulla mappa le foto senza GPS e guarda i tuoi album come serie in Jellyfin e Kodi.',
  },
  translationNote:
    'Questa pagina è stata tradotta con l’aiuto dell’IA. Il testo di riferimento è quello inglese.',
  nav: {
    label: 'Menu principale',
    projects: 'Progetti',
    principles: 'Principi',
    support: 'Sostieni',
    contact: 'Contatti',
    github: 'GitHub',
    menu: 'Menu',
    language: 'Lingua',
  },
  hero: {
    eyebrow: 'Open source · Self-hosted · Per Immich',
    title: 'Ogni ricordo al suo posto\u00a0— e a portata di mano.',
    lead: 'App che affiancano Immich: una rimette le tue foto sulla mappa, l’altra porta i video di casa sulla TV, per tutta la famiglia. Girano sul tuo hardware — le tue foto non vengono mai inviate a servizi esterni.',
    primary: 'Scopri i progetti',
    secondary: 'Segui su GitHub',
  },
  projects: {
    title: 'Progetti',
    lead: 'Due app indipendenti. Installane una, o entrambe, accanto a Immich 3 o 4 con Docker Compose.',
    latestRelease: 'Ultima versione',
    viewOnGithub: 'Vedi su GitHub',
    install: 'Installa',
    items: {
      steward: {
        tagline:
          'Scopri dove sono state scattate le tue foto senza GPS. Steward suggerisce il luogo, tu lo confermi, Immich riceve la posizione.',
        features: [
          { title: 'Vicine nel tempo', text: 'Il tragitto tra le foto scattate poco prima e poco dopo.' },
          { title: 'GeoCLIP', text: 'Geolocalizzazione in tutto il mondo con una rete neurale, su CPU o GPU.' },
          { title: 'Foto simili', text: 'Lo stesso luogo nella tua libreria, da un’altra angolazione o in un’altra stagione.' },
          { title: 'Confronto dei dettagli', text: 'Nella libreria di famiglia dell’autore i suggerimenti confermati erano giusti entro 1 km 95 volte su 100.' },
          { title: 'Tracce GPS (beta)', text: 'Dov’era in quel momento un registratore, un orologio o un telefono: GPX, KML, Google Timeline e altri.' },
          { title: 'Il Giorno (beta)', text: 'Le foto di tutte le tue fotocamere su una mappa e una scala del tempo, anche se un orologio era sbagliato.' },
        ],
        imageAlt:
          'Foto simili, GeoCLIP e le vicine nel tempo su un’unica mappa satellitare: delle aree, il tragitto tra le foto, una mappa di calore',
        heroImageAlt:
          'Steward: foto simili dello stesso luogo, confermate dal confronto dei dettagli, su una mappa satellitare',
      },
      showrunner: {
        tagline:
          'I tuoi album di Immich come serie in Jellyfin e Kodi — ogni video un episodio, nessun file copiato.',
        features: [
          { title: 'Album = serie', text: 'Condividi un album in Immich, e compare sulla TV.' },
          { title: 'Immagini proprie', text: 'Disegnate dai fotogrammi dei video in nove stili, con i volti in vista.' },
          { title: 'Presentazioni delle foto', text: 'Le foto migliori di ogni anno in musica: cambiano insieme a lei, gli orizzonti storti vengono raddrizzati.' },
          { title: 'Le persone di Immich', text: 'Volti e nomi, separati dalla tua cineteca.' },
        ],
        imageAlt: 'Un album disegnato in ciascuno dei nove stili',
        heroImageAlt: 'Showrunner: album di Immich come serie in Jellyfin, con locandine disegnate',
      },
    },
  },
  principles: {
    title: 'Costruiti sulle stesse promesse',
    items: [
      {
        title: 'Prima di tutto in locale',
        text: 'Le reti neurali girano sui tuoi computer e le tue foto non vengono mai inviate a servizi esterni.',
      },
      {
        title: 'Decidi tu',
        text: 'Nessuna posizione viene scritta in Immich finché non la confermi, e ogni posizione scritta si può annullare.',
      },
      {
        title: 'Nessuna copia',
        text: 'La tua libreria viene letta, mai spostata o duplicata. Le cartelle generate si possono ricreare in qualsiasi momento.',
      },
      {
        title: 'Aperti a tutti',
        text: 'AGPL-3.0, gratuiti, in cinque lingue, pensati per librerie di tutto il mondo.',
      },
    ],
  },
  support: {
    title: 'Sostieni i progetti',
    text: 'Steward e Showrunner sono gratuiti e sviluppati nel tempo libero. Se ti hanno fatto risparmiare ore, una donazione in criptovaluta aiuta entrambi: gli indirizzi sono gli stessi per ogni progetto.',
    textOther: 'Anche una stella a un repository, le segnalazioni di bug e il passaparola aiutano.',
    tableLabel: 'Indirizzi per le donazioni',
    wallets: {
      trx: { currency: 'USDT', network: 'TRON (TRC-20)' },
      evm: {
        currency: 'ETH, USDT e altri token',
        network: 'Ethereum e reti EVM (Base, Polygon, Arbitrum…)',
      },
      sol: { currency: 'SOL', network: 'Solana' },
      btc: { currency: 'BTC', network: 'Bitcoin' },
    },
    copy: 'Copia',
    copied: 'Copiato',
    copyAria: 'Copia l’indirizzo {network}',
    warning:
      'Controlla bene la rete prima dell’invio: i fondi inviati su un’altra rete possono andare persi.',
  },
  contact: {
    title: 'Fatti sentire',
    text: 'Bug e idee trovano il posto migliore in issues e discussions, dove la risposta aiuta anche gli altri. Per le questioni private, scrivi per email.',
    support: 'Sostieni i progetti',
  },
  footer: {
    madeBy: 'Fatto da Ivamic, nel tempo libero. Non affiliato a Immich, Jellyfin o Kodi.',
  },
  notFound: {
    title: 'Pagina non trovata',
    text: 'Questa pagina non esiste, o è stata spostata.',
    home: 'Vai alla home',
  },
};
