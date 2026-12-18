import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Contacto({ externalNotice, clearExternalNotice }) {
  const { account, sessionActive, saveAccount, loginAccount } = useAuth();
  const { items, totalCount, removeFromCart, clearCart } = useCart();
  const [searchParams] = useSearchParams();

  const [modo, setModo] = useState("registro");

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [categoria, setCategoria] = useState("computo");
  const [mensaje, setMensaje] = useState("");
  const [cotFeedback, setCotFeedback] = useState(null);

  const [regNombre, setRegNombre] = useState("");
  const [regCorreo, setRegCorreo] = useState("");
  const [regRol, setRegRol] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [showRegPass, setShowRegPass] = useState(false);

  const [loginCorreo, setLoginCorreo] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [authFeedback, setAuthFeedback] = useState(null);

  useEffect(() => {
    const modoParam = searchParams.get("modo");
    if (modoParam === "login" || modoParam === "registro") {
      setModo(modoParam);
    }
  }, [searchParams]);

  useEffect(() => {
    if (account && sessionActive) {
      setNombre((prev) => prev || account.nombre);
      setCorreo((prev) => prev || account.correo);
      setRegNombre((prev) => prev || account.nombre);
      setRegCorreo((prev) => prev || account.correo);
      setRegRol((prev) => prev || account.rol);
    }
    if (account) {
      setLoginCorreo((prev) => prev || account.correo);
    }
  }, [account, sessionActive]);

  const handleCotSubmit = (e) => {
    e.preventDefault();
    if (nombre.trim().length < 3 || !EMAIL_REGEX.test(correo.trim()) || mensaje.trim().length < 10) {
      setCotFeedback({
        type: "error",
        text: "Completa nombre (mín. 3 letras), correo válido y mensaje (mín. 10 caracteres).",
      });
      return;
    }
    setCotFeedback({
      type: "success",
      text: `Cotización registrada para ${nombre.trim()} (${totalCount} ítem(s) en carrito).`,
    });
    setMensaje("");
    clearCart();
  };

  const handleRegSubmit = (e) => {
    e.preventDefault();
    if (clearExternalNotice) clearExternalNotice();
    if (
      regNombre.trim().length < 3 ||
      !EMAIL_REGEX.test(regCorreo.trim()) ||
      !regRol ||
      regPassword.length < 6
    ) {
      setAuthFeedback({
        type: "error",
        text: "Revisa nombre, correo válido, perfil y contraseña (mín. 6 caracteres).",
      });
      return;
    }
    const saved = saveAccount({
      nombre: regNombre,
      correo: regCorreo,
      rol: regRol,
      password: regPassword,
    });
    setNombre(saved.nombre);
    setCorreo(saved.correo);
    setLoginCorreo(saved.correo);
    setRegPassword("");
    setAuthFeedback({
      type: "success",
      text: `Cuenta guardada e iniciada para ${saved.nombre}.`,
    });
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (clearExternalNotice) clearExternalNotice();
    if (!EMAIL_REGEX.test(loginCorreo.trim()) || !loginPassword) {
      setAuthFeedback({ type: "error", text: "Ingresa tu correo válido y contraseña." });
      return;
    }
    const res = loginAccount(loginCorreo, loginPassword);
    if (!res.ok) {
      setAuthFeedback({ type: "error", text: res.message });
      return;
    }
    setLoginPassword("");
    setAuthFeedback({ type: "success", text: res.message });
  };

  return (
    <main className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2>Cotización, contacto y cuenta</h2>
          <p>Envía tu solicitud institucional o gestiona tu cuenta guardada en este navegador.</p>
        </div>

        {items.length > 0 && (
          <div className="contact-form" style={{ marginBottom: "1.5rem" }}>
            <h3>Equipos en tu carrito ({totalCount})</h3>
            <ul style={{ margin: "0.5rem 0 0", paddingLeft: "1.2rem" }}>
              {items.map((item) => (
                <li key={item.id} style={{ marginBottom: "0.4rem" }}>
                  <strong>{item.nombre}</strong> × {item.qty} — {item.precio}{" "}
                  <button
                    type="button"
                    className="btn btn-secondary btn-xs"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Quitar
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="dual-forms-grid">
          <form className="contact-form" onSubmit={handleCotSubmit} noValidate>
            <h3>Cotizar para institución o consulta</h3>
            <div className="form-group">
              <label htmlFor="nombre">Nombre completo *</label>
              <input id="nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            </div>
            <div className="form-group">
              <label htmlFor="correo">Correo electrónico *</label>
              <input id="correo" type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} />
            </div>
            <div className="form-group">
              <label htmlFor="categoria">Categoría de interés</label>
              <select id="categoria" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
                <option value="computo">Laptops y cómputo</option>
                <option value="tablets">Tablets y lectura digital</option>
                <option value="accesorios">Audio, video y periféricos</option>
                <option value="innovacion">Kits de innovación y redes</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="mensaje">Mensaje o requerimientos *</label>
              <textarea id="mensaje" rows="4" value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
            </div>
            <button type="submit" className="btn btn-primary">Enviar cotización</button>
            {cotFeedback && (
              <div className={`feedback-box feedback-${cotFeedback.type}`} role="status">
                {cotFeedback.text}
              </div>
            )}
          </form>

          <div className="contact-form">
            <div className="auth-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={modo === "registro"}
                className={`auth-tab ${modo === "registro" ? "active" : ""}`}
                onClick={() => {
                  setModo("registro");
                  setAuthFeedback(null);
                }}
              >
                Crear cuenta
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={modo === "login"}
                className={`auth-tab ${modo === "login" ? "active" : ""}`}
                onClick={() => {
                  setModo("login");
                  setAuthFeedback(null);
                }}
              >
                Ingresar
              </button>
            </div>

            {modo === "registro" ? (
              <form onSubmit={handleRegSubmit} noValidate>
                <h3>Crear o actualizar cuenta</h3>
                <div className="form-group">
                  <label htmlFor="reg-nombre">Nombre completo *</label>
                  <input id="reg-nombre" value={regNombre} onChange={(e) => setRegNombre(e.target.value)} />
                </div>
                <div className="form-group">
                  <label htmlFor="reg-correo">Correo electrónico *</label>
                  <input id="reg-correo" type="email" value={regCorreo} onChange={(e) => setRegCorreo(e.target.value)} />
                </div>
                <div className="form-group">
                  <label htmlFor="reg-rol">Perfil educativo / de innovación *</label>
                  <select id="reg-rol" value={regRol} onChange={(e) => setRegRol(e.target.value)}>
                    <option value="">Selecciona una opción</option>
                    <option value="Estudiante universitario (ODS 4)">Estudiante universitario (ODS 4)</option>
                    <option value="Docente / Investigador (ODS 4)">Docente / Investigador (ODS 4)</option>
                    <option value="Emprendedor / Maker (ODS 9)">Emprendedor / Maker (ODS 9)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="reg-password">Contraseña (mínimo 6 caracteres) *</label>
                  <div className="password-row">
                    <input
                      id="reg-password"
                      type={showRegPass ? "text" : "password"}
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="btn btn-secondary btn-xs"
                      onClick={() => setShowRegPass((v) => !v)}
                    >
                      {showRegPass ? "Ocultar" : "Mostrar"}
                    </button>
                  </div>
                </div>
                <button type="submit" className="btn btn-primary">Guardar cuenta</button>
              </form>
            ) : (
              <form onSubmit={handleLoginSubmit} noValidate>
                <h3>Iniciar sesión</h3>
                <div className="form-group">
                  <label htmlFor="login-correo">Correo electrónico *</label>
                  <input id="login-correo" type="email" value={loginCorreo} onChange={(e) => setLoginCorreo(e.target.value)} />
                </div>
                <div className="form-group">
                  <label htmlFor="login-password">Contraseña *</label>
                  <div className="password-row">
                    <input
                      id="login-password"
                      type={showLoginPass ? "text" : "password"}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="btn btn-secondary btn-xs"
                      onClick={() => setShowLoginPass((v) => !v)}
                    >
                      {showLoginPass ? "Ocultar" : "Mostrar"}
                    </button>
                  </div>
                </div>
                <button type="submit" className="btn btn-primary">Ingresar</button>
              </form>
            )}

            {(authFeedback || externalNotice) && (
              <div
                className={`feedback-box feedback-${authFeedback ? authFeedback.type : "success"}`}
                role="status"
              >
                {authFeedback ? authFeedback.text : externalNotice}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}