"use server";
import { redirect } from "next/navigation";
import { setSession } from "@/lib/gestion/auth";

export async function loginAction(
  _prev: string | null,
  formData: FormData
): Promise<string | null> {
  const password = formData.get("password") as string;

  if (!password || password !== process.env.GESTION_PASSWORD) {
    return "Contraseña incorrecta.";
  }

  await setSession();
  redirect("/gestion/proveedores");
}
