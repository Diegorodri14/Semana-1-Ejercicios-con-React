// Elemento 2 — Alert
// Elemento 3 — Badge
// Elemento 4 — Button
import { useState } from 'react'

export default function Inicio() {
  const [cerrada, setCerrada] = useState(false)

  return (
    <div className="container mt-5 mb-4">

      {/* Elemento 2 — Alert: aviso normal, no muy elaborado */}
      {!cerrada && (
        <div className="alert alert-secondary d-flex justify-content-between align-items-start">
          <span>
            Subí una nota sobre Git que me hubiera servido cuando empecé.{' '}
            <a href="#notas" className="alert-link">Verla acá.</a>
          </span>
          <button className="btn-close ms-3" onClick={() => setCerrada(true)} />
        </div>
      )}

      {/* Presentación sin muchos adornos */}
      <div className="mt-4 mb-3">
        <h1 className="mb-2">Hola, soy Diego</h1>
        <p className="text-muted fs-5 mb-3">
          Aprendo a programar por mi cuenta y escribo sobre lo que voy descubriendo.
          Nada muy elaborado, solo notas para no olvidar.
        </p>

        {/* Elemento 3 — Badges: simples, sin colores de todos lados */}
        <div className="mb-4">
          <span className="badge bg-dark me-1">JavaScript</span>
          <span className="badge bg-dark me-1">React</span>
          <span className="badge bg-dark me-1">CSS</span>
          <span className="badge bg-dark me-1">Git</span>
          <span className="badge bg-secondary">Node.js</span>
        </div>

        {/* Elemento 4 — Buttons: dos, simples */}
        <a href="#notas" className="btn btn-dark me-2">Ver notas</a>
        <a href="#sobre-mi" className="btn btn-outline-dark">Sobre mí</a>
      </div>

    </div>
  )
}
