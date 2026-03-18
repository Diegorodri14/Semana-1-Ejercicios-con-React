// Elemento 20 — Button Group
export default function Footer() {
  return (
    <footer className="border-top bg-white py-4 mt-5">
      <div className="container d-flex flex-wrap justify-content-between align-items-center gap-3">

        <small className="text-muted">
          Diego Alvarado · El Salvador · {new Date().getFullYear()}
        </small>

        {/* Elemento 20 — Button Group */}
        <div className="btn-group btn-group-sm">
          <a href="#" className="btn btn-outline-secondary">GitHub</a>
          <a href="#" className="btn btn-outline-secondary">Twitter</a>
          <a href="#" className="btn btn-outline-secondary">LinkedIn</a>
        </div>

      </div>
    </footer>
  )
}
