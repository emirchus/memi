import { checkCalendarToken } from "@/lib/admin-auth";
import { hoyAR, addDays } from "@/lib/dates";
import { buildIcs } from "@/lib/ics";
import { eventoDeTurno, turnosConfirmadosDesde } from "@/lib/turnos";

// Feed para suscribirse desde Google Calendar / Apple Calendar.
export async function GET(_req: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  if (!checkCalendarToken(token)) return new Response("No encontrado", { status: 404 });
  const turnos = await turnosConfirmadosDesde(addDays(hoyAR(), -30));
  const eventos = turnos.map(eventoDeTurno).filter((e) => e !== null);
  return new Response(buildIcs(eventos), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
