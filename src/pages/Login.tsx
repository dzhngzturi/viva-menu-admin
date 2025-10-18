import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const schema = z.object({ email: z.string().email(), password: z.string().min(1) });

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [err, setErr] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<{email:string;password:string}>({ resolver: zodResolver(schema) });

  return (
    <div className="min-h-screen grid place-items-center">
      <form
        onSubmit={handleSubmit(async (v) => {
          setErr(null);
          try { await login(v.email, v.password); nav("/admin/categories"); }
          catch (e:any) { setErr(e?.response?.data?.message || "Грешен имейл/парола"); }
        })}
        className="w-full max-w-sm border rounded p-6 space-y-4 bg-white"
      >
        <h1 className="text-xl font-semibold">Админ вход</h1>
        <div>
          <label className="block mb-1">Имейл</label>
          <input className="w-full border rounded p-2" {...register("email")} />
          {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
        </div>
        <div>
          <label className="block mb-1">Парола</label>
          <input type="password" className="w-full border rounded p-2" {...register("password")} />
          {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
        </div>
        {err && <p className="text-sm text-red-600">{err}</p>}
        <button disabled={isSubmitting} className="w-full bg-black text-white py-2 rounded">
          {isSubmitting ? "Влизане..." : "Влез"}
        </button>
      </form>
    </div>
  );
}
