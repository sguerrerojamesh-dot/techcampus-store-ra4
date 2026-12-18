import { useState, useEffect, useRef } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar({ onFeedbackMessage }) {
  const { account, sessionActive, logoutAccount, deleteAccount } = useAuth();
  const { totalCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleLogout = () => {
    logoutAccount();
    setMenuOpen(false);
    if (onFeedbackMessage) onFeedbackMessage("Cerraste la sesión actual. Tu cuenta sigue guardada.");
    navigate("/contacto?modo=login");
  };

  const handleDelete = () => {
    deleteAccount();
    setMenuOpen(false);
    if (onFeedbackMessage) onFeedbackMessage("La cuenta guardada fue eliminada.");
    navigate("/contacto?modo=registro");
  };

  return (
    <header className="site-header">
      <div className="container header-content">
        <Link to="/" className="logo" aria-label="Inicio TechCampus Store">
          <span className="logo-badge" aria-hidden="true">T</span>
          <span>TechCampus</span>
        </Link>

        <nav className="main-nav" aria-label="Navegación principal">
          <ul className="nav-list">
            <li><NavLink to="/" end>Inicio</NavLink></li>
            <li><NavLink to="/catalogo">Catálogo</NavLink></li>
            <li><NavLink to="/contacto">Cotizar</NavLink></li>
            <li><NavLink to="/contacto">Contacto</NavLink></li>

            <li>
              <NavLink to="/catalogo" aria-label={`Carrito con ${totalCount} productos`}>
                Carrito <span className="cart-pill">{totalCount}</span>
              </NavLink>
            </li>

            <li className="nav-account-item" ref={dropdownRef}>
              {account && sessionActive ? (
                <>
                  <button
                    type="button"
                    className="btn-account-toggle"
                    aria-expanded={menuOpen}
                    aria-controls="submenu-cuenta"
                    onClick={() => setMenuOpen((prev) => !prev)}
                  >
                    <span>{account.nombre.split(" ")[0]}</span>
                    <span className="caret" aria-hidden="true">▾</span>
                  </button>

                  {menuOpen && (
                    <div id="submenu-cuenta" className="account-dropdown">
                      <span className="badge-ok">Sesión activa</span>
                      <p className="dropdown-name">{account.nombre}</p>
                      <p className="dropdown-info">{account.correo}</p>
                      <p className="dropdown-info">{account.rol}</p>
                      <div className="dropdown-actions">
                        <button type="button" onClick={handleLogout} className="btn btn-secondary btn-xs">
                          Cerrar sesión
                        </button>
                        <button type="button" onClick={handleDelete} className="btn btn-danger btn-xs">
                          Eliminar cuenta
                        </button>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <Link to="/contacto?modo=login">Ingresar</Link>
              )}
            </li>

            <li>
              <Link to="/contacto?modo=registro" className="btn-nav">
                Crear cuenta
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}