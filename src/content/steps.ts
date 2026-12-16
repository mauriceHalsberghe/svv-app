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
    title: 'De vogelbeeldjes',
    instruction: 'Wandel naar de vogelbeelden in het bos. Elke vogel hoort bij een maand en heeft een snavel in een andere kleur. Onthoud welke kleur bij welke maand hoort en kom dan terug naar het vogelhuisje.',
    target: { lat: 51.040165801073634, lng: 3.784739705239659, radiusM: 25 },
    route: [
        [51.03962287333521, 3.788172930745512], // start: the birdhouse
        [51.03981532572288, 3.7876500200292798],
        [51.0399839499048, 3.7868051040405724],
        [51.04010195403569, 3.785973615065986],
        [51.04012794536553, 3.785256956701999],
        [51.04010093567323, 3.7847607721351246],
        [51.040165801073634, 3.784739705239659], // = target
    ],
  },
  {
    slug: 'birdhouses',
    title: 'De vogelhuisjes',
    instruction: 'Ga naar de vogelhuisjes, tel ze en onthoud ze goed. Vergeet er geen! Kom dan terug naar het vogelhuisje.',
    target: { lat: 51.03876118020976, lng: 3.7872547199809463, radiusM: 25 },
    route: [
        [51.03962287333521, 3.788172930745512], // start: the birdhouse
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
    target: { lat: 51.038844172294404, lng: 3.7884238833458643, radiusM: 25 },
    route: [
        [51.03962287333521, 3.788172930745512], // start: the birdhouse
        [51.03935043722514, 3.7879430936662986],
        [51.03917105668813, 3.7879526547829294],
        [51.03906639459949, 3.7880934808357325],
        [51.03903892952216, 3.788270537648036],
        [51.03898226526373, 3.7885401064504984],
        [51.038916197346545, 3.788659601499824],
        [51.03885449871322, 3.7887048925952604],
        [51.03878604412701, 3.7886909249619354],
        [51.03877058129726, 3.788614839346376],
        [51.038844172294404, 3.7884238833458643], // = target
    ],
  },
]
