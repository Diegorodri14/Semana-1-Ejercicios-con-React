// Elemento 5 — Card
// Elemento 6 — List Group
// Elemento 7 — Breadcrumb
export default function SobreMi() {
  return (
    <div className="container my-5" id="sobre-mi">
      <h2 className="mb-4">Yo</h2>

      <div className="row g-4">

        {/* Elemento 5 — Card: una sola, sin header de colores ni footer */}
        <div className="col-md-5">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Diego Alvarado</h5>
              <p className="card-text">
                Tengo 23 años, vivo en El Salvador y trabajo en otra cosa de día.
                Programo en los ratos libres. Empecé con un tutorial de YouTube hace
                un año y no paré.
              </p>
              <p className="card-text">
                No tengo carrera de sistemas. Aprendí solo, con mucho error y algo de
                suerte. Esta página es básicamente mi cuaderno de notas.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-7">

          {/* Elemento 6 — List Group: herramientas sin íconos en cada lado */}
          <h6 className="text-muted mb-2">Qué uso</h6>
          <ul className="list-group mb-4">
            <li className="list-group-item d-flex justify-content-between">
              VS Code <small className="text-muted">nunca probé otro</small>
            </li>
            <li className="list-group-item d-flex justify-content-between">
              GitHub <small className="text-muted">aunque sea para ejercicios</small>
            </li>
            <li className="list-group-item d-flex justify-content-between">
              Chrome DevTools <small className="text-muted">para ver qué rompí</small>
            </li>
            <li className="list-group-item d-flex justify-content-between">
              Postman <small className="text-muted">recién lo estoy aprendiendo</small>
            </li>
          </ul>

          {/* Elemento 7 — Breadcrumb: el camino de aprendizaje */}
          <h6 className="text-muted mb-2">Por dónde fui aprendiendo</h6>
          <nav>
            <ol className="breadcrumb">
              <li className="breadcrumb-item text-success">HTML</li>
              <li className="breadcrumb-item text-success">CSS</li>
              <li className="breadcrumb-item text-success">JavaScript</li>
              <li className="breadcrumb-item text-success">Git</li>
              <li className="breadcrumb-item active">React ← acá estoy</li>
            </ol>
          </nav>
          <small className="text-muted">No fue tan ordenado en la realidad, pero más o menos así.</small>

        </div>
      </div>
    </div>
  )
}
