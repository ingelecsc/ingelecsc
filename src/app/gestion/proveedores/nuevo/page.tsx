import Link from "next/link";
import { createProveedorAction } from "../actions";

export default function NuevoProveedorPage() {
  return (
    <div className="max-w-lg">
      <div className="mb-6">
        <Link
          href="/gestion/proveedores"
          className="text-xs text-brand-muted hover:text-brand-accent transition-colors"
        >
          ← Volver
        </Link>
        <h1 className="text-2xl font-light text-brand-text dark:text-white mt-3">
          Nuevo proveedor
        </h1>
      </div>

      <form
        action={createProveedorAction}
        className="bg-white dark:bg-brand-primary/20 border border-brand-light dark:border-brand-primary/30 rounded-xl p-6 space-y-5"
      >
        <Field label="Nombre *" name="nombre" placeholder="Ej: Siemens Argentina SA" required />
        <Field label="Rubro *"  name="rubro"  placeholder="Ej: Automatización industrial" required />
        <Field label="Sitio web" name="web"   placeholder="https://..." type="url" />
        <div>
          <label className="block text-xs text-brand-muted tracking-widest uppercase mb-2">
            Notas
          </label>
          <textarea
            name="notas"
            rows={3}
            className="w-full border border-brand-light dark:border-brand-primary/40 rounded-lg px-3 py-2.5 text-sm bg-transparent text-brand-text dark:text-white focus:outline-none focus:border-brand-accent/60 resize-none placeholder:text-brand-muted/50"
            placeholder="Observaciones generales…"
          />
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            className="bg-brand-accent text-white text-sm px-5 py-2.5 rounded-lg hover:bg-brand-secondary transition-colors"
          >
            Guardar proveedor
          </button>
          <Link
            href="/gestion/proveedores"
            className="text-sm text-brand-muted px-4 py-2.5 rounded-lg hover:bg-brand-bg dark:hover:bg-brand-primary/30 transition-colors"
          >
            Cancelar
          </Link>
        </div>
      </form>
    </div>
  );
}

function Field({
  label, name, placeholder, required, type = "text",
}: {
  label: string; name: string; placeholder?: string; required?: boolean; type?: string;
}) {
  return (
    <div>
      <label className="block text-xs text-brand-muted tracking-widest uppercase mb-2">
        {label}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full border border-brand-light dark:border-brand-primary/40 rounded-lg px-3 py-2.5 text-sm bg-transparent text-brand-text dark:text-white focus:outline-none focus:border-brand-accent/60 placeholder:text-brand-muted/50"
      />
    </div>
  );
}
