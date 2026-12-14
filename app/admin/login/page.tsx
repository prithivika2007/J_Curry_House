"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    setLoading(true);
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setLoading(false);
    if (res.ok) router.push("/admin/orders");
    else setError("Wrong password");
  };

  return (
    <div className="fixed inset-0 z-[100] bg-stone-100 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6 space-y-4">
        <h1 className="text-xl font-bold text-stone-900">J Curry House Admin</h1>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && login()}
          placeholder="Password"
          className="w-full border-2 border-stone-200 rounded-xl px-3 py-2 text-stone-900 outline-none focus:border-red-700"
        />
        {error && <p className="text-sm font-semibold text-red-600">{error}</p>}
        <button
          onClick={login}
          disabled={loading}
          className="w-full py-3 rounded-xl bg-red-700 text-white font-bold disabled:opacity-60"
        >
          {loading ? "..." : "Login"}
        </button>
      </div>
    </div>
  );
}