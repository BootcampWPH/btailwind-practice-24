import { getAuthUser } from "@/lib/auth";
import { AuthUser } from "@/types/auth.types";
import LoginFormClient from "./LoginFormClient";

export default async function SimpleAuthPage() {

  const user: AuthUser | null = await getAuthUser()

  return (
    <div className="space-y-2">
      <header>
      <p className="text-sm font-semibold text-indigo-600">Materi 05</p>
      <h1 className="text-2xl font-bold">Simple Auth Flow (Cookie & Route Handler)</h1>
      </header>
      <LoginFormClient initialUser={user}/>
    </div>
  );
}
