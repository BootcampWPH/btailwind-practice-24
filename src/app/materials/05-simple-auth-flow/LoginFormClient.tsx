"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { AuthResponse, AuthUser, LoginPayload } from "@/types/auth.types";

export function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);

  async function handleLogout(): Promise<void> {
    setLoading(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
    setLoading(false);
  }

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      className="rounded-md bg-red-600 px-4 py-2 text-sm text-white disabled:opacity-50"
    >
      {loading ? "Keluar..." : "Logout"}
    </button>
  );
}

export default function LoginFormClient({
  initialUser,
}: Readonly<{ initialUser: AuthUser | null }>) {
  const router = useRouter();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  function fillDemoAccount(): void {
    setEmail("mentee@bootcamp.id");
    setPassword("password123");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const payload: LoginPayload = { email, password };
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = (await res.json()) as AuthResponse;
    setMessage(result.message);
    setLoading(false);

    if (result.ok) {
      router.refresh();
    }
  }

  if (initialUser) {
    return (
      <div className="space-y-3 rounded-lg border border-green-300 bg-green-50 p-4">
        <p className="font-semibold text-green-800">✅ Sudah login sebagai {initialUser.name}</p>
        <p className="text-sm text-green-700">
          {initialUser.email} • role: {initialUser.role}
        </p>
        <LogoutButton />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-sm space-y-3 rounded-lg border border-slate-200 bg-white p-4">
      <p className="text-sm text-slate-600">
        Akun demo: <code>mentee@bootcamp.id</code> / <code>password123</code>
      </p>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
        className="w-full rounded border border-slate-300 px-3 py-2 text-sm"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
        className="w-full rounded border border-slate-300 px-3 py-2 text-sm"
      />
      <div className="flex gap-2">
        <button type="submit" disabled={loading} className="rounded-md bg-indigo-600 px-4 py-2 text-sm text-white disabled:opacity-50">
          {loading ? "Memproses..." : "Login"}
        </button>
        <button type="button" onClick={fillDemoAccount} className="rounded-md border border-slate-300 px-4 py-2 text-sm hover:bg-slate-100">
          Isi Akun Demo
        </button>
      </div>
      {message && <p className="text-sm text-red-600">{message}</p>}
    </form>
  );
}
