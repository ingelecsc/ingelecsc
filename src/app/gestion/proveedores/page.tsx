import Link from "next/link";
import { getAll } from "@/lib/gestion/proveedores";
import { CONTACT_AREA_LABELS, CONTACT_AREA_COLORS } from "@/lib/gestion/types";

export const dynamic = "force-dynamic";

export default function ProveedoresPage() {
  const proveedores = getAll();

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-light text-brand-text dark:text-white">
            Proveedores
          </h1>
          <p className="text-sm text-brand-muted mt-1">
            {proveedores.length} proveedor{proveedores.length !== 1 ? "es" : ""}
          </p>
        </div>
        <Link
          href="/gestion/proveedores/nuevo"
          className="inline-flex items-center gap-2 bg-brand-accent text-white text-sm px-4 py-2.5 rounded-lg hover:bg-brand-secondary transition-colors font-normal"
        >
          <span className="text-lg leading-none">+</span>
          Nuevo proveedor
        </Link>
      </div>

      {/* Empty state */}
      {proveedores.length === 0 && (
        <div className="text-center py-24 border-2 border-dashed border-brand-light dark:border-brand-primary/30 rounded-xl">
          <p className="text-brand-muted text-sm mb-4">No hay proveedores cargados</p>
          <Link
            href="/gestion/proveedores/nuevo"
            className="text-brand-accent text-sm hover:underline"
          >
            Agregar el primero →
          </Link>
        </div>
      )}

      {/* Table */}
      {proveedores.length > 0 && (
        <div className="bg-white dark:bg-brand-primary/20 rounded-xl border border-brand-light dark:border-brand-primary/30 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-brand-light dark:border-brand-primary/30 bg-brand-bg dark:bg-brand-primary/30">
                <th className="text-left px-5 py-3 text-xs font-normal text-brand-muted tracking-widest uppercase">
                  Proveedor
                </th>
                <th className="text-left px-5 py-3 text-xs font-normal text-brand-muted tracking-widest uppercase hidden md:table-cell">
                  Rubro
                </th>
                <th className="text-left px-5 py-3 text-xs font-normal text-brand-muted tracking-widest uppercase hidden lg:table-cell">
                  Contactos
                </th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {proveedores.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-brand-light dark:border-brand-primary/30 last:border-0 hover:bg-brand-bg dark:hover:bg-brand-primary/10 transition-colors"
                >
                  <td className="px-5 py-4">
                    <span className="font-normal text-brand-text dark:text-white">
                      {p.nombre}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-brand-muted hidden md:table-cell">
                    {p.rubro}
                  </td>
                  <td className="px-5 py-4 hidden lg:table-cell">
                    {p.contactos.length === 0 ? (
                      <span className="text-brand-muted/60 text-xs">—</span>
                    ) : (
                      <div className="flex flex-wrap gap-1.5">
                        {p.contactos.slice(0, 4).map((c) => (
                          <span
                            key={c.id}
                            className={`text-[10px] px-2 py-0.5 rounded-full font-normal ${CONTACT_AREA_COLORS[c.area]}`}
                          >
                            {CONTACT_AREA_LABELS[c.area]}
                          </span>
                        ))}
                        {p.contactos.length > 4 && (
                          <span className="text-[10px] text-brand-muted">
                            +{p.contactos.length - 4}
                          </span>
                        )}
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/gestion/proveedores/${p.id}`}
                      className="text-xs text-brand-accent hover:text-brand-secondary font-normal"
                    >
                      Ver →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
