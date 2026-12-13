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
  

  console.log(team?.color);
  
  return (
    <main className="page step">
      <header className="step-team">
        {team ? (
          <>
            <div className="step-avatar">
              <Avatar color={team.color.value} animal={team.animal.value} object={team.object.value} />
            </div>
            <div>
              <small>{ui.team.label}</small>
              <strong>{team.color.name} {team.animal.name} {team.object.name}</strong>
            </div>
          </>
        ) : (
          <p>{ui.team.invalid}</p>
        )}
      </header>

      <h1>{step.title}</h1>
      <p>{step.instruction}</p>

      <MapView user={position} target={step.target} />

      <section className="step-location">
        {(status === 'idle' || status === 'denied') && (
          <button type="button" onClick={start}>
            {ui.location.start}
          </button>
        )}
        {status === 'requesting' && <p>{ui.location.requesting}</p>}
        {status === 'denied' && <p>{ui.location.denied}</p>}
        {status === 'unavailable' && <p>{ui.location.unavailable}</p>}
        {status === 'error' && <p>{ui.location.error}</p>}
        {position && distance !== null && (
          <p>
            <strong>{arrived ? ui.location.arrived : ui.location.distance(distance)}</strong>
            <br />
            <small>{ui.location.accuracy(Math.round(position.accuracy))}</small>
          </p>
        )}
      </section>
    </main>
  )
}
