import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="product-card">
      <img src={product.imagen} alt={product.alt} className="product-img" />
      <div className="product-body">
        <span className="category">{product.etiquetaCategoria}</span>
        <h3>{product.nombre}</h3>
        <p>{product.descripcion}</p>
        <div className="product-footer">
          <span className="price">{product.precio}</span>
          <button
            type="button"
            className="btn btn-primary btn-block"
            onClick={handleAdd}
          >
            {added ? "Agregado ✓" : "Agregar al carrito"}
          </button>
        </div>
      </div>
    </article>
  );
}