import { areaMap } from '../../content/map'
import { ui } from '../../content/ui.nl'
import { toMapPercent, type LatLng } from '../../shared/geo'
import './MapView.css'

interface MapViewProps {
  user: LatLng | null
  target: LatLng
}

export function MapView({ user, target }: MapViewProps) {
  const targetPos = toMapPercent(target, areaMap.bounds)
  const userPos = user ? toMapPercent(user, areaMap.bounds) : null

  return (
    <div className="map">
      <div className="map-canvas" style={{ aspectRatio: areaMap.aspectRatio }}>
        {areaMap.image ? (
          <img className="map-image" src={areaMap.image} alt="" />
        ) : (
          <div className="map-placeholder">{ui.map.placeholder}</div>
        )}

        {targetPos.inside && (
          <div
            className="map-marker map-marker-target"
            style={{ left: `${targetPos.x}%`, top: `${targetPos.y}%` }}
            title={ui.map.targetLabel}
          />
        )}
        {userPos?.inside && (
          <div
            className="map-marker map-marker-user"
            style={{ left: `${userPos.x}%`, top: `${userPos.y}%` }}
            title={ui.map.youLabel}
          />
        )}
      </div>
      {userPos && !userPos.inside && <p className="map-note">{ui.map.outside}</p>}
    </div>
  )
}
