"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isAuthenticated } from "@/lib/gestion/auth";
import {
  createProveedor,
  updateProveedor,
  deleteProveedor,
  addContacto,
  updateContacto,
  deleteContacto,
} from "@/lib/gestion/proveedores";
import type { ContactArea } from "@/lib/gestion/types";

async function requireAuth() {
  if (!(await isAuthenticated())) redirect("/gestion/login");
}

export async function createProveedorAction(formData: FormData) {
  await requireAuth();
  const nombre = (formData.get("nombre") as string)?.trim();
  const rubro  = (formData.get("rubro")  as string)?.trim();
  if (!nombre || !rubro) return;
  createProveedor({
    nombre,
    rubro,
    web:   (formData.get("web")   as string) || undefined,
    notas: (formData.get("notas") as string) || undefined,
  });
  redirect("/gestion/proveedores");
}

export async function updateProveedorAction(id: string, formData: FormData) {
  await requireAuth();
  updateProveedor(id, {
    nombre: (formData.get("nombre") as string) || undefined,
    rubro:  (formData.get("rubro")  as string) || undefined,
    web:    (formData.get("web")    as string) || undefined,
    notas:  (formData.get("notas")  as string) || undefined,
  });
  revalidatePath(`/gestion/proveedores/${id}`);
  redirect(`/gestion/proveedores/${id}`);
}

export async function deleteProveedorAction(id: string) {
  await requireAuth();
  deleteProveedor(id);
  redirect("/gestion/proveedores");
}

export async function addContactoAction(proveedorId: string, formData: FormData) {
  await requireAuth();
  const nombre = (formData.get("nombre") as string)?.trim();
  const area   = (formData.get("area")   as ContactArea);
  if (!nombre || !area) return;
  addContacto(proveedorId, {
    nombre,
    area,
    cargo:    (formData.get("cargo")    as string) || undefined,
    email:    (formData.get("email")    as string) || undefined,
    telefono: (formData.get("telefono") as string) || undefined,
    notas:    (formData.get("notas")    as string) || undefined,
  });
  revalidatePath(`/gestion/proveedores/${proveedorId}`);
}

export async function updateContactoAction(
  proveedorId: string,
  contactoId: string,
  formData: FormData
) {
  await requireAuth();
  updateContacto(proveedorId, contactoId, {
    nombre:   (formData.get("nombre")   as string) || undefined,
    area:     (formData.get("area")     as ContactArea) || undefined,
    cargo:    (formData.get("cargo")    as string) || undefined,
    email:    (formData.get("email")    as string) || undefined,
    telefono: (formData.get("telefono") as string) || undefined,
    notas:    (formData.get("notas")    as string) || undefined,
  });
  revalidatePath(`/gestion/proveedores/${proveedorId}`);
}

export async function deleteContactoAction(proveedorId: string, contactoId: string) {
  await requireAuth();
  deleteContacto(proveedorId, contactoId);
  revalidatePath(`/gestion/proveedores/${proveedorId}`);
}
