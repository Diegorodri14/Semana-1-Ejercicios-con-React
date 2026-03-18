import ProfileCard from "./ProfileCard";

function App() {
  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Tarjetas de Perfil</h2>
      <div className="d-flex flex-wrap justify-content-center gap-4">
        <ProfileCard
          nombre="Ana García"
          edad={28}
          profesion="Diseñadora UX"
          ciudad="San Salvador"
        />
        <ProfileCard
          nombre="Carlos López"
          edad={35}
          profesion="Desarrollador Web"
          ciudad="Santa Ana"
        />
        <ProfileCard
          nombre="María Pérez"
          edad={22}
          profesion="Estudiante de Informática"
          ciudad="San Miguel"
        />
      </div>
    </div>
  );
}

export default App;
