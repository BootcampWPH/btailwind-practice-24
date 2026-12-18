import { getAuthUser } from "@/lib/auth";
import { AuthUser } from "@/types/auth.types";
import Link from "next/link";
import { redirect } from "next/navigation"
import { LogoutButton } from "../05-simple-auth-flow/LoginFormClient";


export default async function ProtectedPage({
  searchParams,
}:Readonly<{searchParams:Promise<{mode?:string}>}>) {

  const {mode} = await searchParams


  const user: AuthUser | null = await getAuthUser();

  if(!user && mode === "redirect"){
    redirect("/materials/05-simple-auth-flow")
  }


  if (!user) {
    return (
      <div className="mx-auto max-w-md space-y-4 rounded-lg border border-amber-300 bg-amber-50 p-6 text-center">
        <p className="text-4xl">🔒</p>
        <h1 className="text-xl font-bold">Akses Terbatas</h1>
        <p className="text-sm text-slate-700">
          Halaman ini hanya untuk member. Silakan login terlebih dahulu.
        </p>
        <Link
          href="/materials/05-simple-auth-flow"
          className="inline-block rounded-md bg-indigo-600 px-4 py-2 text-sm text-white"
        >
          Pergi ke halaman Login
        </Link>
        <p className="text-xs text-slate-500">
          Coba juga gaya auto-redirect:{' '}
          <Link
            href="/materials/06-protected-page-auth?mode=redirect"
            className="text-indigo-600 underline"
          >
            klik ini
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <header>
      <p className="text-sm font-semibold text-indigo-600">Materi 06</p>
      <h1 className="text-2xl font-bold">Protected Page dengan Simple Auth</h1>
      </header>

      <section className="space-y-2 rounded-lg border border-slate-200 bg-white p-6">
        <p>Nama:{user.name}</p>
        <p>Email:{user.email}</p>
        <p>Role:{user.role}</p>

        <div className="pt-2">
          <LogoutButton/>
        </div>
      </section>
    </div>
  );
}
