// One entry per QR-code page. The slug is the URL path: /<slug>?team=<team-id>
// The route list in App.tsx is generated from this array.
//
// Texts are Dutch UI text (placeholders for now).
// Coordinates are PLACEHOLDERS near the Gentbrugse Meersen: replace with the real spots.

export interface Step {
  slug: string
  title: string
  instruction: string
  target: { lat: number; lng: number; radiusM: number }
}

export const steps: Step[] = [
  {
    slug: 'cables',
    title: 'De vogelbeelden',
    instruction: 'Wandel naar de vogelbeelden in het bos en kijk goed naar de kleuren. Kom daarna terug naar het vogelhuisje.',
    target: { lat: 51.0405, lng: 3.7705, radiusM: 25 },
  },
  {
    slug: 'birdhouses',
    title: 'De vogelhuisjes',
    instruction: 'Zoek alle vogelhuisjes en tel ze. Kom daarna terug naar het vogelhuisje.',
    target: { lat: 51.0415, lng: 3.7745, radiusM: 25 },
  },
  {
    slug: 'hill',
    title: 'De heuvel',
    instruction: 'Ga naar de heuvel en doe een vogeldans, een vogelschreeuw of een vogelvlucht. Kom daarna terug naar het vogelhuisje.',
    target: { lat: 51.0385, lng: 3.7765, radiusM: 25 },
  },
]
