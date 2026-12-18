import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Inicio from "./pages/Inicio";
import Catalogo from "./pages/Catalogo";
import Contacto from "./pages/Contacto";
import NotFound from "./pages/NotFound";

export default function App() {
  const [notice, setNotice] = useState("");

  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Navbar onFeedbackMessage={setNotice} />
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/catalogo" element={<Catalogo />} />
            <Route
              path="/contacto"
              element={
                <Contacto
                  externalNotice={notice}
                  clearExternalNotice={() => setNotice("")}
                />
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}