"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MATERIALS } from "@/lib/materials";

export default function MaterialNav() {
  const pathname = usePathname();

  const index = MATERIALS.findIndex((m) => pathname.startsWith(m.href));
  const prev = index > 0 ? MATERIALS[index - 1] : undefined;
  const next = index >= 0 && index < MATERIALS.length - 1 ? MATERIALS[index + 1] : undefined;
  const current = index >= 0 ? MATERIALS[index] : undefined;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div>
          <Link href="/" className="text-base font-bold text-indigo-700">
            Meet 24 — Next.js + Data
          </Link>
          <p className="text-xs text-slate-500">Henry Rivardo - Software Engineer</p>
        </div>

        <nav className="flex items-center gap-2 text-sm">
          <Link href="/" className="rounded-md border border-slate-300 px-3 py-1.5 hover:bg-slate-100">
            ☰ Daftar Materi
          </Link>
          {current && (
            <span className="hidden text-slate-500 sm:inline">
              Materi {current.no}/07
            </span>
          )}
          {prev ? (
            <Link href={prev.href} className="rounded-md bg-slate-800 px-3 py-1.5 text-white hover:bg-slate-700">
              ← Previous
            </Link>
          ) : (
            <span className="rounded-md bg-slate-200 px-3 py-1.5 text-slate-400">← Previous</span>
          )}
          {next ? (
            <Link href={next.href} className="rounded-md bg-indigo-600 px-3 py-1.5 text-white hover:bg-indigo-500">
              Next →
            </Link>
          ) : (
            <span className="rounded-md bg-slate-200 px-3 py-1.5 text-slate-400">Next →</span>
          )}
        </nav>
      </div>
    </header>
  );
}
