import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { logoutAction } from "./actions";

export const metadata = { title: "INGELEC · Gestión" };

export default function GestionLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-brand-bg dark:bg-[#1A0020] flex flex-col">
      {/* Top nav */}
      <header className="bg-brand-primary text-white px-5 xl:px-10 h-14 flex items-center justify-between shrink-0 border-b border-white/5">
        <div className="flex items-center gap-6">
          <Link href="/gestion/proveedores" className="shrink-0">
            <Image
              src="/logo-ingelec.svg"
              alt="INGELEC"
              width={110}
              height={32}
              unoptimized
              className="h-7 w-auto"
            />
          </Link>
          <nav className="hidden sm:flex items-center gap-1">
            <Link
              href="/gestion/clientes"
              className="px-3 py-1.5 text-sm text-white/70 hover:text-white hover:bg-white/8 rounded transition-colors"
            >
              Clientes
            </Link>
            <Link
              href="/gestion/proveedores"
              className="px-3 py-1.5 text-sm text-white/70 hover:text-white hover:bg-white/8 rounded transition-colors"
            >
              Proveedores
            </Link>
          </nav>
        </div>

        <form action={logoutAction}>
          <button
            type="submit"
            className="text-xs text-white/40 hover:text-white/70 transition-colors px-3 py-1.5 rounded hover:bg-white/5"
          >
            Cerrar sesión
          </button>
        </form>
      </header>

      <main className="flex-1 container mx-auto px-5 xl:px-10 py-8">
        {children}
      </main>
    </div>
  );
}
