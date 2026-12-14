"use server";
import { redirect } from "next/navigation";
import { clearSession } from "@/lib/gestion/auth";

export async function logoutAction() {
  await clearSession();
  redirect("/gestion/login");
}
