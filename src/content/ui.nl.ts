// All user-visible text (Dutch). Code stays English.
export const ui = {
  home: {
    title: 'Kevin zoekt zijn vrienden',
    body: 'Scan de QR-code op het vogelhuisje om verder te gaan.',
  },
  notFound: {
    title: 'Pagina niet gevonden',
    body: 'Scan de QR-code op het vogelhuisje opnieuw.',
  },
  team: {
    label: 'Jullie team',
    invalid: 'We herkennen jullie team niet. Scan de QR-code op het vogelhuisje opnieuw.',
  },
  map: {
    placeholder: 'Kaart komt hier',
    outside: 'Je bent buiten de kaart.',
    targetLabel: 'Doel',
    youLabel: 'Jij',
    recenter: 'Naar mijn locatie',
},
  location: {
    start: 'Zet locatie aan',
    requesting: 'Even geduld, we zoeken jullie locatie…',
    denied: 'Locatie is geweigerd. Zet locatie aan in de instellingen van je browser en probeer opnieuw.',
    unavailable: 'Deze telefoon of browser kan de locatie niet bepalen.',
    error: 'We kunnen jullie locatie nu niet vinden. We blijven proberen.',
    distance: (meters: number) => `Nog ongeveer ${meters} m`,
    arrived: 'Jullie zijn er!',
    accuracy: (meters: number) => `Nauwkeurigheid: ±${meters} m`,
  },
} as const
