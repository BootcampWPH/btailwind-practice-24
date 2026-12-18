import type { Metadata } from "next";
import "./globals.css";
import MaterialNav from "@/components/MaterialNav";
import Providers from "@/components/Provider";

export const metadata: Metadata = {
  title: "Meet 24 — Next.js + Data",
  description: "Live coding Meet 24",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <Providers>
        <MaterialNav />
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
