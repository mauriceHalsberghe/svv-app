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
  tileUrl: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxNativeZoom: 20, // last zoom the provider really has (16 for Watercolor)
  maxZoom: 21,       // how far the map may zoom, stretching the 19 tiles
  minZoom: 15,      // how far you may zoom out
  limitBounds: false, // TESTING: false lets you pan anywhere. Set to true for the real walk.
  boundsPadding: 4, // how far you may pan away from the route, in route-sizes
}
