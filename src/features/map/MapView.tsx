import { useEffect, useMemo, useState } from 'react'
import { Circle, CircleMarker, MapContainer, Polyline, TileLayer, useMap } from 'react-leaflet'
import { latLngBounds, type LatLngTuple, type Map as LeafletMap } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { mapConfig } from '../../content/map'
import { ui } from '../../content/ui.nl'
import type { LatLng } from '../../shared/geo'
import type { GeoPosition } from './useGeolocation'
import './MapView.css'

interface MapViewProps {
  user: GeoPosition | null
  target: LatLng
  route: LatLngTuple[]
}

/** Zooms to the route once. It does not follow the user, so panning around stays possible. */
function FitToPoints({ points }: { points: LatLngTuple[] }) {
  const map = useMap()
  useEffect(() => {
    if (points.length === 0) return
    map.fitBounds(latLngBounds(points), { padding: [24, 24], maxZoom: 18 })
  }, [map, points])
  return null
}

export function MapView({ user, target, route }: MapViewProps) {
    const [map, setMap] = useState<LeafletMap | null>(null)

  // Stable array, so the map only fits once and not on every GPS update.
    const points = useMemo<LatLngTuple[]>(() => [...route, [target.lat, target.lng]], [route, target])
    const bounds = useMemo(() => latLngBounds(points).pad(1), [points])

  return (
    <div className="map">
      <div className="map-canvas">
        <MapContainer
        ref={setMap}
        className="map-leaflet"
        center={[target.lat, target.lng]}
        zoom={16}
        minZoom={mapConfig.minZoom}
        maxZoom={mapConfig.maxZoom}
        maxBounds={bounds}
        maxBoundsViscosity={1}
        scrollWheelZoom={false}
        >
          <TileLayer
            url={mapConfig.tileUrl}
            attribution={mapConfig.attribution}
            maxNativeZoom={mapConfig.maxNativeZoom}
            maxZoom={mapConfig.maxZoom}
            />
            
          <FitToPoints points={points} />

          <Polyline positions={route} pathOptions={{ color: '#000', weight: 4, dashArray: '8 8' }} />

          <CircleMarker
            center={[target.lat, target.lng]}
            radius={10}
            pathOptions={{ color: '#000', weight: 3, fillColor: '#fff', fillOpacity: 1 }}
          />

          {user && (
            <>
              <Circle
                center={[user.lat, user.lng]}
                radius={user.accuracy}
                pathOptions={{ color: '#000', weight: 1, fillColor: '#000', fillOpacity: 0.1 }}
              />
              <CircleMarker
                center={[user.lat, user.lng]}
                radius={8}
                pathOptions={{ color: '#fff', weight: 2, fillColor: '#000', fillOpacity: 1 }}
              />
            </>
          )}
        </MapContainer>
      </div>

      {user && map && (
        <button
          type="button"
          className="map-recenter"
          onClick={() => map.setView([user.lat, user.lng], Math.max(map.getZoom(), 17))}
        >
          {ui.map.recenter}
        </button>
      )}
    </div>
  )
}