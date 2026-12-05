"use server";

import { randomUUID } from "node:crypto";
import { z } from "zod";
import { BUCKET, supabaseAdmin } from "@/lib/supabase/admin";
import { HORARIOS, SERVICIOS } from "@/lib/content";

const EXTS = ["jpg", "jpeg", "png", "webp", "heic"] as const;

export type UploadSlot = { path: string; token: string };

/** Genera URLs firmadas para que el navegador suba las fotos directo a Storage. */
export async function createUploadSlots(input: {
  actual: boolean;
  referencias: string[]; // extensiones
}): Promise<{ batchId: string; actual?: UploadSlot; referencias: UploadSlot[] }> {
  const parsed = z
    .object({
      actual: z.boolean(),
      referencias: z.array(z.enum(EXTS)).max(6),
    })
    .parse(input);

  const sb = supabaseAdmin();
  const batchId = randomUUID();

  const sign = async (name: string): Promise<UploadSlot> => {
    const path = `${batchId}/${name}`;
    const { data, error } = await sb.storage.from(BUCKET).createSignedUploadUrl(path);
    if (error || !data) throw new Error("No se pudo preparar la subida");
    return { path, token: data.token };
  };

  const actual = parsed.actual ? await sign("actual.jpg") : undefined;
  const referencias = await Promise.all(
    parsed.referencias.map((ext, i) => sign(`ref-${i + 1}.${ext}`)),
  );
  return { batchId, actual, referencias };
}

const turnoSchema = z.object({
  batchId: z.uuid(),
  nombre: z.string().trim().min(2).max(100),
  whatsapp: z.string().trim().min(6).max(30),
  zona: z.string().trim().min(2).max(120),
  servicio: z.enum(SERVICIOS.map((s) => s.id) as [string, ...string[]]),
  fecha: z.iso.date(),
  hora: z.enum(HORARIOS as [string, ...string[]]),
  descripcion: z.string().trim().min(5).max(2000),
  fotoActual: z.string().nullable(),
  referencias: z.array(z.string()).max(6),
  website: z.string().max(0).optional(), // honeypot
});

export type TurnoInput = z.input<typeof turnoSchema>;

export async function createTurno(
  input: TurnoInput,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const parsed = turnoSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Revisá los datos del formulario." };
  const d = parsed.data;

  const hoy = new Date().toISOString().slice(0, 10);
  if (d.fecha < hoy) return { ok: false, error: "Elegí una fecha futura." };

  const dentroDelLote = (p: string) => p.startsWith(`${d.batchId}/`) && !p.includes("..");
  if (![d.fotoActual, ...d.referencias].every((p) => p === null || dentroDelLote(p)))
    return { ok: false, error: "Fotos inválidas." };

  const { error } = await supabaseAdmin().from("turnos").insert({
    nombre: d.nombre,
    whatsapp: d.whatsapp,
    zona: d.zona,
    servicio: d.servicio,
    fecha_preferida: d.fecha,
    hora_preferida: d.hora,
    descripcion: d.descripcion,
    foto_actual_path: d.fotoActual,
    referencias_paths: d.referencias,
  });
  if (error) return { ok: false, error: "No pudimos guardar tu turno. Probá de nuevo." };
  return { ok: true };
}
