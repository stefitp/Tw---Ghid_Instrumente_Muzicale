
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import * as api from "../api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [verificare, setVerificare] = useState(
    Boolean(api.getToken())
  );

  const logout = useCallback(() => {
    api.setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    api.setUnauthorizedHandler(logout);

    if (!api.getToken()) {
      setVerificare(false);
      return;
    }

    api
      .fetchMe()
      .then(setUser)
      .catch(logout)
      .finally(() => setVerificare(false));
  }, [logout]);

  async function login(email, parola) {
    const { token, user } = await api.login(email, parola);

    api.setToken(token);
    setUser(user);
  }

  async function register(nume, email, parola) {
    const { token, user } = await api.register(
      nume,
      email,
      parola
    );

    api.setToken(token);
    setUser(user);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        verificare,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error(
      "useAuth trebuie folosit in interiorul AuthProvider"
    );
  }

  return ctx;
}
