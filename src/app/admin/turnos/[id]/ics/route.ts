import { isAdmin } from "@/lib/admin-auth";
import { buildIcs } from "@/lib/ics";
import { eventoDeTurno, getTurno } from "@/lib/turnos";

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return new Response("No autorizado", { status: 401 });
  const { id } = await ctx.params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return new Response("No encontrado", { status: 404 });
  const t = await getTurno(id);
  const ev = t && eventoDeTurno(t);
  if (!ev) return new Response("Turno sin fecha confirmada", { status: 404 });
  return new Response(buildIcs([ev]), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="turno-${id.slice(0, 8)}.ics"`,
      "Cache-Control": "no-store",
    },
  });
}
