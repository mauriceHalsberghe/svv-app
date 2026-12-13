import type { MapBounds } from '../content/map'

export interface LatLng {
  lat: number
  lng: number
}

const EARTH_RADIUS_M = 6371000

/** Haversine distance in meters. */
export function distanceMeters(a: LatLng, b: LatLng): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2
  return 2 * EARTH_RADIUS_M * Math.asin(Math.sqrt(h))
}

/**
 * Position on the map image as percentages (0-100).
 * Linear mapping is accurate enough for an area of a few hundred meters.
 */
export function toMapPercent(point: LatLng, bounds: MapBounds) {
  const x = ((point.lng - bounds.west) / (bounds.east - bounds.west)) * 100
  const y = ((bounds.north - point.lat) / (bounds.north - bounds.south)) * 100
  const inside = x >= 0 && x <= 100 && y >= 0 && y <= 100
  return { x, y, inside }
}
