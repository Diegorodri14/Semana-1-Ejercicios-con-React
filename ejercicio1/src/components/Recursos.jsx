// Elemento 11 — Tabs
// Elemento 12 — Table
import { useState } from 'react'

const RECURSOS = {
  sitios: [
    { nombre: 'MDN Web Docs',     nota: 'Lo abro casi todos los días para consultar algo.',      gratis: true  },
    { nombre: 'The Odin Project', nota: 'Por aquí empecé. Es largo pero no te salta pasos.',     gratis: true  },
    { nombre: 'freeCodeCamp',     nota: 'Para practicar. Los proyectos están bien pensados.',    gratis: true  },
    { nombre: 'Scrimba',          nota: 'Pagué un mes para aprender React. Lo valió.',           gratis: false },
  ],
  youtube: [
    { nombre: 'Midudev',      nota: 'El que más veo. Explica bien y sin tanto relleno.',         gratis: true },
    { nombre: 'Fireship',     nota: 'Videos cortos. En 10 minutos aprendes algo de verdad.',     gratis: true },
    { nombre: 'Kevin Powell', nota: 'Solo CSS. Si lo hubiera visto antes me ahorraba tiempo.',   gratis: true },
  ],
}

const ORDEN = [
  { tiempo: '1–2 semanas', tema: 'HTML',          dificultad: 'Fácil'      },
  { tiempo: '3–4 semanas', tema: 'CSS / Flexbox', dificultad: 'Fácil'      },
  { tiempo: '2–3 meses',   tema: 'JavaScript',    dificultad: 'Aquí cuesta'},
  { tiempo: '1–2 meses',   tema: 'React',         dificultad: 'Aquí cuesta'},
  { tiempo: 'desde día 1', tema: 'Git',           dificultad: 'Hazlo ya'   },
]

export default function Recursos() {
  const [tab, setTab] = useState('sitios')

  return (
    <div className="container my-5" id="recursos">
      <h2 className="mb-1">Recursos</h2>
      <p className="text-muted mb-4">Solo lo que usé yo, sin relleno.</p>

      <div className="row g-5">

        {/* Elemento 11 — Tabs */}
        <div className="col-md-6">
          <ul className="nav nav-tabs">
            <li className="nav-item">
              <button
                className={`nav-link ${tab === 'sitios' ? 'active' : ''}`}
                onClick={() => setTab('sitios')}
              >
                Sitios
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${tab === 'youtube' ? 'active' : ''}`}
                onClick={() => setTab('youtube')}
              >
                YouTube
              </button>
            </li>
          </ul>

          <div className="border border-top-0 p-3">
            {RECURSOS[tab].map(r => (
              <div key={r.nombre} className="py-2 border-bottom">
                <div className="d-flex justify-content-between">
                  <span className="fw-semibold">{r.nombre}</span>
                  <small className={r.gratis ? 'text-success' : 'text-muted'}>
                    {r.gratis ? 'gratis' : 'de pago'}
                  </small>
                </div>
                <small className="text-muted">{r.nota}</small>
              </div>
            ))}
          </div>
        </div>

        {/* Elemento 12 — Table */}
        <div className="col-md-6">
          <h5 className="mb-1">Cómo fui aprendiendo</h5>
          <p className="text-muted small mb-3">Más o menos el orden. No lo seguí perfecto.</p>
          <table className="table table-sm table-bordered">
            <thead>
              <tr>
                <th>Tiempo</th>
                <th>Qué</th>
                <th>Qué tan difícil</th>
              </tr>
            </thead>
            <tbody>
              {ORDEN.map(r => (
                <tr key={r.tema}>
                  <td className="text-muted">{r.tiempo}</td>
                  <td>{r.tema}</td>
                  <td>{r.dificultad}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  )
}
