import 'server-only';
import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import { randomUUID } from 'crypto';
import type { Proveedor, Contacto, ContactArea } from './types';

const DATA_PATH = join(process.cwd(), 'data', 'proveedores.json');

function read(): Proveedor[] {
  try {
    return JSON.parse(readFileSync(DATA_PATH, 'utf-8')) as Proveedor[];
  } catch {
    return [];
  }
}

function write(data: Proveedor[]): void {
  writeFileSync(DATA_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

export function getAll(): Proveedor[] {
  return read();
}

export function getById(id: string): Proveedor | undefined {
  return read().find((p) => p.id === id);
}

export function createProveedor(input: {
  nombre: string;
  rubro: string;
  web?: string;
  notas?: string;
}): Proveedor {
  const now = new Date().toISOString();
  const proveedor: Proveedor = {
    id: randomUUID(),
    nombre: input.nombre.trim(),
    rubro: input.rubro.trim(),
    web: input.web?.trim() || undefined,
    notas: input.notas?.trim() || undefined,
    contactos: [],
    creadoEn: now,
    actualizadoEn: now,
  };
  const data = read();
  data.push(proveedor);
  write(data);
  return proveedor;
}

export function updateProveedor(
  id: string,
  input: { nombre?: string; rubro?: string; web?: string; notas?: string }
): Proveedor | null {
  const data = read();
  const idx = data.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  data[idx] = {
    ...data[idx],
    nombre:        input.nombre?.trim()  ?? data[idx].nombre,
    rubro:         input.rubro?.trim()   ?? data[idx].rubro,
    web:           input.web?.trim()     || undefined,
    notas:         input.notas?.trim()   || undefined,
    actualizadoEn: new Date().toISOString(),
  };
  write(data);
  return data[idx];
}

export function deleteProveedor(id: string): boolean {
  const data = read();
  const next = data.filter((p) => p.id !== id);
  if (next.length === data.length) return false;
  write(next);
  return true;
}

export function addContacto(
  proveedorId: string,
  input: {
    nombre: string;
    area: ContactArea;
    cargo?: string;
    email?: string;
    telefono?: string;
    notas?: string;
  }
): Contacto | null {
  const data = read();
  const idx = data.findIndex((p) => p.id === proveedorId);
  if (idx === -1) return null;
  const contacto: Contacto = {
    id: randomUUID(),
    nombre:   input.nombre.trim(),
    area:     input.area,
    cargo:    input.cargo?.trim()    || undefined,
    email:    input.email?.trim()    || undefined,
    telefono: input.telefono?.trim() || undefined,
    notas:    input.notas?.trim()    || undefined,
  };
  data[idx].contactos.push(contacto);
  data[idx].actualizadoEn = new Date().toISOString();
  write(data);
  return contacto;
}

export function updateContacto(
  proveedorId: string,
  contactoId: string,
  input: {
    nombre?: string;
    area?: ContactArea;
    cargo?: string;
    email?: string;
    telefono?: string;
    notas?: string;
  }
): Contacto | null {
  const data = read();
  const pIdx = data.findIndex((p) => p.id === proveedorId);
  if (pIdx === -1) return null;
  const cIdx = data[pIdx].contactos.findIndex((c) => c.id === contactoId);
  if (cIdx === -1) return null;
  data[pIdx].contactos[cIdx] = {
    ...data[pIdx].contactos[cIdx],
    nombre:   input.nombre?.trim()    ?? data[pIdx].contactos[cIdx].nombre,
    area:     input.area              ?? data[pIdx].contactos[cIdx].area,
    cargo:    input.cargo?.trim()     || undefined,
    email:    input.email?.trim()     || undefined,
    telefono: input.telefono?.trim()  || undefined,
    notas:    input.notas?.trim()     || undefined,
  };
  data[pIdx].actualizadoEn = new Date().toISOString();
  write(data);
  return data[pIdx].contactos[cIdx];
}

export function deleteContacto(proveedorId: string, contactoId: string): boolean {
  const data = read();
  const pIdx = data.findIndex((p) => p.id === proveedorId);
  if (pIdx === -1) return false;
  const before = data[pIdx].contactos.length;
  data[pIdx].contactos = data[pIdx].contactos.filter((c) => c.id !== contactoId);
  if (data[pIdx].contactos.length === before) return false;
  data[pIdx].actualizadoEn = new Date().toISOString();
  write(data);
  return true;
}
