import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Login from "./pages/Login";
import Items from "./pages/Items";
import Categories from "./pages/Categories";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <nav style={{ padding: "15px", background: "#1a1a1a", display: "flex", gap: "15px", justifyContent: "center" }}>
          <Link to="/items" style={{ color: "white" }}>Data Barang</Link>
          <Link to="/categories" style={{ color: "white" }}>Data Kategori</Link>
        </nav>

        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/items" element={<Items />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="*" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}