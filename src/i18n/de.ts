import type { Strings } from './types';

export const de: Strings = {
  languageName: 'Deutsch',
  meta: {
    title: 'Ivamic — Open-Source-Begleiter für Immich',
    description:
      'Steward und Showrunner: kostenlose, selbst gehostete Begleit-Apps für Immich. Bring Fotos ohne GPS zurück auf die Karte und sieh deine Alben als Serien in Jellyfin und Kodi.',
  },
  translationNote:
    'Diese Seite wurde mit Hilfe von KI übersetzt. Maßgeblich ist die englische Fassung.',
  nav: {
    label: 'Hauptmenü',
    projects: 'Projekte',
    principles: 'Grundsätze',
    support: 'Unterstützen',
    contact: 'Kontakt',
    github: 'GitHub',
    menu: 'Menü',
    language: 'Sprache',
  },
  hero: {
    eyebrow: 'Open Source · Selbst gehostet · Für Immich',
    title: 'Jede Erinnerung an ihrem Platz\u00a0— und immer griffbereit.',
    lead: 'Begleit-Apps für Immich: Die eine bringt deine Fotos zurück auf die Karte, die andere deine Heimvideos auf den Fernseher, für die ganze Familie. Sie laufen auf deiner eigenen Hardware — deine Fotos werden nie an fremde Dienste gesendet.',
    primary: 'Zu den Projekten',
    secondary: 'Auf GitHub folgen',
  },
  projects: {
    title: 'Projekte',
    lead: 'Zwei unabhängige Apps. Installiere eine oder beide neben Immich 3 oder 4, mit Docker Compose.',
    latestRelease: 'Neueste Version',
    viewOnGithub: 'Auf GitHub ansehen',
    install: 'Installieren',
    items: {
      steward: {
        tagline:
          'Finde heraus, wo deine Fotos ohne GPS entstanden sind. Steward schlägt den Ort vor, du bestätigst ihn, Immich bekommt den Standort.',
        features: [
          { title: 'Zeitliche Nachbarn', text: 'Die Route zwischen Fotos von kurz davor und danach.' },
          { title: 'GeoCLIP', text: 'Weltweite Geolokalisierung durch ein neuronales Netz, auf CPU oder GPU.' },
          { title: 'Ähnliche Fotos', text: 'Derselbe Ort in deiner eigenen Mediathek, aus anderem Winkel oder zu anderer Jahreszeit.' },
          { title: 'Detailabgleich', text: 'In der Familienmediathek des Autors lagen bestätigte Vorschläge in 95 von 100 Fällen auf 1 km genau richtig.' },
          { title: 'GPS-Tracks (Beta)', text: 'Wo ein Logger, eine Uhr oder ein Telefon zu dieser Zeit war: GPX, KML, Google-Zeitachse und mehr.' },
          { title: 'Der Tag (Beta)', text: 'Die Fotos all deiner Kameras auf einer Karte und einer Zeitskala, auch wenn eine Uhr falsch ging.' },
        ],
        imageAlt:
          'Ähnliche Fotos, GeoCLIP und zeitliche Nachbarn auf einer Satellitenkarte: Gebiete, die Route zwischen Fotos, eine Heatmap',
        heroImageAlt:
          'Steward: ähnliche Fotos desselben Ortes, durch Detailabgleich bestätigt, auf einer Satellitenkarte',
      },
      showrunner: {
        tagline:
          'Deine Immich-Alben als Serien in Jellyfin und Kodi — jedes Video eine Folge, keine Datei kopiert.',
        features: [
          { title: 'Album = Serie', text: 'Teile ein Album in Immich, und es erscheint auf dem Fernseher.' },
          { title: 'Eigene Bilder', text: 'Aus Einzelbildern der Videos gezeichnet, in neun Stilen, die Gesichter im Blick.' },
          { title: 'Diashows aus Fotos', text: 'Die besten Fotos jedes Jahres mit Musik: Sie wechseln passend zu ihr, schiefe Horizonte werden begradigt.' },
          { title: 'Personen aus Immich', text: 'Gesichter und Namen, getrennt von deiner Filmbibliothek.' },
        ],
        imageAlt: 'Ein Album, gezeichnet in jedem der neun Bildstile',
        heroImageAlt: 'Showrunner: Immich-Alben als Serien in Jellyfin, mit gezeichneten Postern',
      },
    },
  },
  principles: {
    title: 'Auf denselben Versprechen gebaut',
    items: [
      {
        title: 'Lokal zuerst',
        text: 'Die neuronalen Netze laufen auf deinen eigenen Computern, und deine Fotos werden nie an fremde Dienste gesendet.',
      },
      {
        title: 'Du behältst die Kontrolle',
        text: 'Kein Standort wird in Immich geschrieben, bevor du ihn bestätigst, und jeder geschriebene Standort lässt sich rückgängig machen.',
      },
      {
        title: 'Keine Kopien',
        text: 'Deine Mediathek wird gelesen, nie verschoben oder dupliziert. Erzeugte Ordner lassen sich jederzeit neu aufbauen.',
      },
      {
        title: 'Offen für alle',
        text: 'AGPL-3.0, kostenlos, in fünf Sprachen, für Mediatheken aus aller Welt.',
      },
    ],
  },
  support: {
    title: 'Die Projekte unterstützen',
    text: 'Steward und Showrunner sind kostenlos und entstehen in der Freizeit. Wenn sie dir Stunden erspart haben, hilft eine Spende in Kryptowährung beiden: Die Adressen sind für alle Projekte dieselben.',
    textOther: 'Ein Stern für ein Repository, Fehlermeldungen und das Weitererzählen helfen ebenfalls.',
    tableLabel: 'Adressen für Spenden',
    wallets: {
      trx: { currency: 'USDT', network: 'TRON (TRC-20)' },
      evm: {
        currency: 'ETH, USDT und andere Token',
        network: 'Ethereum und EVM-Netzwerke (Base, Polygon, Arbitrum…)',
      },
      sol: { currency: 'SOL', network: 'Solana' },
      btc: { currency: 'BTC', network: 'Bitcoin' },
    },
    copy: 'Kopieren',
    copied: 'Kopiert',
    copyAria: 'Adresse für {network} kopieren',
    warning:
      'Prüfe vor dem Senden bitte das Netzwerk: Über ein anderes Netzwerk gesendete Beträge können verloren gehen.',
  },
  contact: {
    title: 'Sag Hallo',
    text: 'Fehler und Ideen gehören am besten in Issues und Discussions, wo die Antwort auch anderen hilft. Für alles Private schreib eine E-Mail.',
    support: 'Die Projekte unterstützen',
  },
  footer: {
    madeBy: 'Von Ivamic, in der Freizeit gemacht. Nicht verbunden mit Immich, Jellyfin oder Kodi.',
  },
  notFound: {
    title: 'Seite nicht gefunden',
    text: 'Diese Seite gibt es nicht, oder sie ist umgezogen.',
    home: 'Zur Startseite',
  },
};
