"use client";
import { useActionState } from "react";
import { loginAction } from "./actions";
import Image from "next/image";

export default function LoginPage() {
  const [error, formAction, pending] = useActionState(loginAction, null);

  return (
    <div className="min-h-screen bg-brand-primary flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <Image
            src="/logo-ingelec.svg"
            alt="INGELEC San Carlos"
            width={160}
            height={44}
            className="h-10 w-auto mx-auto mb-6"
            unoptimized
          />
          <p className="text-brand-muted text-sm tracking-widest uppercase font-light">
            Gestión interna
          </p>
        </div>

        <form action={formAction} className="bg-white/5 border border-white/10 rounded-xl p-8">
          <h1 className="text-white text-xl font-light mb-6">Acceso</h1>

          {error && (
            <p className="text-red-400 text-sm mb-4 bg-red-900/20 border border-red-800/40 rounded px-3 py-2">
              {error}
            </p>
          )}

          <div className="mb-5">
            <label className="block text-brand-muted text-xs tracking-widest uppercase mb-2">
              Contraseña
            </label>
            <input
              type="password"
              name="password"
              autoFocus
              required
              className="w-full bg-white/5 border border-white/15 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-accent/60 transition-colors placeholder:text-white/20"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={pending}
            className="w-full bg-brand-accent text-white py-3 rounded-lg text-sm font-medium hover:bg-brand-secondary transition-colors disabled:opacity-50"
          >
            {pending ? "Ingresando…" : "Ingresar"}
          </button>
        </form>
      </div>
    </div>
  );
}
