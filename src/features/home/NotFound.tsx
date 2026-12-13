import { ui } from '../../content/ui.nl'

export function NotFound() {
  return (
    <main className="page">
      <h1>{ui.notFound.title}</h1>
      <p>{ui.notFound.body}</p>
    </main>
  )
}
