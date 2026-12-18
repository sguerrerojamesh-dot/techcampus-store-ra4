import { createContext, useContext, useState, useEffect } from "react";

const STORAGE_ACCOUNT_KEY = "techcampus_saved_account";
const STORAGE_SESSION_KEY = "techcampus_active_session";

const AuthContext = createContext(null);

function readJSON(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [account, setAccount] = useState(() => readJSON(STORAGE_ACCOUNT_KEY));
  const [sessionActive, setSessionActive] = useState(() => {
    const acc = readJSON(STORAGE_ACCOUNT_KEY);
    const ses = readJSON(STORAGE_SESSION_KEY);
    if (acc && ses === null) return true;
    return Boolean(acc && ses && ses.activa);
  });

  useEffect(() => {
    if (account && readJSON(STORAGE_SESSION_KEY) === null) {
      localStorage.setItem(
        STORAGE_SESSION_KEY,
        JSON.stringify({ activa: true, correo: account.correo })
      );
    }
  }, [account]);

  const saveAccount = ({ nombre, correo, rol, password }) => {
    const normalized = {
      nombre: nombre.trim(),
      correo: correo.trim().toLowerCase(),
      rol,
      password,
      actualizadoEn: new Date().toLocaleString("es-PE"),
    };
    localStorage.setItem(STORAGE_ACCOUNT_KEY, JSON.stringify(normalized));
    localStorage.setItem(
      STORAGE_SESSION_KEY,
      JSON.stringify({ activa: true, correo: normalized.correo })
    );
    setAccount(normalized);
    setSessionActive(true);
    return normalized;
  };

  const loginAccount = (correo, password) => {
    if (!account) {
      return { ok: false, message: "No hay ninguna cuenta guardada en este navegador." };
    }
    const cleanEmail = correo.trim().toLowerCase();
    if (cleanEmail !== account.correo || password !== account.password) {
      return { ok: false, message: "El correo o la contraseña no coinciden con la cuenta guardada." };
    }
    localStorage.setItem(
      STORAGE_SESSION_KEY,
      JSON.stringify({ activa: true, correo: account.correo })
    );
    setSessionActive(true);
    return { ok: true, message: `¡Bienvenido de nuevo, ${account.nombre}! Tu sesión está activa.` };
  };

  const logoutAccount = () => {
    localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify({ activa: false }));
    setSessionActive(false);
  };

  const deleteAccount = () => {
    localStorage.removeItem(STORAGE_ACCOUNT_KEY);
    localStorage.removeItem(STORAGE_SESSION_KEY);
    setAccount(null);
    setSessionActive(false);
  };

  return (
    <AuthContext.Provider
      value={{
        account,
        sessionActive,
        saveAccount,
        loginAccount,
        logoutAccount,
        deleteAccount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}