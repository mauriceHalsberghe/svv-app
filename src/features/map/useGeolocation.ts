import { useCallback, useEffect, useRef, useState } from 'react'
import type { LatLng } from '../../shared/geo'

export type GeoStatus = 'idle' | 'requesting' | 'tracking' | 'denied' | 'unavailable' | 'error'

export interface GeoPosition extends LatLng {
  accuracy: number
}

/**
 * Tracks the user's position with watchPosition.
 * Call start() from a button press (browsers prefer a user gesture for the permission prompt).
 * Note: geolocation only works on https:// (or localhost).
 */
export function useGeolocation() {
  const [status, setStatus] = useState<GeoStatus>(() =>
    'geolocation' in navigator ? 'idle' : 'unavailable',
  )
  const [position, setPosition] = useState<GeoPosition | null>(null)
  const watchId = useRef<number | null>(null)

  const stop = useCallback(() => {
    if (watchId.current !== null) {
      navigator.geolocation.clearWatch(watchId.current)
      watchId.current = null
    }
  }, [])

  const start = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setStatus('unavailable')
      return
    }
    if (watchId.current !== null) return

    setStatus('requesting')
    watchId.current = navigator.geolocation.watchPosition(
      (p) => {
        setPosition({ lat: p.coords.latitude, lng: p.coords.longitude, accuracy: p.coords.accuracy })
        setStatus('tracking')
      },
      (e) => {
        if (e.code === e.PERMISSION_DENIED) {
          stop()
          setStatus('denied')
        } else {
          // Timeout or no signal: keep watching, the next fix will set 'tracking' again.
          setStatus('error')
        }
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 },
    )
  }, [stop])

  useEffect(() => stop, [stop])

  return { status, position, start }
}
