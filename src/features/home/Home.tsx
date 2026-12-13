import { ui } from '../../content/ui.nl'

export function Home() {
  return (
    <main className="page">
      <h1>{ui.home.title}</h1>
      <p>{ui.home.body}</p>
    </main>
  )
}
