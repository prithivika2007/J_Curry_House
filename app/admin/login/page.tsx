"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ADMIN_ACCOUNTS, AdminScope } from "@/lib/adminAccounts";

export default function AdminLogin() {
  const router = useRouter();
  const [branchId, setBranchId] = useState<AdminScope>("ho-kesavan-nagar");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    setLoading(true);
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ branchId, password }),
    });
    const data = await res.json().catch(() => ({}));
    setLoading(false);

    if (res.ok) {
      router.push("/admin/orders");
    } else {
      setError(data.error || "Wrong password");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#FFF7DF] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border-4 border-[#FFDF00] overflow-hidden">
        <div className="bg-[#C81010] px-6 py-5 text-white flex items-center gap-3 border-b-2 border-[#FFDF00]">
          <img
            src="/Logo.png"
            alt="J Curry House"
            className="w-12 h-12 rounded-2xl object-cover bg-[#FFDF00] border-2 border-white"
          />
          <div>
            <h1 className="text-xl font-extrabold text-[#FFDF00]">J Curry House Kitchen</h1>
            <p className="text-xs text-white/90">Select your branch or Owner login</p>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-stone-600">
              Branch / Role
            </label>
            <select
              value={branchId}
              onChange={(e) => {
                setBranchId(e.target.value as AdminScope);
                setError("");
              }}
              className="w-full border-2 border-stone-200 rounded-xl px-3.5 py-2.5 text-sm font-bold text-stone-900 bg-white outline-none focus:border-[#C81010]"
            >
              {ADMIN_ACCOUNTS.map((acc) => (
                <option key={acc.id} value={acc.id}>
                  {acc.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-stone-600">
              Branch Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && login()}
              placeholder="Enter password"
              className="w-full border-2 border-stone-200 rounded-xl px-3.5 py-2.5 text-stone-900 outline-none focus:border-[#C81010]"
            />
          </div>

          {error && (
            <p className="text-sm font-semibold text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-xl">
              {error}
            </p>
          )}

          <button
            onClick={login}
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-[#C81010] hover:bg-[#A30D0D] text-[#FFDF00] font-extrabold text-sm shadow-md disabled:opacity-60 cursor-pointer transition"
          >
            {loading ? "Signing in..." : "Login to Kitchen Dashboard"}
          </button>
        </div>
      </div>
    </div>
  );
}