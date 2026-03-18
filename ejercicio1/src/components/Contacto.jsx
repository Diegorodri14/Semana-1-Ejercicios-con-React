// Elemento 13 — Form
// Elemento 14 — Input
// Elemento 15 — Select
// Elemento 16 — Checkbox
// Elemento 17 — Radio
// Elemento 18 — Spinner
// Elemento 19 — Toast
import { useState } from 'react'

export default function Contacto() {
  const [form, setForm] = useState({
    nombre: '', email: '', tema: '', tipo: 'pregunta',
    js: false, react: false, css: false,
    mensaje: '',
  })
  const [errores, setErr]  = useState({})
  const [enviando, setEnv] = useState(false)
  const [listo,    setOk]  = useState(false)
  const [toasts,   setT]   = useState([])

  const toast = (msg) => {
    const id = Date.now()
    setT(t => [...t, { id, msg }])
    setTimeout(() => setT(t => t.filter(x => x.id !== id)), 4000)
  }

  const h  = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErr({ ...errores, [e.target.name]: '' })
  }
  const hc = k => setForm({ ...form, [k]: !form[k] })

  const enviar = e => {
    e.preventDefault()
    const err = {}
    if (!form.nombre)  err.nombre  = 'Pon tu nombre, aunque sea el de pila.'
    if (!form.email || !form.email.includes('@')) err.email = 'Ese correo no parece válido.'
    if (!form.mensaje) err.mensaje = 'Escribe algo, lo que sea.'
    if (Object.keys(err).length) { setErr(err); return }
    setEnv(true)
    setTimeout(() => {
      setEnv(false)
      setOk(true)
      toast('Listo, te respondo cuando pueda.')
    }, 1800)
  }

  return (
    <div className="container my-5" id="contacto">
      <h2 className="mb-1">Contacto</h2>
      <p className="text-muted mb-4">
        Si tienes alguna duda o simplemente quieres decir hola, aquí estoy.
      </p>

      {listo ? (
        <div className="alert alert-success">
          Recibido. Te respondo a <strong>{form.email}</strong> cuando pueda.{' '}
          <button
            className="alert-link btn btn-link p-0 border-0"
            onClick={() => {
              setOk(false)
              setForm({ nombre:'',email:'',tema:'',tipo:'pregunta',js:false,react:false,css:false,mensaje:'' })
            }}
          >
            Mandar otro
          </button>
        </div>
      ) : (

        /* Elemento 13 — Form */
        <form onSubmit={enviar} style={{ maxWidth: 560 }}>
          <div className="row g-3">

            {/* Elemento 14 — Inputs */}
            <div className="col-sm-6">
              <label className="form-label">Tu nombre</label>
              <input
                name="nombre"
                className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
                placeholder="¿cómo te llamas?"
                value={form.nombre}
                onChange={h}
              />
              <div className="invalid-feedback">{errores.nombre}</div>
            </div>

            <div className="col-sm-6">
              <label className="form-label">Tu correo</label>
              <input
                name="email"
                type="email"
                className={`form-control ${errores.email ? 'is-invalid' : ''}`}
                placeholder="para responderte"
                value={form.email}
                onChange={h}
              />
              <div className="invalid-feedback">{errores.email}</div>
            </div>

            {/* Elemento 15 — Select */}
            <div className="col-12">
              <label className="form-label">¿De qué va?</label>
              <select name="tema" className="form-select" value={form.tema} onChange={h}>
                <option value="">lo que sea</option>
                <option>JavaScript</option>
                <option>React</option>
                <option>CSS</option>
                <option>Git</option>
                <option>Otra cosa</option>
              </select>
            </div>

            {/* Elemento 16 — Checkboxes */}
            <div className="col-12">
              <label className="form-label">¿Qué temas te interesan del blog?</label>
              <div className="d-flex gap-4">
                <div className="form-check">
                  <input type="checkbox" className="form-check-input" id="js"
                    checked={form.js} onChange={() => hc('js')} />
                  <label className="form-check-label" htmlFor="js">JavaScript</label>
                </div>
                <div className="form-check">
                  <input type="checkbox" className="form-check-input" id="react"
                    checked={form.react} onChange={() => hc('react')} />
                  <label className="form-check-label" htmlFor="react">React</label>
                </div>
                <div className="form-check">
                  <input type="checkbox" className="form-check-input" id="css"
                    checked={form.css} onChange={() => hc('css')} />
                  <label className="form-check-label" htmlFor="css">CSS</label>
                </div>
              </div>
            </div>

            {/* Elemento 17 — Radio */}
            <div className="col-12">
              <label className="form-label">Es una...</label>
              <div className="d-flex gap-4">
                <div className="form-check">
                  <input type="radio" className="form-check-input" name="tipo"
                    id="pregunta" value="pregunta" checked={form.tipo === 'pregunta'} onChange={h} />
                  <label className="form-check-label" htmlFor="pregunta">pregunta</label>
                </div>
                <div className="form-check">
                  <input type="radio" className="form-check-input" name="tipo"
                    id="opinion" value="opinion" checked={form.tipo === 'opinion'} onChange={h} />
                  <label className="form-check-label" htmlFor="opinion">opinión</label>
                </div>
                <div className="form-check">
                  <input type="radio" className="form-check-input" name="tipo"
                    id="saludo" value="saludo" checked={form.tipo === 'saludo'} onChange={h} />
                  <label className="form-check-label" htmlFor="saludo">solo saludo</label>
                </div>
              </div>
            </div>

            <div className="col-12">
              <label className="form-label">Mensaje</label>
              <textarea
                name="mensaje"
                rows="4"
                className={`form-control ${errores.mensaje ? 'is-invalid' : ''}`}
                placeholder="escribe lo que quieras, no hay preguntas tontas"
                value={form.mensaje}
                onChange={h}
              />
              <div className="invalid-feedback">{errores.mensaje}</div>
            </div>

            <div className="col-12">
              {/* Elemento 18 — Spinner */}
              <button type="submit" className="btn btn-dark" disabled={enviando}>
                {enviando
                  ? <><span className="spinner-border spinner-border-sm me-2" />enviando...</>
                  : 'Enviar'}
              </button>
            </div>

          </div>
        </form>
      )}

      {/* Elemento 19 — Toast */}
      <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 1055 }}>
        {toasts.map(t => (
          <div key={t.id} className="toast show bg-dark text-white border-0 mb-2">
            <div className="d-flex align-items-center p-3">
              <span className="me-auto small">{t.msg}</span>
              <button
                className="btn-close btn-close-white ms-3"
                onClick={() => setT(ts => ts.filter(x => x.id !== t.id))}
              />
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}
