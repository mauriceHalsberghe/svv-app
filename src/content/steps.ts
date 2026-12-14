// One entry per QR-code page. The slug is the URL path: /<slug>?team=<team-id>
// The route list in App.tsx is generated from this array.
//
// Texts are Dutch UI text (placeholders for now).
// Coordinates are PLACEHOLDERS near the Gentbrugse Meersen: replace with the real spots.

import type { LatLngTuple } from 'leaflet'


export interface Step {
  slug: string
  title: string
  instruction: string
  target: { lat: number; lng: number; radiusM: number }
  route: LatLngTuple[]
}

export const steps: Step[] = [
  {
    slug: 'cables',
    title: 'De vogelbeelden',
    instruction: 'Wandel naar de vogelbeelden in het bos en kijk goed naar de kleuren. Kom daarna terug naar het vogelhuisje.',
    target: { lat: 51.0405, lng: 3.7705, radiusM: 25 },
    route: [
        [51.0398, 3.7688], // start: the birdhouse
        [51.0401, 3.7696],
        [51.0403, 3.7701],
        [51.0405, 3.7705], // = target
    ],
  },
  {
    slug: 'birdhouses',
    title: 'De vogelhuisjes',
    instruction: 'Zoek alle vogelhuisjes en tel ze. Kom daarna terug naar het vogelhuisje.',
    target: { lat: 51.0415, lng: 3.7745, radiusM: 25 },
    route: [
        [51.039627341330444, 3.7882052805181496], // start: the birdhouse
        [51.03933078668685, 3.7879215583457904],
        [51.039203406341215, 3.7875617747324597],
        [51.03917848053048, 3.7871538663022934],
        [51.0390260235389, 3.7869830862947467],
        [51.038835347100274, 3.7871198382928712],
        [51.03876118020976, 3.7872547199809463], // = target
    ],
  },
  {
    slug: 'hill',
    title: 'De heuvel',
    instruction: 'Ga naar de heuvel en doe een vogeldans, een vogelschreeuw of een vogelvlucht. Kom daarna terug naar het vogelhuisje.',
    target: { lat: 51.0385, lng: 3.7765, radiusM: 25 },
    route: [
        [51.0398, 3.7688], // start: the birdhouse
        [51.0401, 3.7696],
        [51.0403, 3.7701],
        [51.0405, 3.7705], // = target
    ],
  },
]
