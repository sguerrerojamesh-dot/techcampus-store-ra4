import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchProducts } from "../services/api";
import ProductCard from "../components/ProductCard";

function parsePrice(priceStr) {
  const digits = String(priceStr || "").replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
}

export default function Catalogo() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [aviso, setAviso] = useState("");

  const [query, setQuery] = useState("");
  const [categoria, setCategoria] = useState(() => searchParams.get("cat") || "todos");
  const [maxPrice, setMaxPrice] = useState(() => searchParams.get("max") || "");
  const [sortBy, setSortBy] = useState("relevancia");

  useEffect(() => {
    let active = true;
    fetchProducts().then(({ products: data, error }) => {
      if (!active) return;
      setProducts(data);
      if (error) setAviso(error);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const filtrados = useMemo(() => {
    const q = query.trim().toLowerCase();
    const limit = Number(maxPrice);

    const list = products.filter((p) => {
      const matchCat = categoria === "todos" || p.categoria === categoria;
      const matchQuery =
        !q ||
        p.nombre.toLowerCase().includes(q) ||
        p.descripcion.toLowerCase().includes(q) ||
        p.etiquetaCategoria.toLowerCase().includes(q);
      const matchPrice = !maxPrice || limit <= 0 || parsePrice(p.precio) <= limit;
      return matchCat && matchQuery && matchPrice;
    });

    if (sortBy === "precio-asc") {
      return [...list].sort((a, b) => parsePrice(a.precio) - parsePrice(b.precio));
    }
    if (sortBy === "precio-desc") {
      return [...list].sort((a, b) => parsePrice(b.precio) - parsePrice(a.precio));
    }
    return list;
  }, [products, categoria, query, maxPrice, sortBy]);

  return (
    <main className="section">
      <div className="container">
        <div className="section-header">
          <h2>Catálogo</h2>
          <p>
            {loading
              ? "Cargando catálogo..."
              : `${filtrados.length} ${filtrados.length === 1 ? "producto encontrado" : "productos encontrados"}`}
          </p>
        </div>

        <div className="filters-bar" role="region" aria-label="Filtros del catálogo">
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="buscar">Buscar</label>
            <input
              id="buscar"
              type="search"
              placeholder="Laptop, tablet, kit..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="filtro-cat">Categoría</label>
            <select
              id="filtro-cat"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
            >
              <option value="todos">Todas</option>
              <option value="computo">Laptops / Cómputo</option>
              <option value="tablets">Tablets</option>
              <option value="accesorios">Accesorios</option>
              <option value="innovacion">Innovación</option>
            </select>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="precio-max">Precio máximo (S/)</label>
            <input
              id="precio-max"
              type="number"
              min="0"
              step="50"
              placeholder="Ej. 2500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="ordenar">Ordenar por</label>
            <select
              id="ordenar"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="relevancia">Relevancia</option>
              <option value="precio-asc">Precio: menor a mayor</option>
              <option value="precio-desc">Precio: mayor a menor</option>
            </select>
          </div>
        </div>

        {aviso && (
          <div className="feedback-box feedback-error" role="status" style={{ marginBottom: "1.5rem" }}>
            {aviso}
          </div>
        )}

        {loading ? (
          <p role="status">Cargando catálogo...</p>
        ) : filtrados.length === 0 ? (
          <div className="feedback-box feedback-error" role="status">
            No hay productos que coincidan con esos filtros.
          </div>
        ) : (
          <div className="products-grid">
            {filtrados.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        )}

        <div className="table-wrapper" style={{ marginTop: "2.5rem" }}>
          <table>
            <thead>
              <tr>
                <th scope="col">Equipo</th>
                <th scope="col">Uso principal</th>
                <th scope="col">Portabilidad</th>
                <th scope="col">Referencia</th>
              </tr>
            </thead>
            <tbody>
              {products.map((item) => (
                <tr key={item.id}>
                  <td>{item.nombre}</td>
                  <td>{item.uso}</td>
                  <td>{item.portabilidad}</td>
                  <td>{item.precio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}