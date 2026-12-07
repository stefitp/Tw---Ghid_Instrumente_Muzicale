
import { Route, Routes } from "react-router-dom";

import Layout from "./components/Layout.jsx";
import InstrumentePage from "./pages/InstrumentePage.jsx";
import InstrumentDetaliuPage from "./pages/InstrumentDetaliuPage.jsx";
import TutorialsPage from "./pages/TutorialsPage.jsx";
import DesprePage from "./pages/DesprePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import ProtectedRoute from "./auth/ProtectedRoute.jsx";

export default function App() {
  return (
    <Routes>
      {/* Pagini de autentificare */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Pagini accesibile doar utilizatorilor autentificati */}
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/" element={<InstrumentePage />} />
          <Route path="/instrumente/:id" element={<InstrumentDetaliuPage />} />
          <Route path="/tutoriale" element={<TutorialsPage />} />
          <Route path="/despre" element={<DesprePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
