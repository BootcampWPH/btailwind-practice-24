import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, findUser } from "@/lib/auth";
import type { AuthResponse, LoginPayload } from "@/types/auth.types";


function isLoginPayload(value: unknown): value is LoginPayload {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return typeof v.email === "string" && typeof v.password === "string";
}

export async function POST(request: Request): Promise<NextResponse<AuthResponse>> {
  const body: unknown = await request.json().catch(() => null);
  if (!isLoginPayload(body)) {
    return NextResponse.json(
      { ok: false, message: "Email dan password wajib diisi." },
      { status: 400 },
    );
  }

  const user = findUser(body.email, body.password);
  if (!user) {
    return NextResponse.json(
      { ok: false, message: "Email atau password salah." },
      { status: 401 },
    );
  }

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, user.email, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60,
    secure: process.env.NODE_ENV === "production",
  });

  return NextResponse.json({ ok: true, message: "Login berhasil.", user });
}
