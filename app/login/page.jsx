"use client";
import { useAuth } from "@/context/AuthContext";
import PublicRoute from "@/middleware/PublicRoute";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const { setUser } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (res.ok) {
      await setUser(data.user);
      router.push(`/dashboard/${data.user.username}`);
    } else {
      setError(data.message);
    }
  };

  return (
    <PublicRoute>
      <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg">
        <h1 className="text-2xl font-bold mb-4">Login</h1>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full border px-3 py-2 rounded"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border px-3 py-2 rounded"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <button
            type="submit"
            className="w-full bg-blue-500 text-white px-4 py-2 rounded-lg"
          >
            Login
          </button>
        </form>
      </div>
    </PublicRoute>
  );
}
