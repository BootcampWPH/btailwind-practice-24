import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SESSION_COOKIE_NAME } from "@/lib/auth";
import type { AuthResponse } from "@/types/auth.types";

export async function POST(): Promise<NextResponse<AuthResponse>> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
  return NextResponse.json({ ok: true, message: "Logout berhasil." });
}
