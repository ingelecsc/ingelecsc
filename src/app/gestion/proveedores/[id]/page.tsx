import { notFound } from "next/navigation";
import Link from "next/link";
import { getById } from "@/lib/gestion/proveedores";
import {
  CONTACT_AREA_LABELS,
  CONTACT_AREA_COLORS,
  type ContactArea,
} from "@/lib/gestion/types";
import {
  addContactoAction,
  deleteContactoAction,
  deleteProveedorAction,
  updateContactoAction,
} from "../actions";

export const dynamic = "force-dynamic";

const AREAS = Object.entries(CONTACT_AREA_LABELS) as [ContactArea, string][];

export default async function ProveedorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const proveedor = getById(id);
  if (!proveedor) notFound();

  const addContactoBound = addContactoAction.bind(null, id);
  const deleteProveedorBound = deleteProveedorAction.bind(null, id);

  return (
    <div className="max-w-3xl">
      {/* Back */}
      <Link
        href="/gestion/proveedores"
        className="text-xs text-brand-muted hover:text-brand-accent transition-colors"
      >
        ← Proveedores
      </Link>

      {/* Proveedor header */}
      <div className="mt-4 mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-light text-brand-text dark:text-white">
            {proveedor.nombre}
          </h1>
          <p className="text-brand-muted text-sm mt-1">{proveedor.rubro}</p>
          {proveedor.web && (
            <a
              href={proveedor.web}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-brand-accent hover:underline mt-1 inline-block"
            >
              {proveedor.web}
            </a>
          )}
          {proveedor.notas && (
            <p className="text-sm text-brand-muted/80 mt-2 italic">{proveedor.notas}</p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href={`/gestion/proveedores/${id}/editar`}
            className="text-xs text-brand-muted border border-brand-light dark:border-brand-primary/40 px-3 py-2 rounded-lg hover:bg-brand-bg dark:hover:bg-brand-primary/30 transition-colors"
          >
            Editar
          </Link>
          <form action={deleteProveedorBound}>
            <button
              type="submit"
              className="text-xs text-red-500 border border-red-200 dark:border-red-900/40 px-3 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              onClick={(e) => {
                if (!confirm(`¿Eliminar ${proveedor.nombre}?`)) e.preventDefault();
              }}
            >
              Eliminar
            </button>
          </form>
        </div>
      </div>

      {/* Contacts section */}
      <section>
        <h2 className="text-xs text-brand-muted tracking-widest uppercase mb-4">
          Contactos ({proveedor.contactos.length})
        </h2>

        {/* Contact cards */}
        {proveedor.contactos.length === 0 && (
          <p className="text-sm text-brand-muted/60 mb-6">Sin contactos aún.</p>
        )}

        <div className="space-y-3 mb-8">
          {proveedor.contactos.map((c) => {
            const updateBound = updateContactoAction.bind(null, id, c.id);
            const deleteBound = deleteContactoAction.bind(null, id, c.id);
            return (
              <details
                key={c.id}
                className="group bg-white dark:bg-brand-primary/20 border border-brand-light dark:border-brand-primary/30 rounded-xl"
              >
                <summary className="flex items-center gap-3 px-5 py-4 cursor-pointer list-none select-none">
                  <span
                    className={`text-[10px] px-2.5 py-1 rounded-full font-normal shrink-0 ${CONTACT_AREA_COLORS[c.area]}`}
                  >
                    {CONTACT_AREA_LABELS[c.area]}
                  </span>
                  <span className="font-normal text-sm text-brand-text dark:text-white flex-1">
                    {c.nombre}
                  </span>
                  {c.cargo && (
                    <span className="text-xs text-brand-muted hidden sm:block">{c.cargo}</span>
                  )}
                  <svg
                    className="w-4 h-4 text-brand-muted group-open:rotate-180 transition-transform shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>

                <div className="px-5 pb-5 border-t border-brand-light dark:border-brand-primary/30">
                  {/* Quick info */}
                  <div className="flex flex-wrap gap-4 py-4 text-sm">
                    {c.email && (
                      <a href={`mailto:${c.email}`} className="text-brand-accent hover:underline">
                        {c.email}
                      </a>
                    )}
                    {c.telefono && (
                      <a href={`tel:${c.telefono}`} className="text-brand-muted hover:text-brand-accent transition-colors">
                        {c.telefono}
                      </a>
                    )}
                    {c.notas && (
                      <span className="text-brand-muted/80 italic w-full">{c.notas}</span>
                    )}
                  </div>

                  {/* Edit form */}
                  <form action={updateBound} className="grid grid-cols-2 gap-3 mt-2">
                    <ContactField label="Nombre" name="nombre" defaultValue={c.nombre} required />
                    <div>
                      <label className="block text-[10px] text-brand-muted tracking-widest uppercase mb-1.5">
                        Área
                      </label>
                      <select
                        name="area"
                        defaultValue={c.area}
                        className="w-full border border-brand-light dark:border-brand-primary/40 rounded-lg px-3 py-2 text-xs bg-transparent text-brand-text dark:text-white focus:outline-none focus:border-brand-accent/60"
                      >
                        {AREAS.map(([val, label]) => (
                          <option key={val} value={val}>{label}</option>
                        ))}
                      </select>
                    </div>
                    <ContactField label="Cargo" name="cargo" defaultValue={c.cargo} />
                    <ContactField label="Email" name="email" defaultValue={c.email} type="email" />
                    <ContactField label="Teléfono" name="telefono" defaultValue={c.telefono} />
                    <ContactField label="Notas" name="notas" defaultValue={c.notas} />

                    <div className="col-span-2 flex items-center justify-between gap-3 pt-1">
                      <button
                        type="submit"
                        className="text-xs bg-brand-accent text-white px-4 py-2 rounded-lg hover:bg-brand-secondary transition-colors"
                      >
                        Actualizar
                      </button>
                      <form action={deleteBound}>
                        <button
                          type="submit"
                          className="text-xs text-red-500 hover:underline"
                          onClick={(e) => {
                            if (!confirm("¿Eliminar este contacto?")) e.preventDefault();
                          }}
                        >
                          Eliminar contacto
                        </button>
                      </form>
                    </div>
                  </form>
                </div>
              </details>
            );
          })}
        </div>

        {/* Add contact form */}
        <details className="bg-brand-bg dark:bg-brand-primary/10 border border-dashed border-brand-light dark:border-brand-primary/30 rounded-xl">
          <summary className="px-5 py-4 cursor-pointer list-none select-none text-sm text-brand-accent hover:text-brand-secondary transition-colors font-normal">
            + Agregar contacto
          </summary>
          <form
            action={addContactoBound}
            className="px-5 pb-5 border-t border-brand-light dark:border-brand-primary/30 grid grid-cols-2 gap-3 pt-4"
          >
            <ContactField label="Nombre *" name="nombre" required />
            <div>
              <label className="block text-[10px] text-brand-muted tracking-widest uppercase mb-1.5">
                Área *
              </label>
              <select
                name="area"
                required
                className="w-full border border-brand-light dark:border-brand-primary/40 rounded-lg px-3 py-2 text-xs bg-transparent text-brand-text dark:text-white focus:outline-none focus:border-brand-accent/60"
              >
                <option value="">Seleccionar…</option>
                {AREAS.map(([val, label]) => (
                  <option key={val} value={val}>{label}</option>
                ))}
              </select>
            </div>
            <ContactField label="Cargo" name="cargo" />
            <ContactField label="Email" name="email" type="email" />
            <ContactField label="Teléfono" name="telefono" />
            <ContactField label="Notas" name="notas" />

            <div className="col-span-2 pt-1">
              <button
                type="submit"
                className="bg-brand-accent text-white text-xs px-5 py-2.5 rounded-lg hover:bg-brand-secondary transition-colors"
              >
                Agregar contacto
              </button>
            </div>
          </form>
        </details>
      </section>
    </div>
  );
}

function ContactField({
  label, name, defaultValue, required, type = "text",
}: {
  label: string; name: string; defaultValue?: string; required?: boolean; type?: string;
}) {
  return (
    <div>
      <label className="block text-[10px] text-brand-muted tracking-widest uppercase mb-1.5">
        {label}
      </label>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue}
        required={required}
        className="w-full border border-brand-light dark:border-brand-primary/40 rounded-lg px-3 py-2 text-xs bg-transparent text-brand-text dark:text-white focus:outline-none focus:border-brand-accent/60 placeholder:text-brand-muted/40"
      />
    </div>
  );
}
