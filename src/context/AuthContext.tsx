import { createContext, useContext, useEffect, useState } from "react";
import api from "../lib/api";

type AuthCtx = {
  token: string | null;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};
const Ctx = createContext<AuthCtx>({} as any);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(localStorage.getItem("token"));
  const [isAdmin, setIsAdmin] = useState<boolean>(localStorage.getItem("is_admin")==="true");

  async function login(email: string, password: string) {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("token", data.token);
    localStorage.setItem("is_admin", String(!!data.is_admin));
    setToken(data.token); setIsAdmin(!!data.is_admin);
  }
  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("is_admin");
    setToken(null); setIsAdmin(false);
  }

  // optional: ping token later...
  useEffect(()=>{},[token]);

  return <Ctx.Provider value={{ token, isAdmin, login, logout }}>{children}</Ctx.Provider>;
}
