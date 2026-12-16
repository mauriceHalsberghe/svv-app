import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Circle, CircleMarker, MapContainer, Marker, Polyline, TileLayer, useMap } from 'react-leaflet'
import { divIcon, latLngBounds, type LatLngTuple, type Map as LeafletMap } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { mapConfig } from '../../content/map'
import { ui } from '../../content/ui.nl'
import type { LatLng } from '../../shared/geo'
import { colors } from '../../shared/theme'
import type { GeoPosition } from './useGeolocation'
import './MapView.css'

interface MapViewProps {
  user: GeoPosition | null
  target: LatLng
  route: LatLngTuple[]
  /** Shown centered on top of the map, e.g. the "turn on location" button. */
  overlay?: ReactNode
  /** Greys the map out and blocks touch, e.g. until location is turned on. */
  locked?: boolean
}

// Black flag with a swallowtail end. Used for the target marker and the "to target" button.
// The white outline makes it stand out on the map.
const finishSvg = (size: number) => `
  <svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true">
    <g stroke="${colors.white}" stroke-width="3" stroke-linejoin="round">
      <path d="M5 2v20"/>
      <path d="M6 3h14l-3 5 3 5H6z" fill="${colors.white}"/>
    </g>
    <path d="M5 2v20" stroke="${colors.greenDeep}" stroke-width="2"/>
    <path d="M6 3h14l-3 5 3 5H6z" fill="${colors.greenDeep}"/>
  </svg>`

// Anchored at the foot of the pole, which stands on the target.
const finishIcon = divIcon({
  className: 'map-finish',
  html: finishSvg(44),
  iconSize: [44, 44],
  iconAnchor: [9, 40],
})

/** Drops the "Leaflet" link and flag from the credits; only the map credits stay. */
function HideLeafletPrefix() {
  const map = useMap()
  useEffect(() => {
    map.attributionControl.setPrefix(false)
  }, [map])
  return null
}

/** Zooms to the route once. It does not follow the user, so panning around stays possible. */
function FitToPoints({ points }: { points: LatLngTuple[] }) {
  const map = useMap()
  useEffect(() => {
    if (points.length === 0) return
    map.fitBounds(latLngBounds(points), { padding: [48, 48], maxZoom: 18 })
  }, [map, points])
  return null
}

export function MapView({ user, target, route, overlay, locked = false }: MapViewProps) {
  const [map, setMap] = useState<LeafletMap | null>(null)

  // Stable array, so the map only fits once and not on every GPS update.
  const points = useMemo<LatLngTuple[]>(() => [...route, [target.lat, target.lng]], [route, target])
  const bounds = useMemo(() => latLngBounds(points).pad(mapConfig.boundsPadding), [points])

  const focus = (lat: number, lng: number) => map?.flyTo([lat, lng], Math.max(map.getZoom(), 18))

  return (
    <div className={locked ? 'map map--locked' : 'map'}>
      <MapContainer
        ref={setMap}
        className="map-leaflet"
        center={[target.lat, target.lng]}
        zoom={16}
        minZoom={mapConfig.minZoom}
        maxZoom={mapConfig.maxZoom}
        maxBounds={mapConfig.limitBounds ? bounds : undefined}
        maxBoundsViscosity={1}
        scrollWheelZoom={false}
      >
        <TileLayer
          url={mapConfig.tileUrl}
          attribution={mapConfig.attribution}
          maxNativeZoom={mapConfig.maxNativeZoom}
          maxZoom={mapConfig.maxZoom}
        />

        <HideLeafletPrefix />
        <FitToPoints points={points} />

        <Polyline positions={route} pathOptions={{ color: colors.orange, weight: 5, dashArray: '10 8', lineCap: 'round' }} />

        <Marker position={[target.lat, target.lng]} icon={finishIcon} title={ui.map.targetLabel} />

        {user && (
          <>
            <Circle
              center={[user.lat, user.lng]}
              radius={user.accuracy}
              pathOptions={{ color: colors.orange, weight: 1, fillColor: colors.orange, fillOpacity: 0.12 }}
            />
            <CircleMarker
              center={[user.lat, user.lng]}
              radius={9}
              pathOptions={{ color: colors.white, weight: 3, fillColor: colors.orange, fillOpacity: 1 }}
            />
          </>
        )}
      </MapContainer>

      {map && !locked && (
        <div className="map-controls">
          {user && (
            <button
              type="button"
              className="map-control"
              aria-label={ui.map.recenter}
              title={ui.map.recenter}
              onClick={() => focus(user.lat, user.lng)}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="12" cy="12" r="3" fill="currentColor" />
                <path d="M12 1v4M12 19v4M1 12h4M19 12h4" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
          )}
          <button
            type="button"
            className="map-control"
            aria-label={ui.map.toTarget}
            title={ui.map.toTarget}
            onClick={() => focus(target.lat, target.lng)}
          >
            <span className="map-control-icon" dangerouslySetInnerHTML={{ __html: finishSvg(24) }} />
          </button>
        </div>
      )}

      {overlay && <div className="map-overlay">{overlay}</div>}
    </div>
  )
}
