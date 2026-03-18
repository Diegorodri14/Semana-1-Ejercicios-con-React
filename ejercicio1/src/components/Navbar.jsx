// Elemento 1 — Navbar
import { useState } from 'react'

export default function Navbar() {
  const [abierto, setAbierto] = useState(false)

  return (
    <nav className="navbar navbar-expand-md bg-white border-bottom">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#">diegoalv</a>

        <button className="navbar-toggler" onClick={() => setAbierto(!abierto)}>
          <span className="navbar-toggler-icon" />
        </button>

        <div className={`collapse navbar-collapse ${abierto ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a className="nav-link" href="#notas">notas</a></li>
            <li className="nav-item"><a className="nav-link" href="#sobre-mi">yo</a></li>
            <li className="nav-item"><a className="nav-link" href="#recursos">recursos</a></li>
            <li className="nav-item"><a className="nav-link" href="#contacto">contacto</a></li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
