"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    setLoading(false);

    if (res.ok) {
      router.push("/admin");
      router.refresh();
    } else {
      setError("Invalid username or password");
    }
  }

  return (
    <section className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-xl border border-border-slate bg-white p-6 shadow-lg"
      >
        <h1 className="text-xl font-bold text-deep-slate">Admin Login</h1>
        <p className="mt-1 text-sm text-slate-500">
          Sea View Tours & Travel staff only
        </p>

        <label className="mt-4 block text-xs font-semibold text-slate-600">
          Username
        </label>
        <input
          type="text"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username"
          className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm"
        />

        <label className="mt-3 block text-xs font-semibold text-slate-600">
          Password
        </label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          className="mt-1 min-h-[44px] w-full rounded-lg border border-border-slate px-3 text-sm"
        />

        {error && <p className="mt-2 text-sm text-urgency-crimson">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="btn-primary-orange mt-5 w-full"
        >
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
    </section>
  );
}