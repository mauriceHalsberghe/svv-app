import { useSearchParams } from 'react-router-dom'
import type { Step } from '../../content/steps'
import { ui } from '../../content/ui.nl'
import { Avatar } from '../../shared/Avatar/Avatar'
import { distanceMeters } from '../../shared/geo'
import { parseTeam } from '../../shared/team'
import { MapView } from '../map/MapView'
import { useGeolocation } from '../map/useGeolocation'
import './StepPage.css'

export function StepPage({ step }: { step: Step }) {
  const [params] = useSearchParams()
  const team = parseTeam(params.get('team'))
  const { status, position, start } = useGeolocation()

  const distance = position ? Math.round(distanceMeters(position, step.target)) : null
  const arrived = distance !== null && distance <= step.target.radiusM

  const overlay =
    status === 'idle' || status === 'denied' ? (
      <button type="button" className="step-start" onClick={start}>
        {ui.location.start}
      </button>
    ) : status === 'requesting' ? (
      <p className="step-requesting">{ui.location.requesting}</p>
    ) : null

  return (
    <main className="page step">
      <header className="step-team">
        {team ? (
          <>
            <h1>{step.title}</h1>
            <div className="step-avatar">
              <Avatar {...team.appearance} />
            </div>
          </>
        ) : (
          <p>{ui.team.invalid}</p>
        )}
      </header>

      <div className="step-intro">
        <p>{step.instruction}</p>
      </div>

      <MapView
        user={position}
        target={step.target}
        route={step.route}
        overlay={overlay}
        locked={overlay !== null}
      />

      <section className="step-location">
        {status === 'denied' && <p>{ui.location.denied}</p>}
        {status === 'unavailable' && <p>{ui.location.unavailable}</p>}
        {status === 'error' && <p>{ui.location.error}</p>}
        {position && distance !== null && (
          <p>
            <strong>{arrived ? ui.location.arrived : ui.location.distance(distance)}</strong>
          </p>
        )}
      </section>
    </main>
  )
}
