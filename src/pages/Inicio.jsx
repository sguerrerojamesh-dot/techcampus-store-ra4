import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { fetchProducts } from "../services/api";
import ProductCard from "../components/ProductCard";

function parsePrice(priceStr) {
  const digits = String(priceStr || "").replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
}

export default function Inicio() {
  const [products, setProducts] = useState([]);
  const [budget, setBudget] = useState(2500);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    fetchProducts().then(({ products: data }) => {
      if (active) setProducts(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const reachableCount = useMemo(
    () => products.filter((p) => parsePrice(p.precio) <= budget).length,
    [products, budget]
  );

  return (
    <main id="inicio">
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <span className="tag">ODS 4 · ODS 9</span>
            <h1>Equipos para estudiar, enseñar e investigar sin gastar de más</h1>
            <p>
              Laptops, tablets y accesorios elegidos para la vida universitaria, con
              cotización por volumen para colegios, institutos y universidades.
            </p>
            <div className="hero-actions">
              <Link to="/catalogo" className="btn btn-primary">Ver catálogo</Link>
              <Link to="/contacto" className="btn btn-outline">
                Cotizar para mi institución
              </Link>
            </div>
          </div>

          <aside className="budget-box" aria-label="Busca por presupuesto">
            <h2>Busca por presupuesto</h2>
            <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.9rem" }}>
              Hasta cuánto quieres invertir
            </p>
            <div className="budget-value">S/ {budget.toLocaleString("es-PE")}</div>
            <input
              type="range"
              min="200"
              max="6000"
              step="50"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="budget-slider"
              aria-label="Presupuesto máximo en soles"
            />
            <p className="budget-count">
              {reachableCount} {reachableCount === 1 ? "producto alcanza" : "productos alcanzan"} en este rango.
            </p>
            <button
              type="button"
              className="btn btn-primary btn-block"
              onClick={() => navigate(`/catalogo?max=${budget}`)}
            >
              Ver estos productos
            </button>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Explora por categoría</h2>
          </div>
          <div className="category-grid">
            <Link to="/catalogo?cat=computo" className="category-card">
              <h3>Laptops</h3>
              <p>Para programar, diseñar y estudiar en cualquier lugar.</p>
            </Link>
            <Link to="/catalogo?cat=tablets" className="category-card">
              <h3>Tablets</h3>
              <p>Lectura, apuntes a mano y clases híbridas.</p>
            </Link>
            <Link to="/catalogo?cat=accesorios" className="category-card">
              <h3>Accesorios</h3>
              <p>Cargadores, fundas y periféricos para el día a día.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>Los mejor valorados</h2>
            <p>Selección académica lista para agregar a tu cotización.</p>
          </div>
          <div className="products-grid">
            {products.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="lab-banner">
        <div className="container lab-banner-grid">
          <div>
            <h2>¿Equipas un laboratorio o un salón?</h2>
            <p>
              Desde 10 equipos aplicamos descuentos por volumen, y puedes sumar instalación
              de software, capacitación docente y garantía extendida. Recibe un estimado al instante.
            </p>
          </div>
          <Link to="/contacto" className="btn btn-primary">Pedir cotización</Link>
        </div>
      </section>
    </main>
  );
}