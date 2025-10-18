import { Route, Routes, Navigate } from "react-router-dom";
import Protected from "./components/Protected";
import AdminShell from "./components/AdminShell";
import Login from "./pages/Login";
import Categories from "./pages/Categories";
import Dishes from "./pages/Dishes";
import PublicMenu from "./public/PublicMenu";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/admin"
        element={
          <Protected>
            <AdminShell />
          </Protected>
        }
      >
        {/* landing -> Категории */}
        <Route index element={<Navigate to="categories" replace />} />
        <Route path="categories" element={<Categories />} />
        <Route path="dishes" element={<Dishes />} />
      </Route>

      {/* default -> login */}
      <Route path="*" element={<Navigate to="/login" replace />} />
      {/* Menu */}
      <Route path="/menu" element={<PublicMenu/>} />
    </Routes>
  );
}
