
import { Routes, Route, useNavigate } from "react-router-dom";
import "./App.css";

import AdminLayout from "./pages/admin/AdminLayout";
import Home from "./pages/Home";
import Auth from "./pages/auth";

function App() {
  const navigate = useNavigate();

  // Fonction appelée après une connexion réussie
  const handleLogin = () => {
    console.log("Connexion réussie");
    navigate("/admin");
  };

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<Auth onLogin={handleLogin} />} />
      <Route path="/admin" element={<AdminLayout />} />
    </Routes>
  );
}

export default App;
