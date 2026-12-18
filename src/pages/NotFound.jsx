import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="section">
      <div className="container" style={{ textAlign: "center", padding: "3rem 1rem" }}>
        <span className="tag">Error 404</span>
        <h1>Página no encontrada</h1>
        <p style={{ margin: "1rem auto 2rem", maxWidth: "500px" }}>
          La dirección que intentaste abrir no existe o fue movida.
        </p>
        <div className="hero-actions" style={{ justifyContent: "center" }}>
          <Link to="/" className="btn btn-primary">Volver al inicio</Link>
          <Link to="/catalogo" className="btn btn-secondary">Ver catálogo</Link>
        </div>
      </div>
    </main>
  );
}