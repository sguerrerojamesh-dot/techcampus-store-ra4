import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-content">
          <div>
            <strong>TechCampus Store</strong>
            <p style={{ margin: "0.4rem 0", color: "#cbd5e1" }}>
              Tecnología para estudiar, enseñar e investigar. Chiclayo, Lambayeque.
            </p>
            <p style={{ margin: 0, color: "#cbd5e1" }}>
              Contribuye al ODS 4 (educación de calidad) y al ODS 9 (industria, innovación e infraestructura).
            </p>
          </div>

          <nav aria-label="Enlaces del pie de página">
            <ul className="footer-links">
              <li><Link to="/">Inicio</Link></li>
              <li><Link to="/catalogo">Catálogo</Link></li>
              <li><Link to="/contacto">Contacto y cotización para instituciones</Link></li>
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          &copy; 2026 TechCampus Store. Prototipo académico RA4: no procesa pagos ni envía pedidos reales.
        </div>
      </div>
    </footer>
  );
}