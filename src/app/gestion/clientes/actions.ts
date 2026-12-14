"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isAuthenticated } from "@/lib/gestion/auth";
import {
  createCliente,
  updateCliente,
  deleteCliente,
  addContacto,
  updateContacto,
  deleteContacto,
} from "@/lib/gestion/clientes";
import type { ContactArea } from "@/lib/gestion/types";

async function requireAuth() {
  if (!(await isAuthenticated())) redirect("/gestion/login");
}

export async function createClienteAction(formData: FormData) {
  await requireAuth();
  const nombre = (formData.get("nombre") as string)?.trim();
  const sector = (formData.get("sector") as string)?.trim();
  if (!nombre || !sector) return;
  createCliente({
    nombre,
    sector,
    web:   (formData.get("web")   as string) || undefined,
    notas: (formData.get("notas") as string) || undefined,
  });
  redirect("/gestion/clientes");
}

export async function updateClienteAction(id: string, formData: FormData) {
  await requireAuth();
  updateCliente(id, {
    nombre: (formData.get("nombre") as string) || undefined,
    sector: (formData.get("sector") as string) || undefined,
    web:    (formData.get("web")    as string) || undefined,
    notas:  (formData.get("notas")  as string) || undefined,
  });
  revalidatePath(`/gestion/clientes/${id}`);
  redirect(`/gestion/clientes/${id}`);
}

export async function deleteClienteAction(id: string) {
  await requireAuth();
  deleteCliente(id);
  redirect("/gestion/clientes");
}

export async function addContactoAction(clienteId: string, formData: FormData) {
  await requireAuth();
  const nombre = (formData.get("nombre") as string)?.trim();
  const area   = (formData.get("area")   as ContactArea);
  if (!nombre || !area) return;
  addContacto(clienteId, {
    nombre,
    area,
    cargo:    (formData.get("cargo")    as string) || undefined,
    email:    (formData.get("email")    as string) || undefined,
    telefono: (formData.get("telefono") as string) || undefined,
    notas:    (formData.get("notas")    as string) || undefined,
  });
  revalidatePath(`/gestion/clientes/${clienteId}`);
}

export async function updateContactoAction(
  clienteId: string,
  contactoId: string,
  formData: FormData
) {
  await requireAuth();
  updateContacto(clienteId, contactoId, {
    nombre:   (formData.get("nombre")   as string) || undefined,
    area:     (formData.get("area")     as ContactArea) || undefined,
    cargo:    (formData.get("cargo")    as string) || undefined,
    email:    (formData.get("email")    as string) || undefined,
    telefono: (formData.get("telefono") as string) || undefined,
    notas:    (formData.get("notas")    as string) || undefined,
  });
  revalidatePath(`/gestion/clientes/${clienteId}`);
}

export async function deleteContactoAction(clienteId: string, contactoId: string) {
  await requireAuth();
  deleteContacto(clienteId, contactoId);
  revalidatePath(`/gestion/clientes/${clienteId}`);
}
