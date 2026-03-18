function ProfileCard({ nombre, edad, profesion, ciudad, foto }) {
  return (
    <div className="card shadow text-center" style={{ width: "18rem" }}>
      <div className="card-body">      
        <h5 className="card-title">{nombre}</h5>
        <p className="card-text text-muted">{profesion}</p>
        <ul className="list-unstyled text-start mt-3">
          <li className="mb-1">
            <i className="bi bi-person-fill text-primary me-2"></i>
            <strong>Nombre:</strong> {nombre}
          </li>
          <li className="mb-1">
            <i className="bi bi-calendar3 text-primary me-2"></i>
            <strong>Edad:</strong> {edad} años
          </li>
          <li className="mb-1">
            <i className="bi bi-briefcase-fill text-primary me-2"></i>
            <strong>Profesión:</strong> {profesion}
          </li>
          <li className="mb-1">
            <i className="bi bi-geo-alt-fill text-primary me-2"></i>
            <strong>Ciudad:</strong> {ciudad}
          </li>
        </ul>
      </div>
    </div>
  );
}

export default ProfileCard;
