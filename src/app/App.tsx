import { Route, Routes } from 'react-router-dom'
import { steps } from '../content/steps'
import { StepPage } from '../features/step/StepPage'
import { Home } from '../features/home/Home'
import { NotFound } from '../features/home/NotFound'

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* One route per step, generated from content/steps.ts */}
      {steps.map((step) => (
        <Route key={step.slug} path={step.slug} element={<StepPage step={step} />} />
      ))}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
