export type ContactArea =
  | 'ventas'
  | 'compras'
  | 'soporte_tecnico'
  | 'gerencia'
  | 'administracion'
  | 'cobranzas'
  | 'logistica'
  | 'otro';

export const CONTACT_AREA_LABELS: Record<ContactArea, string> = {
  ventas:          'Ventas',
  compras:         'Compras',
  soporte_tecnico: 'Soporte técnico',
  gerencia:        'Gerencia',
  administracion:  'Administración',
  cobranzas:       'Cobranzas',
  logistica:       'Logística',
  otro:            'Otro',
};

export const CONTACT_AREA_COLORS: Record<ContactArea, string> = {
  ventas:          'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  compras:         'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300',
  soporte_tecnico: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
  gerencia:        'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300',
  administracion:  'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300',
  cobranzas:       'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300',
  logistica:       'bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300',
  otro:            'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
};

export interface Contacto {
  id: string;
  nombre: string;
  area: ContactArea;
  cargo?: string;
  email?: string;
  telefono?: string;
  notas?: string;
}

export interface Proveedor {
  id: string;
  nombre: string;
  rubro: string;
  web?: string;
  notas?: string;
  contactos: Contacto[];
  creadoEn: string;
  actualizadoEn: string;
}
