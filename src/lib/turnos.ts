import "server-only";
import { BUCKET, supabaseAdmin } from "@/lib/supabase/admin";
import { SERVICIOS } from "@/lib/content";

export type Estado = "pendiente" | "confirmado" | "realizado" | "cancelado";

export type Turno = {
  id: string;
  created_at: string;
  nombre: string;
  whatsapp: string;
  zona: string | null;
  servicio: string;
  fecha_preferida: string;
  hora_preferida: string | null;
  descripcion: string;
  foto_actual_path: string | null;
  referencias_paths: string[];
  estado: Estado;
  notas_admin: string | null;
  fecha_confirmada: string | null;
  hora_confirmada: string | null;
  duracion_min: number;
};

export const ESTADOS: Estado[] = ["pendiente", "confirmado", "realizado", "cancelado"];

export const servicioNombre = (id: string) => SERVICIOS.find((s) => s.id === id)?.nombre ?? id;

/** Fecha/hora que "vale": la confirmada si existe, si no la pedida. */
export const cuando = (t: Turno) => ({
  fecha: t.fecha_confirmada ?? t.fecha_preferida,
  hora: t.hora_confirmada ?? t.hora_preferida,
});

export async function listTurnos(estado: Estado | "todos"): Promise<Turno[]> {
  let q = supabaseAdmin().from("turnos").select("*");
  if (estado !== "todos") q = q.eq("estado", estado);
  const { data, error } = await q
    .order(estado === "pendiente" ? "created_at" : "fecha_preferida", { ascending: estado === "pendiente" ? false : true })
    .limit(200);
  if (error) throw new Error(error.message);
  return data as Turno[];
}

export async function getTurno(id: string): Promise<Turno | null> {
  const { data, error } = await supabaseAdmin().from("turnos").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return data as Turno | null;
}

export async function turnosEntre(desde: string, hasta: string): Promise<Turno[]> {
  const { data, error } = await supabaseAdmin()
    .from("turnos")
    .select("*")
    .in("estado", ["pendiente", "confirmado", "realizado"])
    .or(
      `and(fecha_confirmada.gte.${desde},fecha_confirmada.lte.${hasta}),and(fecha_confirmada.is.null,fecha_preferida.gte.${desde},fecha_preferida.lte.${hasta})`,
    );
  if (error) throw new Error(error.message);
  return (data as Turno[]).sort((a, b) =>
    (cuando(a).hora ?? "").localeCompare(cuando(b).hora ?? ""),
  );
}

export async function turnosConfirmadosDesde(desde: string): Promise<Turno[]> {
  const { data, error } = await supabaseAdmin()
    .from("turnos")
    .select("*")
    .eq("estado", "confirmado")
    .not("fecha_confirmada", "is", null)
    .gte("fecha_confirmada", desde);
  if (error) throw new Error(error.message);
  return data as Turno[];
}

export async function countPendientes() {
  const { count } = await supabaseAdmin()
    .from("turnos")
    .select("id", { count: "exact", head: true })
    .eq("estado", "pendiente");
  return count ?? 0;
}

/** URLs firmadas (1 h) para mostrar fotos privadas en el panel. */
export async function signedUrls(paths: string[]): Promise<Record<string, string>> {
  if (paths.length === 0) return {};
  const { data } = await supabaseAdmin().storage.from(BUCKET).createSignedUrls(paths, 3600);
  const out: Record<string, string> = {};
  for (const r of data ?? []) if (r.path && r.signedUrl) out[r.path] = r.signedUrl;
  return out;
}

/** Datos de evento de calendario para un turno confirmado (null si no tiene fecha/hora confirmada). */
export function eventoDeTurno(t: Turno) {
  if (!t.fecha_confirmada || !t.hora_confirmada) return null;
  return {
    id: t.id,
    titulo: `${servicioNombre(t.servicio)} · ${t.nombre}`,
    fecha: t.fecha_confirmada,
    hora: t.hora_confirmada,
    duracionMin: t.duracion_min,
    ubicacion: t.zona ?? "",
    descripcion: [
      t.zona ? `Zona: ${t.zona}` : "",
      `WhatsApp: ${t.whatsapp}`,
      t.descripcion,
      t.notas_admin ? `Notas: ${t.notas_admin}` : "",
    ].filter(Boolean).join("\n\n"),
  };
}

export function waLink(t: Turno, mensaje?: string) {
  const num = t.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${num}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ""}`;
}
