import axios from "axios";
import { toast } from "react-hot-toast";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { Accept: "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ГЛОБАЛНИ грешки
api.interceptors.response.use(
  (res) => res,
  (err) => {
    // извади смислено съобщение
    const msg =
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      err?.response?.data?.errors?.[0] ||
      "Възникна грешка. Опитайте отново.";
    toast.error(String(msg));
    return Promise.reject(err);
  }
);

export default api;
