"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import {
  checkPassword, endSession, requireAdmin, startSession,
} from "@/lib/admin-auth";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function login(_prev: { error?: string } | undefined, formData: FormData) {
  const pw = String(formData.get("password") ?? "");
  if (!checkPassword(pw)) {
    await new Promise((r) => setTimeout(r, 800)); // frena fuerza bruta
    return { error: "Contraseña incorrecta" };
  }
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

const ACCIONES = {
  confirmar: "confirmado",
  cancelar: "cancelado",
  realizado: "realizado",
  pendiente: "pendiente",
  guardar: null,
} as const;

const schema = z.object({
  id: z.uuid(),
  accion: z.enum(Object.keys(ACCIONES) as [keyof typeof ACCIONES, ...(keyof typeof ACCIONES)[]]),
  fecha: z.iso.date().optional().or(z.literal("")),
  hora: z.string().regex(/^\d{2}:\d{2}$/).optional().or(z.literal("")),
  duracion: z.coerce.number().int().min(15).max(720),
  notas: z.string().max(2000),
});

export async function actualizarTurno(formData: FormData) {
  await requireAdmin();
  const p = schema.parse({
    id: formData.get("id"),
    accion: formData.get("accion"),
    fecha: formData.get("fecha") ?? "",
    hora: formData.get("hora") ?? "",
    duracion: formData.get("duracion") ?? 120,
    notas: formData.get("notas") ?? "",
  });

  const estado = ACCIONES[p.accion];
  if (estado === "confirmado" && (!p.fecha || !p.hora)) throw new Error("Falta fecha u hora");

  const patch: Record<string, unknown> = {
    fecha_confirmada: p.fecha || null,
    hora_confirmada: p.hora || null,
    duracion_min: p.duracion,
    notas_admin: p.notas.trim() || null,
  };
  if (estado) patch.estado = estado;

  const { error } = await supabaseAdmin().from("turnos").update(patch).eq("id", p.id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin", "layout");
  redirect(`/admin/turnos/${p.id}`);
}
