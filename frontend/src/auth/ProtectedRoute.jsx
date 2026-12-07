
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext.jsx";

// Protejeaza paginile care necesita autentificare
export default function ProtectedRoute() {
  const { user, verificare } = useAuth();
  const location = useLocation();

  // Asteapta verificarea token-ului
  if (verificare) {
    return <p className="info">Se verifica sesiunea...</p>;
  }

  // Daca utilizatorul nu este conectat, il trimite la login
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // Daca este autentificat, permite accesul
  return <Outlet />;
}
