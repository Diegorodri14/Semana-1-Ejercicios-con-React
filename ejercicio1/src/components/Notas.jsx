// Elemento 8  — Cards (notas)
// Elemento 9  — Pagination
// Elemento 10 — Accordion (preguntas)
import { useState } from 'react'

const NOTAS = [
  { cat: 'Git',        titulo: 'Git: lo que necesitaba saber desde el día uno',       fecha: '10 Mar 2025' },
  { cat: 'JavaScript', titulo: 'async/await me costó más de lo que esperaba',          fecha: '3 Mar 2025'  },
  { cat: 'CSS',        titulo: 'Entendí Flexbox después del tercer intento fallido',   fecha: '24 Feb 2025' },
  { cat: 'React',      titulo: 'Hice mi primer componente y se rompió todo',           fecha: '17 Feb 2025' },
  { cat: 'Opinión',    titulo: 'Seis meses programando: lo que nadie me advirtió',     fecha: '10 Feb 2025' },
  { cat: 'Node.js',    titulo: 'Crear un servidor fue más fácil de lo que pensé',      fecha: '3 Feb 2025'  },
]

const PREGUNTAS = [
  {
    q: '¿Por dónde empezaste?',
    r: 'Con HTML. Vi un tutorial en YouTube, hice una página horrible y me enganchó. De eso hace un año.'
  },
  {
    q: '¿Cuántas horas le dedicas al día?',
    r: 'Varía mucho. Hay semanas que no abro el editor. Hay días que me quedo hasta tarde. No me estreso por eso, igual sigo volviendo.'
  },
  {
    q: '¿Qué fue lo más difícil?',
    r: 'JavaScript. Tardé semanas en entender el scope y el async. Todavía a veces me confundo.'
  },
]

const POR_PAG = 3

export default function Notas() {
  const [pag,     setPag]     = useState(1)
  const [abierto, setAbierto] = useState(null)
  const total = Math.ceil(NOTAS.length / POR_PAG)
  const items = NOTAS.slice((pag - 1) * POR_PAG, pag * POR_PAG)

  return (
    <div className="container my-5" id="notas">
      <h2 className="mb-1">Notas</h2>
      <p className="text-muted mb-4">Cosas que fui escribiendo para no olvidar.</p>

      {/* Elemento 8 — Cards: simples, sin header de colores */}
      <div className="row g-3 mb-3">
        {items.map(n => (
          <div key={n.titulo} className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <small className="text-muted">{n.cat} · {n.fecha}</small>
                <p className="card-text mt-1 fw-semibold">{n.titulo}</p>
              </div>
              <div className="card-footer bg-white border-top-0">
                <a href="#" className="text-dark small">leer →</a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Elemento 9 — Pagination */}
      <nav className="mb-5">
        <ul className="pagination pagination-sm">
          <li className={`page-item ${pag === 1 ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => setPag(p => p - 1)}>← anterior</button>
          </li>
          {Array.from({ length: total }, (_, i) => i + 1).map(n => (
            <li key={n} className={`page-item ${pag === n ? 'active' : ''}`}>
              <button className="page-link" onClick={() => setPag(n)}>{n}</button>
            </li>
          ))}
          <li className={`page-item ${pag === total ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => setPag(p => p + 1)}>siguiente →</button>
          </li>
        </ul>
      </nav>

      {/* Elemento 10 — Accordion: preguntas que me hacen */}
      <h4 className="mb-3">Cosas que me preguntan</h4>
      <div className="accordion">
        {PREGUNTAS.map((p, i) => (
          <div key={i} className="accordion-item">
            <h2 className="accordion-header">
              <button
                className={`accordion-button ${abierto !== i ? 'collapsed' : ''}`}
                onClick={() => setAbierto(abierto === i ? null : i)}
              >
                {p.q}
              </button>
            </h2>
            <div className={`accordion-collapse collapse ${abierto === i ? 'show' : ''}`}>
              <div className="accordion-body text-muted">{p.r}</div>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}
