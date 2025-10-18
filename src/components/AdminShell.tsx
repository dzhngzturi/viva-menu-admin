// src/components/AdminShell.tsx
import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useConfirm } from "./ConfirmProvider";
import { toast } from "react-hot-toast";

export default function AdminShell() {
  const { logout } = useAuth();
  const confirm = useConfirm();

  const handleLogout = async () => {
    const ok = await confirm({
      title: "Излизане",
      message: "Сигурни ли сте, че искате да излезете?",
      confirmText: "Излизане",
      cancelText: "Откажи",
    });
    if (!ok) return;

    try {
      await Promise.resolve(logout());   // <— за да няма типова грешка
      toast.success("Успешно излязохте.");
    } catch (e) {
      toast.error("Възникна грешка при излизане.");
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside className="w-56 bg-[#0f172a] text-white flex-shrink-0">
        <div className="px-4 py-4 border-b border-white/10">
          <Link to="/admin/categories" className="text-lg font-semibold">Admin</Link>
        </div>
        <nav className="px-2 py-3 space-y-1">
          <NavLink
            to="/admin/categories"
            className={({ isActive }) =>
              `block rounded px-4 py-2 text-sm ${isActive ? "bg-white/10 font-medium" : "hover:bg-white/5"}`
            }
          >
            Категории
          </NavLink>
          <NavLink
            to="/admin/dishes"
            className={({ isActive }) =>
              `block rounded px-4 py-2 text-sm ${isActive ? "bg-white/10 font-medium" : "hover:bg-white/5"}`
            }
          >
            Ястия
          </NavLink>
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        <header className="h-14 bg-white border-b flex items-center justify-between px-4">
          <h1 className="text-lg font-semibold">Админ панел</h1>
          <button onClick={handleLogout} className="px-3 py-1 rounded border hover:bg-gray-50">
            Изход
          </button>
        </header>
        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
