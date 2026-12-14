import 'server-only';
import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import { randomUUID } from 'crypto';
import type { Contacto, ContactArea } from './types';

export interface Cliente {
  id: string;
  nombre: string;
  sector: string;
  web?: string;
  notas?: string;
  contactos: Contacto[];
  creadoEn: string;
  actualizadoEn: string;
}

const DATA_PATH = join(process.cwd(), 'data', 'clientes.json');

function read(): Cliente[] {
  try {
    return JSON.parse(readFileSync(DATA_PATH, 'utf-8')) as Cliente[];
  } catch {
    return [];
  }
}

function write(data: Cliente[]): void {
  writeFileSync(DATA_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

export function getAll(): Cliente[] {
  return read();
}

export function getById(id: string): Cliente | undefined {
  return read().find((c) => c.id === id);
}

export function createCliente(input: {
  nombre: string;
  sector: string;
  web?: string;
  notas?: string;
}): Cliente {
  const now = new Date().toISOString();
  const cliente: Cliente = {
    id: randomUUID(),
    nombre:  input.nombre.trim(),
    sector:  input.sector.trim(),
    web:     input.web?.trim()   || undefined,
    notas:   input.notas?.trim() || undefined,
    contactos: [],
    creadoEn:     now,
    actualizadoEn: now,
  };
  const data = read();
  data.push(cliente);
  write(data);
  return cliente;
}

export function updateCliente(
  id: string,
  input: { nombre?: string; sector?: string; web?: string; notas?: string }
): Cliente | null {
  const data = read();
  const idx = data.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  data[idx] = {
    ...data[idx],
    nombre:        input.nombre?.trim()  ?? data[idx].nombre,
    sector:        input.sector?.trim()  ?? data[idx].sector,
    web:           input.web?.trim()     || undefined,
    notas:         input.notas?.trim()   || undefined,
    actualizadoEn: new Date().toISOString(),
  };
  write(data);
  return data[idx];
}

export function deleteCliente(id: string): boolean {
  const data = read();
  const next = data.filter((c) => c.id !== id);
  if (next.length === data.length) return false;
  write(next);
  return true;
}

export function addContacto(
  clienteId: string,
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
  const idx = data.findIndex((c) => c.id === clienteId);
  if (idx === -1) return null;
  const contacto: Contacto = {
    id:       randomUUID(),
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
  clienteId: string,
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
  const pIdx = data.findIndex((c) => c.id === clienteId);
  if (pIdx === -1) return null;
  const cIdx = data[pIdx].contactos.findIndex((c) => c.id === contactoId);
  if (cIdx === -1) return null;
  data[pIdx].contactos[cIdx] = {
    ...data[pIdx].contactos[cIdx],
    nombre:   input.nombre?.trim()   ?? data[pIdx].contactos[cIdx].nombre,
    area:     input.area              ?? data[pIdx].contactos[cIdx].area,
    cargo:    input.cargo?.trim()    || undefined,
    email:    input.email?.trim()    || undefined,
    telefono: input.telefono?.trim() || undefined,
    notas:    input.notas?.trim()    || undefined,
  };
  data[pIdx].actualizadoEn = new Date().toISOString();
  write(data);
  return data[pIdx].contactos[cIdx];
}

export function deleteContacto(clienteId: string, contactoId: string): boolean {
  const data = read();
  const pIdx = data.findIndex((c) => c.id === clienteId);
  if (pIdx === -1) return false;
  const before = data[pIdx].contactos.length;
  data[pIdx].contactos = data[pIdx].contactos.filter((c) => c.id !== contactoId);
  if (data[pIdx].contactos.length === before) return false;
  data[pIdx].actualizadoEn = new Date().toISOString();
  write(data);
  return true;
}
