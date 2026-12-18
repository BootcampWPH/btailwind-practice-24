import Link from "next/link";
import { MATERIALS } from "@/lib/materials";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <section className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white">
        <p className="text-sm opacity-80">Meet 24 • Beginner Software Engineering Bootcamp</p>
        <h1 className="mt-1 text-3xl font-bold">Next.js + Data</h1>
        <p className="mt-2 max-w-2xl text-sm opacity-90">
          Server & Client Data Fetching, TanStack Query, SSR + Hydration, dan Simple Auth Flow — menggunakan FakeStore API.
        </p>
        <p className="mt-3 text-xs opacity-80">
          Mentor: Henry Rivardo - Software Engineer
        </p>
      </section>

      <ol className="grid gap-3 sm:grid-cols-2">
        {MATERIALS.map((m) => (
          <li key={m.href}>
            <Link
              href={m.href}
              className="block h-full rounded-lg border border-slate-200 bg-white p-4 transition hover:border-indigo-400 hover:shadow"
            >
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="rounded bg-indigo-100 px-2 py-0.5 font-semibold text-indigo-700">
                  Materi {m.no}
                </span>
              </div>
              <h2 className="mt-2 font-semibold">{m.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{m.summary}</p>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
