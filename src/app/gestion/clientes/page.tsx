import Link from "next/link";
import { getAll } from "@/lib/gestion/clientes";
import { CONTACT_AREA_LABELS, CONTACT_AREA_COLORS } from "@/lib/gestion/types";

export const dynamic = "force-dynamic";

export default function ClientesPage() {
  const clientes = getAll();

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-light text-brand-text dark:text-white">
            Clientes
          </h1>
          <p className="text-sm text-brand-muted mt-1">
            {clientes.length} cliente{clientes.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link
          href="/gestion/clientes/nuevo"
          className="inline-flex items-center gap-2 bg-brand-accent text-white text-sm px-4 py-2.5 rounded-lg hover:bg-brand-secondary transition-colors font-normal"
        >
          <span className="text-lg leading-none">+</span>
          Nuevo cliente
        </Link>
      </div>

      {/* Empty state */}
      {clientes.length === 0 && (
        <div className="text-center py-24 border-2 border-dashed border-brand-light dark:border-brand-primary/30 rounded-xl">
          <p className="text-brand-muted text-sm mb-4">No hay clientes cargados</p>
          <Link
            href="/gestion/clientes/nuevo"
            className="text-brand-accent text-sm hover:underline"
          >
            Agregar el primero →
          </Link>
        </div>
      )}

      {/* Table */}
      {clientes.length > 0 && (
        <div className="bg-white dark:bg-brand-primary/20 rounded-xl border border-brand-light dark:border-brand-primary/30 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-brand-light dark:border-brand-primary/30 bg-brand-bg dark:bg-brand-primary/30">
                <th className="text-left px-5 py-3 text-xs font-normal text-brand-muted tracking-widest uppercase">
                  Cliente
                </th>
                <th className="text-left px-5 py-3 text-xs font-normal text-brand-muted tracking-widest uppercase hidden md:table-cell">
                  Sector
                </th>
                <th className="text-left px-5 py-3 text-xs font-normal text-brand-muted tracking-widest uppercase hidden lg:table-cell">
                  Contactos
                </th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {clientes.map((c) => (
                <tr
                  key={c.id}
                  className="border-b border-brand-light dark:border-brand-primary/30 last:border-0 hover:bg-brand-bg dark:hover:bg-brand-primary/10 transition-colors"
                >
                  <td className="px-5 py-4">
                    <span className="font-normal text-brand-text dark:text-white">
                      {c.nombre}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-brand-muted hidden md:table-cell">
                    {c.sector}
                  </td>
                  <td className="px-5 py-4 hidden lg:table-cell">
                    {c.contactos.length === 0 ? (
                      <span className="text-brand-muted/60 text-xs">—</span>
                    ) : (
                      <div className="flex flex-wrap gap-1.5">
                        {c.contactos.slice(0, 4).map((ct) => (
                          <span
                            key={ct.id}
                            className={`text-[10px] px-2 py-0.5 rounded-full font-normal ${CONTACT_AREA_COLORS[ct.area]}`}
                          >
                            {CONTACT_AREA_LABELS[ct.area]}
                          </span>
                        ))}
                        {c.contactos.length > 4 && (
                          <span className="text-[10px] text-brand-muted">
                            +{c.contactos.length - 4}
                          </span>
                        )}
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/gestion/clientes/${c.id}`}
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
