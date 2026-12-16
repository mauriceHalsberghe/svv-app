// The map is a flat image that covers exactly the area between these corners.
// PLACEHOLDER: bounds are rough, replace them with the real corners of your map image.
// When you have the image: put it in public/assets/maps/ and set `image` below.

export interface MapBounds {
  north: number
  south: number
  east: number
  west: number
}

export const areaMap: { image: string | null; bounds: MapBounds; aspectRatio: string } = {
  image: null, // e.g. '/assets/maps/meersen.png'
  bounds: { north: 51.046, south: 51.034, east: 3.782, west: 3.764 },
  aspectRatio: '4 / 3', // width / height of the image
}

export const mapConfig = {
  // Map style. Free, no API key needed (fair use: fine for a school project).
  // Swap tileUrl + attribution for another one from this list:
  //   OSM France HOT (soft colours, current):
  //     'https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png'
  //     '&copy; OpenStreetMap &copy; OSM France'
  //   OpenStreetMap standard (the old style):
  //     'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
  //     '&copy; OpenStreetMap'
  //   OpenStreetMap German style (calmer colours):
  //     'https://tile.openstreetmap.de/{z}/{x}/{y}.png'
  //     '&copy; OpenStreetMap'
  //   CyclOSM (paths stand out):
  //     'https://{s}.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png'
  //     '&copy; OpenStreetMap &copy; CyclOSM'
  // CARTO and Stadia now need an API key, so they are not in this list.
  tileUrl: 'https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png',
  // Required by the map licences: keep the credit visible (it is styled small in MapView.css).
  attribution: '&copy; OpenStreetMap &copy; OSM France',
  maxNativeZoom: 20, // last zoom the provider really has
  maxZoom: 21,       // how far the map may zoom, stretching the 19 tiles
  minZoom: 15,      // how far you may zoom out
  limitBounds: false, // TESTING: false lets you pan anywhere. Set to true for the real walk.
  boundsPadding: 4, // how far you may pan away from the route, in route-sizes
}
